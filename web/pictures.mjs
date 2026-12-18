// Copies the 3D pictures that the course uses from the npm package to public/pics/3d. Run it after a new emoji in content/ or src/.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const web = path.dirname(fileURLToPath(import.meta.url)), from = web + '/node_modules/@lobehub/fluent-emoji-3d/assets/', to = web + '/public/pics/3d/', text = [];
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = d + '/' + e.name; if (e.isDirectory()) walk(f); else if (/visuals\/.*\.md$|(glossary|roles)\.json$|(talks|maps|flows|pairs|companies)\.md$|notes\/.*\.md$|growth\.mjs$|\.jsx$/.test(f)) text.push(fs.readFileSync(f, 'utf8')); else if (/content\/modules\/.*\.md$/.test(f)) text.push(fs.readFileSync(f, 'utf8').split('\n')[0]); } };
walk(web + '/../content'); walk(web + '/src'); walk(web + '/../server');
export const code = e => [...e].map(c => c.codePointAt(0).toString(16).padStart(4, '0')).filter(c => c !== 'fe0f').join('-');
const have = new Map(fs.readdirSync(from).map(f => [f.replace('.webp', '').replaceAll('-fe0f', ''), f])), seen = new Set(), missing = [];
for (const { segment: s } of new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(text.join('\n'))) if (/\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F|\u20E3|\p{Extended_Pictographic}‍/u.test(s)) seen.add(s);
fs.rmSync(to, { recursive: true, force: true }); fs.mkdirSync(to, { recursive: true });
for (const e of seen) { const f = have.get(code(e)); if (f) fs.copyFileSync(from + f, to + code(e) + '.webp'); else missing.push(e); }
console.log(`${seen.size - missing.length} pictures copied.${missing.length ? ' Not found: ' + missing.join(' ') : ''}`); if (missing.length) process.exit(1);
