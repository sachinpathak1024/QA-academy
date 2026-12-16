// docker compose exec app node server/reset-password.mjs <username>   asks for the new password. ./qa reset-password sends it by standard input.
import { createInterface } from 'node:readline/promises'; import { openDb, hashPassword } from './db.mjs';
const db = openDb((process.env.DATA_DIR || new URL('../data', import.meta.url).pathname) + '/academy.db'), name = process.argv[2];
if (name === '--list') { for (const u of db.prepare('SELECT username, name FROM users').all()) console.log(`${u.username}  (${u.name})`); process.exit(); }
const u = db.prepare('SELECT id FROM users WHERE username=?').get(name || ''); if (!u) { console.error('No learner has this username. See all names with: docker compose exec app node server/reset-password.mjs --list'); process.exit(1); }
let p = ''; if (process.stdin.isTTY) { const rl = createInterface({ input: process.stdin, output: process.stdout }); p = await rl.question('New password, 8 or more characters (you can see it while you type): '); rl.close(); } else for await (const c of process.stdin) p += c; p = p.replace(/\r?\n$/, ''); if (p.length < 8) { console.error('The password needs at least 8 characters.'); process.exit(1); }
db.prepare('UPDATE users SET pass=? WHERE id=?').run(hashPassword(p), u.id); db.prepare('DELETE FROM sessions WHERE user_id=?').run(u.id); console.log('Done. You can log in with the new password.');
