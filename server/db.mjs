// Storage: one SQLite file. "docs" keeps small JSON records per learner (progress, tickets, plan, CV ...).
import { DatabaseSync } from 'node:sqlite'; import { scryptSync, randomBytes, timingSafeEqual, createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
export function openDb(file) {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL, pass TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'learner', created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS docs(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, kind TEXT NOT NULL, id TEXT NOT NULL, body TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(user_id, kind, id));`);
  return db;
}
export const hashPassword = p => { const s = randomBytes(16); return s.toString('hex') + ':' + scryptSync(p, s, 64).toString('hex'); };
export const checkPassword = (p, h) => { const [s, k] = h.split(':'); return timingSafeEqual(scryptSync(p, Buffer.from(s, 'hex'), 64), Buffer.from(k, 'hex')); };
export const sha = s => createHash('sha256').update(s).digest('hex');
export function makeStore(db) {
  const q = { get: db.prepare('SELECT body FROM docs WHERE user_id=? AND kind=? AND id=?'), list: db.prepare('SELECT id, body FROM docs WHERE user_id=? AND kind=?'), put: db.prepare('INSERT INTO docs VALUES(?,?,?,?,?) ON CONFLICT DO UPDATE SET body=excluded.body, updated=excluded.updated'), del: db.prepare('DELETE FROM docs WHERE user_id=? AND kind=? AND id=?'), clear: db.prepare('DELETE FROM docs WHERE user_id=? AND kind=?') };
  return {
    get: (u, kind, id, def = null) => { const r = q.get.get(u, kind, String(id)); return r ? JSON.parse(r.body) : def; },
    list: (u, kind) => Object.fromEntries(q.list.all(u, kind).map(r => [r.id, JSON.parse(r.body)])),
    put: (u, kind, id, body) => { q.put.run(u, kind, String(id), JSON.stringify(body), Date.now()); return body; },
    del: (u, kind, id) => q.del.run(u, kind, String(id)), clear: (u, kind) => q.clear.run(u, kind),
  };
}
