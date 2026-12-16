// Runs as the learner (not root), so a symbolic link can never trick the agent into touching other files.
import fs from 'node:fs'; import path from 'node:path';
const [,, op, dir] = process.argv;
const inside = p => { const r = path.resolve(dir, p); if (r !== path.resolve(dir) && !r.startsWith(path.resolve(dir) + '/')) throw new Error('bad path'); return r; };
const SKIP = new Set(['.git', 'node_modules', 'target', '__pycache__', '.pytest_cache', '.venv', 'test-results', '.m2', '.cache', 'videos']);
const nice = e => ({ EISDIR: 'A folder has this name already.', ENOTDIR: 'A file has the name of this folder already.', EEXIST: 'This name is used already.', ENAMETOOLONG: 'The file name is too long.', EACCES: 'You have no permission for this file or folder. Use chmod, or press Reset lab.', EPERM: 'You have no permission for this file or folder. Use chmod, or press Reset lab.', ENOSPC: 'The disk is full.' })[e.code] || (e.message === 'bad path' ? 'This file name is not allowed.' : 'The files could not be read or saved.');
process.on('uncaughtException', e => { console.log(nice(e)); process.exit(1); });
// A learner can remove their own permissions with chmod. Reset must still work.
const open = d => { try { if (!fs.lstatSync(d).isDirectory()) return; fs.chmodSync(d, 0o755); for (const e of fs.readdirSync(d)) open(d + '/' + e); } catch {} };
if (op === 'read') {
  const files = {}; let total = 0;
  const walk = (d, rel) => {
    let list = []; try { list = fs.readdirSync(d, { withFileTypes: true }); } catch {}   // a folder without permission is shown as empty
    for (const e of list) {
      if (SKIP.has(e.name) || Object.keys(files).length > 150) continue;
      const r = rel ? rel + '/' + e.name : e.name, full = path.join(d, e.name);
      if (e.isDirectory()) walk(full, r);
      else if (e.isFile()) {
        const size = fs.statSync(full).size;
        if (size > 100_000 || total > 1_000_000) { files[r] = null; continue; }
        let b; try { b = fs.readFileSync(full); } catch { files[r] = null; continue; } total += size;
        files[r] = b.includes(0) ? null : b.toString('utf8');
      }
    }
  };
  if (fs.existsSync(dir)) walk(dir, '');
  process.stdout.write(JSON.stringify(files));
} else if (op === 'write') {
  let s = ''; for await (const c of process.stdin) s += c;
  const { files, reset } = JSON.parse(s);
  if (reset) open(dir);
  if (reset) fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const [p, c] of Object.entries(files || {})) {
    const f = inside(p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, c);
    if (c.startsWith('#!')) fs.chmodSync(f, 0o755);
  }
  process.stdout.write('{}');
}
