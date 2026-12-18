// QA Academy server. Plain Node.js, no external packages.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { randomBytes } from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { openDb, makeStore, hashPassword, checkPassword, sha } from './db.mjs'; import { loadContent, publicLab } from './content.mjs'; import { makeLabs } from './labs.mjs'; import { makeBoard } from './board.mjs'; import { makeOps } from './ops.mjs'; import { buildPlan, matchJd, moduleHours } from './plan.mjs'; import { makeMentor } from './mentor.mjs'; import { gradeAsk } from './grade.mjs'; import { makeGrowth } from './growth.mjs';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), E = process.env;
// A secret comes from the environment, or from the file that the 'keys' service made.
const secret = n => { if (E[n]) return E[n]; try { return fs.readFileSync('/keys/' + n, 'utf8').trim(); } catch { return ''; } };
export const cfg = {
  port: +(E.PORT || 4000), host: E.HOST || '127.0.0.1', data: E.DATA_DIR || ROOT + '/data', secret: secret('APP_SECRET'), labUrl: E.LAB_URL || 'http://127.0.0.1:4100', labToken: secret('LAB_TOKEN'),
  shopUrl: E.SHOP_ADMIN_URL || 'http://127.0.0.1:4001', shopInternalUrl: E.SHOP_INTERNAL_URL || 'http://127.0.0.1:4001', shopPublicUrl: E.SHOP_PUBLIC_URL || 'http://localhost:4001', shopToken: secret('SHOP_TOKEN'),
  ollamaUrl: E.OLLAMA_URL || '', ollamaModel: E.OLLAMA_MODEL || '', aiApi: E.AI_API || 'ollama', aiServiceUrl: E.AI_SERVICE_URL || '', openSignup: true, secureCookie: E.SECURE_COOKIE === 'true', trustProxy: E.TRUST_PROXY || '', hosted: false, links: [],
};
if (cfg.secret.length < 16 || !cfg.shopToken || !cfg.labToken) { console.error('APP_SECRET, SHOP_TOKEN and LAB_TOKEN are missing. Start the app with: docker compose up -d   It creates them.'); process.exit(1); }
const content = loadContent(ROOT + '/content'), db = openDb(cfg.data + '/academy.db'), store = makeStore(db);
// A plugin can change these. The hosted edition uses them.
const hooks = { resolveLab: async () => ({ url: cfg.labUrl, token: cfg.labToken }), canUse: () => true };
const labs = makeLabs({ content, store, cfg, hooks }), board = makeBoard({ content, store, labs }), ops = makeOps({ store, labs, content }), mentor = makeMentor({ store, cfg, content });
const routes = [], err = (m, status = 400) => Object.assign(new Error(m), { status });
export const route = (spec, fn, o = {}) => { const [method, p] = spec.split(' '); routes.push({ method, re: new RegExp('^' + p.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$'), fn, ...o }); };

const SESSION_MS = 30 * 864e5;
const login = (res, user) => { const t = randomBytes(32).toString('hex'); db.prepare('DELETE FROM sessions WHERE expires<?').run(Date.now()); db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(sha(t), user.id, Date.now() + SESSION_MS); res.setHeader('set-cookie', `qa_session=${t}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_MS / 1000}${cfg.secureCookie ? '; Secure' : ''}`); };
const cookie = req => (req.headers.cookie || '').match(/(?:^|;\s*)qa_session=([0-9a-f]{64})/)?.[1];
const me = req => { const t = cookie(req); return t ? db.prepare('SELECT u.id, u.username, u.name, u.role, u.created FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.id=? AND s.expires>?').get(sha(t), Date.now()) : null; };
const tries = new Map(); const limit = (key, max, ms) => { const now = Date.now(), l = (tries.get(key) || []).filter(x => now - x < ms); if (l.length >= max) throw err('Too many tries. Please wait a few minutes.', 429); l.push(now); tries.set(key, l); if (tries.size > 5000) tries.clear(); };
// TRUST_PROXY is the start of the proxy's own address, for example 10.212.0. Nobody else may tell us an address.
const ipOf = req => cfg.trustProxy && String(req.socket.remoteAddress).replace('::ffff:', '').startsWith(cfg.trustProxy) ? String(req.headers['x-forwarded-for'] || '').split(',').at(-1).trim() || req.socket.remoteAddress : req.socket.remoteAddress;
const checkNew = b => { for (const k of ['username', 'name', 'password']) if (typeof b[k] !== 'string') throw err('Fill in name, username and password.'); b.username = b.username.trim(); if (!/^[a-z0-9][a-z0-9_.-]{2,23}$/i.test(b.username || '')) throw err('Username: 3 to 24 letters, numbers, dot, dash or underscore.'); if (String(b.password || '').length < 8 || b.password.length > 200) throw err('Password: at least 8 characters.'); if (!String(b.name || '').trim()) throw err('Write your name.'); };
function createUser(b) { checkNew(b); if (db.prepare('SELECT 1 FROM users WHERE username=?').get(b.username)) throw err('This username is taken.', 409); const r = db.prepare('INSERT INTO users(username,name,pass,created) VALUES(?,?,?,?)').run(b.username, b.name.trim().slice(0, 60), hashPassword(b.password), Date.now()); return db.prepare('SELECT id,username,name,role,created FROM users WHERE id=?').get(r.lastInsertRowid); }

route('GET /api/health', () => ({ ok: true }), { open: true });
route('GET /api/me', ({ user }) => ({ user: user || null, openSignup: cfg.openSignup, hosted: cfg.hosted, links: cfg.links, counts: { lessons: Object.keys(content.lessons).length, labs: Object.keys(content.labs).length } }), { open: true });
route('POST /api/register', ({ b, res, req }) => { if (!cfg.openSignup) throw err('Sign-up is closed here', 403); checkNew(b); limit('reg' + ipOf(req), cfg.hosted ? 20 : 300, 36e5); const u = createUser(b); login(res, u); return { user: u }; }, { open: true });
route('POST /api/login', ({ b, res, req }) => {
  b.username = String(b.username || '').trim(); const k = 'login' + ipOf(req) + b.username.toLowerCase(); limit(k, 10, 6e5); const u = db.prepare('SELECT * FROM users WHERE username=?').get(String(b.username || ''));
  if (!u || !checkPassword(String(b.password || ''), u.pass)) throw err('Wrong username or password.' + (cfg.hosted ? '' : ' Forgot it? Run: ./qa reset-password your-username'), 401); tries.delete(k); login(res, u); return { user: { id: u.id, username: u.username, name: u.name, role: u.role, created: u.created } };
}, { open: true });
route('POST /api/logout', ({ req, res }) => { const t = cookie(req); if (t) db.prepare('DELETE FROM sessions WHERE id=?').run(sha(t)); res.setHeader('set-cookie', 'qa_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0'); return {}; }, { open: true });
route('POST /api/password', ({ user, b, req }) => { limit('pw' + user.id, 10, 6e5); const u = db.prepare('SELECT pass FROM users WHERE id=?').get(user.id); if (!checkPassword(String(b.old || ''), u.pass)) throw err('The old password is wrong.', 403); if (typeof b.password !== 'string' || b.password.length < 8 || b.password.length > 200) throw err('Password: 8 to 200 characters.'); db.prepare('UPDATE users SET pass=? WHERE id=?').run(hashPassword(b.password), user.id); db.prepare('DELETE FROM sessions WHERE user_id=? AND id<>?').run(user.id, sha(cookie(req))); return {}; });

const hoursOf = moduleHours(content), lessonView = l => ({ id: l.id, title: l.title, tag: l.tag, minutes: l.minutes, icon: l.art?.icon });
const index = { modules: content.modules.map(m => ({ id: m.id, title: m.title, icon: m.icon, about: m.about, group: m.group, hours: hoursOf[m.id], lessons: m.lessons.map(i => lessonView(content.lessons[i])), labs: m.labs.map(i => publicLab(content.labs[i])), quiz: m.quiz.length, questions: content.questions.filter(q => q.module === m.id).length })), glossary: content.glossary, speak: content.speak.map(s => s.id), maps: content.maps.map(m => m.id), flows: content.flows.map(f => ({ id: f.id, title: f.title, icon: f.icon, module: f.module, lesson: f.lesson })), pairs: content.pairs.map(p => ({ id: p.id, title: `${p.a.replace(/^\S+ /, '')} or ${p.b.replace(/^\S+ /, '')}` })), plans: Object.entries(content.plans).map(([id, p]) => ({ id, title: p.title, days: p.days, note: p.note, modules: p.modules })), areas: [...new Set(content.bugs.map(b => b.area))], causes: content.bugs.filter(b => ['checkout', 'performance', 'cart', 'search'].includes(b.area)).map(b => ({ id: b.id, title: b.title })) };
const progress = u => ({ lessons: store.list(u.id, 'lesson'), labs: Object.fromEntries(Object.entries(store.list(u.id, 'lab')).map(([k, v]) => [k, { passed: v.passed, hints: v.hints, solution: v.solution, started: !!v.started }])), quizzes: store.list(u.id, 'quiz'), marks: store.list(u.id, 'mark'), certificates: certificates(u) });
function certificates(u) {
  const labsDone = store.list(u.id, 'lab'), quiz = store.list(u.id, 'quiz'), out = [];
  for (const m of content.modules) if (m.labs.length && m.labs.every(l => labsDone[l]?.passed) && (!m.quiz.length || quiz[m.id]?.best >= 70)) out.push({ module: m.id, title: m.title, at: Math.max(...m.labs.map(l => labsDone[l].passedAt || 0), quiz[m.id]?.at || 0), labs: m.labs.length });
  // Modules marked as "extra" are not needed for the certificate of the full course.
  if (content.modules.every(m => !m.labs.length || m.extra || out.some(x => x.module === m.id))) out.unshift({ module: 'all', title: 'Full course: manual, automation and AI testing', at: Math.max(...out.map(x => x.at)), labs: out.reduce((n, x) => n + x.labs, 0) }); return out;
}
route('GET /api/content', () => index); route('GET /api/progress', ({ user }) => progress(user));
// Notes: the theory of all lessons as a book. The list is small, one chapter is loaded when it is opened.
const words = s => (s || '').split(/\s+/).length;
route('GET /api/book', () => content.modules.map(m => ({ id: m.id, lessons: m.lessons.length, minutes: Math.round(m.lessons.reduce((n, l) => n + words(content.lessons[l.id ?? l]?.body) + words(content.lessons[l.id ?? l]?.deep), 0) / 180) })));
route('GET /api/book/:id', ({ p }) => { const m = content.modules.find(x => x.id === p.id); if (!m) throw err('This chapter does not exist', 404); return { lessons: m.lessons.map(l => content.lessons[l.id ?? l]).map(({ id, title, art, figs, easy, body, deep, yaad }) => ({ id, title, art, figs: figs || [], easy, body, deep, yaad })), map: content.maps.find(x => x.id === m.id) || null, pairs: content.pairs.filter(x => x.module === m.id), questions: content.questions.filter(q => q.module === m.id).map(({ q, a }) => ({ q, a })) }; });
route('GET /api/lessons/:id', ({ p }) => { const l = Object.hasOwn(content.lessons, p.id) && content.lessons[p.id]; if (!l) throw err('This lesson does not exist', 404); return l; });
route('POST /api/lessons/:id/done', ({ user, p }) => { if (!Object.hasOwn(content.lessons, p.id)) throw err('This lesson does not exist', 404); store.put(user.id, 'lesson', p.id, { done: true, at: Date.now() }); return {}; });
// Mind maps, flow diagrams and differences. Only the best result of the map game is saved.
route('GET /api/maps', ({ user }) => ({ maps: content.maps, flows: content.flows, pairs: content.pairs, best: Object.fromEntries(Object.entries(store.list(user.id, 'map')).map(([k, v]) => [k, v.best])) }));
route('POST /api/maps/:id', ({ user, p, b }) => { if (!content.maps.some(m => m.id === p.id)) throw err('This mind map does not exist', 404); if (!Number.isInteger(b.percent) || b.percent < 0 || b.percent > 100) throw err('This result can not be saved.'); const best = Math.max(b.percent, store.get(user.id, 'map', p.id)?.best ?? 0); store.put(user.id, 'map', p.id, { best, at: Date.now() }); return { best }; });
// Spoken answers. The voice of the learner never comes to the server, only the own result.
route('GET /api/speak', ({ user }) => ({ items: content.speak.map(s => { const { q, module, level, round, more, yaad, lesson, easy, fig } = content.questions.find(x => x.id === s.id); return { ...s, q, module, level, round, more, yaad, lesson, easy, fig }; }), companies: content.companies, best: store.list(user.id, 'speak') }));
route('POST /api/speak/:id', ({ user, p, b }) => { if (!content.speak.some(s => s.id === p.id)) throw err('This question does not exist', 404); if (!['short', 'long'].includes(b.mode) || !Number.isInteger(b.percent) || b.percent < 0 || b.percent > 100) throw err('This result can not be saved.'); const old = store.get(user.id, 'speak', p.id, {}); return store.put(user.id, 'speak', p.id, { ...old, [b.mode]: Math.max(b.percent, old[b.mode] ?? 0), times: (old.times || 0) + 1, at: Date.now() }); });
// Bookmarks: lessons, labs and interview questions.
const markOf = (type, id) => type === 'question' ? content.questions.find(q => q.id === id) : ['lesson', 'lab'].includes(type) && Object.hasOwn(content[type + 's'], id) ? content[type + 's'][id] : null;
route('GET /api/marks', ({ user }) => Object.entries(store.list(user.id, 'mark')).sort((a, b) => b[1].at - a[1].at).flatMap(([k]) => { const at = k.indexOf(':'), type = k.slice(0, at), id = k.slice(at + 1), x = markOf(type, id); return x ? [{ type, id, title: x.title || x.q, module: x.module }] : []; }));
route('POST /api/marks', ({ user, b }) => { if (typeof b.id !== 'string' || !markOf(b.type, b.id)) throw err('This can not be saved as a bookmark.', 404); if (b.on) store.put(user.id, 'mark', `${b.type}:${b.id}`, { at: Date.now() }); else store.del(user.id, 'mark', `${b.type}:${b.id}`); return {}; });
route('GET /api/notes/:id', ({ p }) => ({ text: content.notes[p.id] || '', yaad: (content.modules.find(m => m.id === p.id)?.lessons || []).map(i => content.lessons[i]).filter(l => l.yaad).map(l => ({ id: l.id, title: l.title, text: l.yaad, art: l.art, fig: l.figs?.[0] })) }));
const quizOf = id => { const m = content.modules.find(x => x.id === id); if (!m?.quiz.length) throw err('This quiz does not exist', 404); return m.quiz; };
route('GET /api/quiz/:id', ({ p }) => quizOf(p.id).map(q => ({ q: q.q, options: q.options, many: q.right.length > 1 })));
const addMistake = (u, id, q, a, why) => store.put(u.id, 'mistake', id, { q, a, why, at: Date.now() });
route('POST /api/quiz/:id', ({ user, p, b }) => {
  const quiz = quizOf(p.id), g = gradeAsk(quiz, b.answers), pct = Math.round(g.score / g.total * 100), old = store.get(user.id, 'quiz', p.id, { best: 0, tries: 0 });
  g.results.forEach((r, i) => { r.right = quiz[i].right; const id = `${p.id}-${i}`; if (r.ok) store.del(user.id, 'mistake', id); else addMistake(user, id, quiz[i].q, quiz[i].right.map(x => quiz[i].options[x]).join('; '), quiz[i].why); });
  store.put(user.id, 'quiz', p.id, { best: Math.max(old.best, pct), last: pct, tries: old.tries + 1, at: Date.now() }); return { ...g, percent: pct };
});
// Skill check: two questions from each main module, chosen the same way for everyone.
const CHECK = content.modules.filter(m => m.quiz.length >= 3 && m.group !== 'career').flatMap(m => m.quiz.slice(0, 2).map((q, i) => ({ ...q, module: m.id, n: i })));
route('GET /api/skill-check', () => CHECK.map(q => ({ q: q.q, options: q.options, many: q.right.length > 1 })));
route('POST /api/skill-check', ({ user, b }) => {
  const g = gradeAsk(CHECK, b.answers), by = {}; CHECK.forEach((q, i) => { (by[q.module] ||= { ok: 0, n: 0 }).n++; if (g.results[i].ok) by[q.module].ok++; }); const weak = Object.keys(by).filter(m => by[m].ok < by[m].n), pct = Math.round(g.score / g.total * 100);
  return store.put(user.id, 'state', 'skillCheck', { percent: pct, by, weak, suggest: pct < 45 ? '12w' : pct < 75 ? '6w' : '3w', at: Date.now() });
});
const growth = makeGrowth({ content, store, labs, route, certificates, dir: ROOT + '/content' });
route('GET /api/labs-status', ({ user }) => labs.status(user));
route('GET /api/labs/:id', ({ user, p }) => labs.view(user, p.id).then(v => growth.hide(user, p.id, v))); route('POST /api/labs/:id/start', async ({ user, p, b }) => growth.hide(user, p.id, await labs.start(user, p.id, !!b.reset, !!b.resetShop)));
const wrapDone = async (user, id, r) => { if (r.passed) { board.labDone(user, id); const c = growth.labDone(user, id); if (c) r = { ...r, challenge: c }; } return r; };
route('POST /api/labs/:id/check', async ({ user, p, b }) => wrapDone(user, p.id, await labs.check(user, p.id, b))); route('POST /api/labs/:id/report', async ({ user, p, b }) => wrapDone(user, p.id, labs.report(user, p.id, b)));
route('POST /api/labs/:id/help', ({ user, p, b }) => { growth.noHelp(user, p.id); return labs.help(user, p.id, b.what); }); route('POST /api/labs/:id/run', ({ user, p, b }) => labs.run(user, p.id, b.cmd));
route('POST /api/labs/:id/files', ({ user, p, b }) => { labs.get(p.id); if (Number(b.at) && b.at < store.get(user.id, 'labAt', p.id, 0)) return { older: true }; store.put(user.id, 'labAt', p.id, Date.now()); const files = {}; for (const [k, v] of Object.entries(b.files || {})) { if (typeof v !== 'string' || v.length > 200_000) throw err('The file is too big'); files[k] = v; } return labs.agent(user, '/files/write', { lab: p.id, files }); });
route('POST /api/labs/:id/term', ({ user, p, b }) => { labs.get(p.id); return labs.agent(user, '/term', { lab: p.id, cols: b.cols, rows: b.rows, env: labs.env(user, labs.labShop(p.id)) }); });
route('POST /api/term/:term/input', ({ user, p, b }) => { if (!/^[\w-]+$/.test(p.term)) throw err('bad terminal'); return labs.agent(user, `/term/${p.term}/input`, { data: String(b.data).slice(0, 20_000) }); });
route('GET /api/term/:term/stream', async ({ user, p, res, req }) => {
  if (!/^[\w-]+$/.test(p.term)) throw err('bad terminal'); const lab = await hooks.resolveLab(user), ac = new AbortController(); res.on('close', () => ac.abort());
  const r = await fetch(`${lab.url}/term/${p.term}/stream?id=${lab.learnerId ?? user.id}`, { headers: { 'x-lab-token': lab.token }, signal: ac.signal }).catch(() => null); if (!r?.ok) throw err('The terminal is closed', 404);
  res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', 'x-accel-buffering': 'no' }); try { for await (const c of r.body) res.write(c); } catch {} res.end(); return undefined;
});
const lastShop = u => { const l = store.get(u.id, 'state', 'lastLab'); return l ? labs.labShop(l) : ''; };
// Postman-style client. It only talks to the learner's own ShopLab copy.
route('POST /api/client', async ({ user, b }) => {
  const method = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].includes(b.method) ? b.method : 'GET', pth = String(b.path || '/'); if (!pth.startsWith('/') || /\.\.|\\|%2e/i.test(pth)) throw err('The path must start with / and stay inside the shop.');
  const headers = Object.fromEntries(Object.entries(b.headers || {}).filter(([k, v]) => /^[\w-]{1,40}$/.test(k) && !['host', 'x-shop-token', 'content-length', 'connection', 'transfer-encoding'].includes(k.toLowerCase())).map(([k, v]) => [k, String(v).replace(/[\r\n]/g, '').slice(0, 500)]));
  const t0 = performance.now(); let r; try { r = await fetch(`${cfg.shopInternalUrl}/s/${labs.tenantOf(user, b.env === 'qa' ? 'qa' : lastShop(user))}${pth}`, { method, headers: { 'content-type': 'application/json', ...headers }, body: method === 'GET' ? undefined : b.body || undefined, redirect: 'manual', signal: AbortSignal.timeout(15_000) }); } catch { throw err('ShopLab did not answer.', 502); }
  const text = (await r.text()).slice(0, 100_000); return { status: r.status, statusText: r.statusText, ms: Math.round(performance.now() - t0), headers: Object.fromEntries(r.headers), body: text };
});
route('GET /api/board', ({ user }) => board.view(user)); route('POST /api/board/sprint', ({ user, b }) => board.startSprint(user, b.module, b.goal)); route('POST /api/board/standup', ({ user, b }) => board.standup(user, b)); route('POST /api/board/close', ({ user, b }) => board.closeSprint(user, b)); route('POST /api/board/manual', ({ user, b }) => board.setManual(user, b.on));
route('POST /api/board/bugs', ({ user, b }) => board.reportBug(user, b)); route('POST /api/board/:key/report', ({ user, p, b }) => board.resend(user, p.key, b)); route('POST /api/board/:key/move', ({ user, p, b }) => board.move(user, p.key, b.to, b.role || 'tester')); route('POST /api/board/:key/comment', ({ user, p, b }) => board.comment(user, p.key, b.text, b.role));
route('GET /api/ops', ({ user }) => ops.view(user)); route('POST /api/ops', ({ user, b }) => ops.act(user, b));
route('GET /api/plan', ({ user }) => { const p = store.get(user.id, 'state', 'plan'); return p ? { ...buildPlan(content, p), start: p.start, doneDays: p.doneDays || [], interview: p.interview } : null; });
const okDate = d => /^20\d\d-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
route('POST /api/plan/preview', ({ b }) => buildPlan(content, b));
route('POST /api/plan', ({ user, b }) => { buildPlan(content, b); const pick = { preset: b.preset, modules: b.modules, hours: b.hours, days: b.days, drop: b.drop || [], start: okDate(b.start) ? b.start : new Date().toISOString().slice(0, 10), interview: okDate(b.interview) ? b.interview : null, doneDays: [] }; store.put(user.id, 'state', 'plan', pick); return {}; });
route('POST /api/plan/day', ({ user, b }) => { const p = store.get(user.id, 'state', 'plan'); if (!p) throw err('Choose a plan first', 409); if (!Number.isInteger(b.day) || b.day < 1 || b.day > buildPlan(content, p).days) throw err('This day is not in your plan.'); const s = new Set(p.doneDays); if (b.done) s.add(+b.day); else s.delete(+b.day); p.doneDays = [...s]; store.put(user.id, 'state', 'plan', p); return {}; });
route('POST /api/jd', ({ b }) => { if (typeof b.text !== 'string' || b.text.length < 20) throw err('Paste the full job description.'); return matchJd(content, b.text.slice(0, 30_000)); });
route('GET /api/questions', () => content.questions);
// Flashcards use boxes 1 to 5. A right answer moves the card up, a wrong one sends it back to box 1.
const GAP = [0, 0, 1, 3, 7, 16], cards = [...content.questions.map(q => ({ id: 'q:' + q.id, module: q.module, q: q.q, a: q.a, easy: q.easy, yaad: q.yaad, fig: q.fig })), ...content.glossary.map(g => ({ id: 'g:' + g[0], module: 'glossary', q: `What does "${g[0]}" mean?`, a: g[1] }))];
route('GET /api/cards', ({ user, url }) => { const st = store.list(user.id, 'card'), m = url.searchParams.get('module'), now = Date.now(), due = cards.filter(c => (!m || c.module === m) && (!st[c.id] || st[c.id].due <= now)).sort((a, b) => (st[a.id]?.box ?? 9) - (st[b.id]?.box ?? 9)); return { due: due.length, total: cards.filter(c => !m || c.module === m).length, cards: due.slice(0, 20).map(c => ({ ...c, box: st[c.id]?.box || 0 })) }; });
route('POST /api/cards', ({ user, b }) => { const c = cards.find(x => x.id === b.id); if (!c) throw err('Unknown card', 404); const old = store.get(user.id, 'card', c.id, { box: 1 }), box = b.knew ? Math.min(5, old.box + 1) : 1; store.put(user.id, 'card', c.id, { box, due: Date.now() + GAP[box] * 864e5 }); if (b.knew) store.del(user.id, 'mistake', c.id); else addMistake(user, c.id, c.q, c.a, ''); return { box }; });
route('GET /api/mistakes', ({ user }) => Object.entries(store.list(user.id, 'mistake')).map(([id, m]) => ({ id, ...m })).sort((a, b) => b.at - a.at)); route('POST /api/mistakes/clear', ({ user, b }) => { store.del(user.id, 'mistake', b.id); return {}; });
// Mock interview answers: the important words of a model answer are in bold, so we can count them without AI.
const points = a => [...a.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]);
route('POST /api/answer', ({ b }) => { const q = content.questions.find(x => x.id === b.id); if (!q) throw err('Unknown question', 404); const t = String(b.text || '').toLowerCase(), stem = w => w.toLowerCase().split(/[^a-z0-9]+/).filter(x => x.length > 2).map(x => x.replace(/(ing|ed|es|s)$/, '')); const all = points(q.a), hit = all.filter(w => { const s = stem(w); return s.length ? s.filter(x => t.includes(x)).length >= Math.ceil(s.length / 2) : t.includes(w.toLowerCase()); }); return { answer: q.a, covered: hit, missed: all.filter(x => !hit.includes(x)), words: t.split(/\s+/).filter(Boolean).length }; });
const DOCS = new Set(['cv', 'hr', 'jobs', 'mocks', 'stories', 'portfolio', 'documents', 'tonight']);
route('GET /api/docs/:kind', ({ user, p }) => { if (!DOCS.has(p.kind)) throw err('Unknown', 404); return store.get(user.id, 'doc', p.kind); }); route('POST /api/docs/:kind', ({ user, p, b }) => { if (!DOCS.has(p.kind)) throw err('Unknown', 404); if (!b.data || typeof b.data !== 'object') throw err('There is nothing to save.'); // Text that waited in a browser never replaces newer work from another browser.
  if (Number(b.at) && b.at < store.get(user.id, 'docAt', p.kind, 0)) return { older: true }; store.put(user.id, 'doc', p.kind, b.data); store.put(user.id, 'docAt', p.kind, Date.now()); return {}; });
route('GET /api/mentor', ({ user }) => mentor.status(user)); route('POST /api/mentor/settings', ({ user, b }) => { mentor.save(user, b); return mentor.status(user); }); route('POST /api/mentor', async ({ user, b }) => { if (!Array.isArray(b.messages)) throw err('Write a question first'); limit('ai' + user.id, 60, 36e5); return { text: await mentor.ask(user, b.messages, b.page) }; });

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' }, WEB = ROOT + '/web/dist';
const shopOrigin = new URL(cfg.shopPublicUrl).origin;
async function handle(req, res) {
  const url = new URL(req.url, 'http://x'), send = (c, o) => { if (res.headersSent) return res.end(); res.writeHead(c, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
  res.setHeader('x-content-type-options', 'nosniff'); res.setHeader('referrer-policy', 'same-origin'); res.setHeader('x-frame-options', 'DENY'); res.setHeader('content-security-policy', `default-src 'self'; img-src 'self' data:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; frame-src ${shopOrigin}; connect-src 'self'; frame-ancestors 'none'${hooks.csp ? '; ' + hooks.csp : ''}`);
  try {
    const r = routes.find(r => r.method === req.method && (r.m = url.pathname.match(r.re)));
    if (r) {
      const p = Object.fromEntries(Object.entries(r.m.groups || {}).map(([k, v]) => [k, decodeURIComponent(v)]));
      // Browsers send Origin with every POST. Refuse requests that come from another website.
      if (req.method !== 'GET' && !r.webhook && req.headers.origin && (!URL.canParse(req.headers.origin) || new URL(req.headers.origin).host !== req.headers.host)) throw err('Request from another site', 403);
      const user = me(req);
      // An old tab can still show another learner of the same browser. It must never read or write for the new one.
      if (user && req.headers['x-user'] && req.headers['x-user'] !== String(user.id)) throw Object.assign(err('Another learner is logged in now. This page opens again.', 409), { otherUser: true });
      if (!r.open && !user) throw err('Please log in', 401); if (!r.open && !r.free && !(await hooks.canUse(user, req))) throw err('Your plan has ended. Open the Account page to continue.', 402);
      let raw = ''; if (req.method !== 'GET') { const chunks = []; let n = 0; for await (const c of req) { n += c.length; if (n > 2_000_000) throw err('Too much data', 413); chunks.push(c); } raw = Buffer.concat(chunks).toString('utf8'); }
      let b = {}; if (raw) { try { b = JSON.parse(raw); } catch { throw err('The body is not valid JSON'); } if (!b || typeof b !== 'object') throw err('The body must be an object'); }
      const out = await r.fn({ req, res, url, p, b, raw, user, send }); if (out !== undefined || !res.headersSent) if (!res.writableEnded) send(200, out ?? null); return;
    }
    if (url.pathname.startsWith('/api/')) throw err('Not found', 404); if (!['GET', 'HEAD'].includes(req.method)) throw err('Not allowed', 405);
    let f = path.join(WEB, path.normalize(decodeURIComponent(url.pathname))); if (!f.startsWith(WEB + '/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = WEB + '/index.html';
    if (!fs.existsSync(f)) throw err('The web pages are not built. Run: cd web && npm install && npm run build', 500); res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': f.includes('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' }); fs.createReadStream(f).pipe(res);
  } catch (e) { const code = e.status || (e instanceof URIError ? 400 : 500); if (code === 500) console.error(req.method, url.pathname, e); send(code, { error: code === 500 && !e.status ? (e.message?.startsWith('The lab') ? e.message : 'Something went wrong on the server')  : e.message, ...(e.otherUser ? { otherUser: true } : {}) }); }
}
for (const f of (E.QA_PLUGINS || '').split(',').filter(Boolean)) await (await import(f)).default({ cfg, db, store, content, hooks, labs, board, route, err, login, createUser, checkNew, limit, ipOf, progress, hashPassword, checkPassword, sha, me });
const server = http.createServer(handle).listen(cfg.port, cfg.host, () => console.log(`QA Academy is ready: http://localhost:${cfg.port}  (${content.modules.length} modules, ${Object.keys(content.lessons).length} lessons, ${Object.keys(content.labs).length} labs, ${content.questions.length} interview questions)`));
process.on('SIGTERM', () => { server.close(); db.close(); process.exit(0); });
