// Lab agent: a tiny HTTP service inside the lab container.
// The app asks it to run commands, read/write files and open terminals for one learner.
import http from 'node:http'; import fs from 'node:fs'; import { spawn } from 'node:child_process'; import { randomUUID, timingSafeEqual, createHash } from 'node:crypto';
const TOKEN = process.env.LAB_TOKEN || (() => { try { return fs.readFileSync('/keys/LAB_TOKEN', 'utf8').trim(); } catch { return ''; } })();
if (TOKEN.length < 16) { console.error('LAB_TOKEN must be set (16+ characters)'); process.exit(1); }
const PORT = +(process.env.PORT || 4100), HOMES = '/home/learners', MAX_PARALLEL = +(process.env.LAB_PARALLEL || 1);
const hash = s => createHash('sha256').update(String(s)).digest();
const okToken = t => timingSafeEqual(hash(t || ''), hash(TOKEN));
const SAFE = /^[a-z0-9][a-z0-9-]{0,50}$/;

function learner(id, name) {
  if (!Number.isInteger(id) || id < 1 || id > 50_000) throw new Error('bad learner id');
  const uid = 10_000 + id, home = `${HOMES}/u${id}`;
  const login = (/^[a-z][a-z0-9-]{0,24}$/.test(name || '') ? name : 'learner') + '-' + id;
  if (!fs.readFileSync('/etc/passwd', 'utf8').includes(`:${uid}:${uid}:`)) {
    fs.appendFileSync('/etc/passwd', `${login}:x:${uid}:${uid}::${home}:/bin/bash\n`);
    fs.appendFileSync('/etc/group', `${login}:x:${uid}:\n`);
  }
  if (!fs.existsSync(home)) {
    fs.mkdirSync(home, { mode: 0o700 });
    fs.writeFileSync(home + '/.bashrc', `PS1='\\[\\e[32m\\]\\u\\[\\e[0m\\]:\\[\\e[34m\\]\\w\\[\\e[0m\\]$ '\nalias ls='ls --color=auto' ll='ls -la'\nexport LESS=-R PAGER=less\n[ -f /usr/share/bash-completion/bash_completion ] && . /usr/share/bash-completion/bash_completion\n`);
    fs.writeFileSync(home + '/.gitconfig', `[user]\n\tname = ${login}\n\temail = ${login}@lab.local\n[init]\n\tdefaultBranch = main\n[advice]\n\tdetachedHead = false\n[core]\n\teditor = nano\n`);
    for (const f of ['', '/.bashrc', '/.gitconfig']) fs.chownSync(home + f, uid, uid);
  }
  return { uid, gid: uid, home, login };
}
const envFor = (u, extra) => ({
  PATH: process.env.PATH, HOME: u.home, USER: u.login, LOGNAME: u.login, LANG: 'C.UTF-8', TERM: 'xterm-256color', SHELL: '/bin/bash',
  ...Object.fromEntries(['CYPRESS_CACHE_FOLDER', 'NODE_PATH', 'CHROME_BIN', 'SE_OFFLINE', 'SE_AVOID_STATS', 'K6_NO_USAGE_REPORT', 'LAB_TIER'].filter(k => process.env[k]).map(k => [k, process.env[k]])),
  PYTHONDONTWRITEBYTECODE: '1', NO_COLOR: '1', MAVEN_OPTS: '-Xmx384m -XX:+UseSerialGC -Dmaven.repo.local.tail=/opt/m2', ...extra,
});
const labDir = (u, lab) => { if (!SAFE.test(lab)) throw new Error('bad lab id'); return `${u.home}/labs/${lab}`; };

function proc(u, file, args, { cwd, env, input, timeout = 120_000 } = {}) {
  return new Promise(res => {
    const p = spawn(file, args, { uid: u.uid, gid: u.gid, cwd: cwd && fs.existsSync(cwd) ? cwd : u.home, env: envFor(u, env), detached: true });
    let out = '', size = 0, timedOut = false;
    const kill = () => { try { process.kill(-p.pid, 'SIGKILL'); } catch {} };
    const t = setTimeout(() => { timedOut = true; kill(); }, timeout);
    const add = d => { size += d.length; if (size < 2_000_000) out += d; };
    p.stdout.setEncoding('utf8').on('data', add); p.stderr.setEncoding('utf8').on('data', add);
    p.stdin.on('error', () => {}); p.stdin.end(input || '');
    p.on('error', e => { clearTimeout(t); res({ code: 127, out: String(e.message) }); });
    // "exit", not "close": a background process left by a lab must not hold the request open.
    p.on('exit', code => { clearTimeout(t); setTimeout(() => { kill(); res({ code: timedOut ? 124 : code ?? 137, out, timedOut }); }, 40); });
  });
}
const files = async (u, op, dir, body) => {
  const r = await proc(u, '/usr/local/bin/node', ['/opt/lab/files.mjs', op, dir], { input: body ? JSON.stringify(body) : '', timeout: 20_000 });
  if (r.code) throw new Error(r.out.trim().split('\n').at(-1).slice(0, 300) || 'The files could not be saved'); return JSON.parse(r.out || '{}');
};
// Only a few heavy runs at once, so small laptops stay responsive.
let active = 0; const waiting = [];
const slot = async fn => { if (active >= MAX_PARALLEL) await new Promise(r => waiting.push(r)); active++; try { return await fn(); } finally { active--; waiting.shift()?.(); } };

// Stops phone simulators that were left running in a terminal, because all of them need port 4723.
const freePhone = () => { for (const p of fs.readdirSync('/proc')) if (/^\d+$/.test(p)) { try { if (fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').includes('/sim/phone_sim.py')) process.kill(+p, 'SIGKILL'); } catch {} } };
// Browsers leave folders in /tmp. Old ones are deleted.
setInterval(() => { try { for (const f of fs.readdirSync('/tmp')) { const s = fs.lstatSync('/tmp/' + f); if (s.uid >= 10_000 && Date.now() - s.mtimeMs > 2 * 36e5) fs.rmSync('/tmp/' + f, { recursive: true, force: true }); } } catch {} }, 6e5).unref();
const terms = new Map();
function openTerm(u, dir, cols, rows, env) {
  for (const [k, t] of terms) if (t.uid === u.uid) { t.kill(); terms.delete(k); }   // one terminal per learner
  const id = randomUUID(), c = Math.min(300, Math.max(20, cols | 0 || 100)), r = Math.min(100, Math.max(5, rows | 0 || 28));
  const p = spawn('script', ['-qfc', `stty cols ${c} rows ${r}; exec bash`, '/dev/null'], { uid: u.uid, gid: u.gid, cwd: fs.existsSync(dir) ? dir : u.home, env: envFor(u, env), detached: true });
  const t = { uid: u.uid, buf: '', subs: new Set(), last: Date.now(), kill() { try { process.kill(-p.pid, 'SIGHUP'); } catch {} p.kill('SIGKILL'); }, write: d => p.stdin.write(d) };
  const out = d => { t.buf = (t.buf + d).slice(-60_000); for (const s of t.subs) s.write(`data: ${JSON.stringify(d)}\n\n`); };
  p.stdout.setEncoding('utf8').on('data', out); p.stderr.setEncoding('utf8').on('data', out); p.stdin.on('error', () => {});
  p.on('exit', () => { out('\r\n[terminal closed]\r\n'); for (const s of t.subs) s.end(); terms.delete(id); });
  terms.set(id, t); return id;
}
setInterval(() => { for (const [k, t] of terms) if (Date.now() - t.last > 30 * 60_000 && !t.subs.size) { t.kill(); terms.delete(k); } }, 60_000).unref();

http.createServer(async (req, res) => {
  const send = (c, o) => { res.writeHead(c, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
  try {
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/health') return send(200, { ok: true, tier: process.env.LAB_TIER });
    if (!okToken(req.headers['x-lab-token'])) return send(401, { error: 'bad token' });
    let m;
    if ((m = url.pathname.match(/^\/term\/([\w-]+)\/stream$/))) {
      const t = terms.get(m[1]); if (!t || t.uid !== 10_000 + +url.searchParams.get('id')) return send(404, { error: 'no terminal' });
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' });
      if (t.buf) res.write(`data: ${JSON.stringify(t.buf)}\n\n`);
      const ping = setInterval(() => res.write(': ping\n\n'), 15_000);
      t.subs.add(res); res.on('close', () => { clearInterval(ping); t.subs.delete(res); t.last = Date.now(); }); return;
    }
    let s = ''; for await (const c of req) { s += c; if (s.length > 4_000_000) return send(413, { error: 'too big' }); }
    const b = s ? JSON.parse(s) : {}, u = learner(b.id, b.name);
    if ((m = url.pathname.match(/^\/term\/([\w-]+)\/input$/))) {
      const t = terms.get(m[1]); if (!t || t.uid !== u.uid) return send(404, { error: 'no terminal' });
      t.last = Date.now(); t.write(String(b.data)); return send(200, {});
    }
    const dir = labDir(u, b.lab);
    if (url.pathname === '/term') return send(200, { term: openTerm(u, dir, b.cols, b.rows, b.env) });
    if (url.pathname === '/files/read') return send(200, { files: await files(u, 'read', dir), exists: fs.existsSync(dir) });
    if (url.pathname === '/files/write') return send(200, await files(u, 'write', dir, { files: b.files, reset: !!b.reset }));
    if (url.pathname === '/run') return send(200, await slot(() => { if (b.freePhone) freePhone(); return proc(u, 'bash', ['-c', String(b.cmd)], { cwd: dir, env: b.env, timeout: Math.min(b.timeout || 120_000, 300_000), input: b.input }); }));
    send(404, { error: 'not found' });
  } catch (e) { if (!res.headersSent) send(400, { error: e.message }); else res.end(); }
}).listen(PORT, () => console.log('lab agent ready on', PORT, process.env.LAB_TIER));
process.on('SIGTERM', () => process.exit(0));
