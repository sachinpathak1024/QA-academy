// Reads the course text. Files are Markdown, split into parts by lines that start with "@@".
import { createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
export const FIGS = ['flow', 'cycle', 'time', 'venn', 'nest', 'pyramid', 'stack', 'versus', 'matrix', 'range', 'word', 'bars', 'tree', 'talk', 'parts', 'waves', 'grid', 'sets', 'git'];
const parts = text => { const out = []; let cur; for (const line of text.split('\n')) { const m = line.match(/^@@ (\S+) ?(.*)$/); if (m) out.push(cur = { tag: m[1], arg: m[2].trim(), body: [] }); else cur?.body.push(line); } for (const p of out) p.body = p.body.join('\n').replace(/^\n+|\s+$/g, ''); return out; };
// "? question", "+ right", "- wrong", "= typed answer | other accepted answer", "> why"
export function parseQuiz(text) {
  const list = []; let q;
  for (const l of text.split('\n')) {
    const c = l[0], v = l.slice(2).trim();
    if (c === '?') list.push(q = { q: v, options: [], right: [], why: '' });
    else if (!q) continue;
    else if (c === '+') { q.right.push(q.options.length); q.options.push(v); } else if (c === '-') q.options.push(v);
    else if (c === '=') q.accept = v.split('|').map(x => x.trim()); else if (c === '>') q.why = v;
  }
  for (const q of list) if (q.options.length > 1) {
    const key = i => createHash('md5').update(q.q + '|' + q.options[i]).digest('hex'), order = q.options.map((_, i) => i).sort((a, b) => key(a) < key(b) ? -1 : 1);
    q.right = q.right.map(r => order.indexOf(r)).sort((a, b) => a - b); q.options = order.map(i => q.options[i]);
  }
  return list;
}
function parseQuestions(text, module, from = 0) {
  const list = []; let q;
  for (const l of text.split('\n')) {
    const m = l.match(/^Q\[([^\]]+)\]: (.*)$/);
    if (m) { const [level, round] = m[1].split(','); list.push(q = { id: `${module}-${from + list.length + 1}`, module, level: level.trim(), round: (round || 'technical').trim(), q: m[2], a: '' }); }
    else if (q) q.a += l.replace(/^A: /, '') + '\n';
  }
  for (const x of list) x.a = x.a.trim(); return list;
}
// "@@ easy id": the first line is the answer in one sentence. Then short points, "Example: ...", and for a lesson one quick question.
export function parseEasy(text) {
  const at = text.search(/^\? /m), lines = (at < 0 ? text : text.slice(0, at)).split('\n').filter(l => l.trim()), points = lines.slice(1).filter(l => l.startsWith('- ')).map(l => l.slice(2).trim()), example = lines.find(l => l.startsWith('Example: '))?.slice(9) || '';
  return { line: lines[0] || '', points, example, ...(at < 0 ? {} : { check: parseQuiz(text.slice(at))[0] }) };
}
// maps.md: "# emoji Branch | lesson" and "- word | note".
export function parseMaps(text) {
  return text.split(/^@@ map /m).slice(1).map(p => { const [id, ...rest] = p.trim().split('\n'), m = { id: id.trim(), branches: [] }; for (const l of rest.filter(x => x.trim())) { const [a, b] = l.slice(2).split(' | '); if (!b || !'#-'.includes(l[0])) throw new Error(`maps.md, ${m.id}: cannot read "${l}"`); if (l[0] === '#') m.branches.push({ title: a, lesson: b.trim(), leaves: [] }); else m.branches.at(-1).leaves.push({ word: a, note: b.trim() }); } return m; });
}
// flows.md: "# emoji Step | who", then "what:", "wrong:", "ask: question => answer", and sometimes "back:".
export function parseFlows(text) {
  return text.split(/^@@ flow /m).slice(1).map(p => {
    const [head, ...rest] = p.trim().split('\n'), [id, icon, title, module, lesson, about] = head.split('|').map(s => s.trim()), f = { id, icon, title, module, lesson, about, steps: [] };
    for (const l of rest.filter(x => x.trim())) { if (l.startsWith('# ')) { const [t, who] = l.slice(2).split(' | '); f.steps.push({ title: t, who }); continue; } const m = l.match(/^(what|wrong|ask|back): (.+)$/); if (!m) throw new Error(`flows.md, ${id}: cannot read "${l}"`); if (m[1] === 'ask') [f.steps.at(-1).ask, f.steps.at(-1).answer] = m[2].split(' => '); else f.steps.at(-1)[m[1]] = m[2]; }
    for (const s of f.steps) if (!s.who || !s.what || !s.wrong || !s.ask || !s.answer) throw new Error(`flows.md, ${id}: "${s.title}" needs who, what, wrong and ask`); return f;
  });
}
// pairs.md: "Row | left | right", then "Say:" and "Yaad:".
export function parsePairs(text) {
  return text.split(/^@@ pair /m).slice(1).map(p => {
    const [head, ...rest] = p.trim().split('\n'), [id, module, a, b] = head.split('|').map(s => s.trim()), x = { id, module, a, b, rows: [] };
    for (const l of rest.filter(y => y.trim())) if (l.startsWith('Say: ')) x.say = l.slice(5); else if (l.startsWith('Yaad: ')) x.yaad = l.slice(6); else { const r = l.split(' | '); if (r.length !== 3) throw new Error(`pairs.md, ${id}: cannot read "${l}"`); x.rows.push(r); }
    if (!x.say || !x.yaad || x.rows.length < 2) throw new Error(`pairs.md, ${id}: needs rows, Say and Yaad`); return x;
  });
}
// speak.md: spoken answers. "30:" the short answer, "- Part | text" four times, "? follow-up => answer", "! mistake => better".
export function parseSpeak(text) {
  return text.split(/^@@ say /m).slice(1).map(p => {
    const [id, ...rest] = p.trim().split('\n'), x = { id: id.trim(), short: '', parts: [], follow: [], mistakes: [] };
    for (const l of rest.filter(y => y.trim())) { const two = s => { const r = l.slice(2).split(s); if (r.length !== 2) throw new Error(`speak.md, ${x.id}: cannot read "${l}"`); return r.map(y => y.trim()); }; if (l.startsWith('30: ')) x.short = l.slice(4); else if (l.startsWith('- ')) x.parts.push(two(' | ')); else if (l.startsWith('? ')) x.follow.push(two(' => ')); else if (l.startsWith('! ')) x.mistakes.push(two(' => ')); else throw new Error(`speak.md, ${x.id}: cannot read "${l}"`); }
    const n = x.short.split(/\s+/).length; if (n < 40 || n > 80) throw new Error(`speak.md, ${x.id}: the short answer has ${n} words, 40 to 80 are good for 30 seconds`); if (x.parts.length < 3 || !x.follow.length || !x.mistakes.length) throw new Error(`speak.md, ${x.id}: needs three parts, a follow-up question and a mistake`); return x;
  });
}
// companies.md: what each type of company looks for, with question ids from speak.md.
export function parseCompanies(text) {
  return text.split(/^@@ company /m).slice(1).map(p => {
    const [head, ...rest] = p.trim().split('\n'), [id, icon, title, about] = head.split('|').map(s => s.trim()), c = { id, icon, title, about, look: '', lists: [], questions: [], ask: [] };
    for (const l of rest.filter(y => y.trim())) if (l.startsWith('look: ')) c.look = l.slice(6); else if (l.startsWith('# ')) c.lists.push({ title: l.slice(2), items: [] }); else if (l.startsWith('- ')) c.lists.at(-1).items.push(l.slice(2).split(' | ')); else if (l.startsWith('questions: ')) c.questions = l.slice(11).trim().split(/\s+/); else if (l.startsWith('ask: ')) c.ask.push(l.slice(5)); else throw new Error(`companies.md, ${id}: cannot read "${l}"`);
    return c;
  });
}
// Folder notes/: revision notes in points. "# emoji Page title", Markdown points, "> key line", "fig: lesson-id number", "yaad: Hinglish".
export function parseNotes(text, lessons) {
  return text.split(/^@@ note /m).slice(1).map(p => {
    const [id, ...rest] = p.trim().split('\n'), n = { id: id.trim(), pages: [] }; let md = [];
    const flush = () => { if (md.join('').trim()) n.pages.at(-1).blocks.push({ md: md.join('\n').trim() }); md = []; };
    for (const l of rest) {
      if (l.startsWith('# ')) { if (n.pages.length) flush(); n.pages.push({ title: l.slice(2).trim(), blocks: [] }); continue; } if (!n.pages.length) { if (l.trim()) throw new Error(`notes, ${n.id}: text before the first page`); continue; }
      const f = l.match(/^fig: ([\w-]+) (\d+)$/); if (f) { flush(); const fig = lessons[f[1]]?.figs?.[+f[2]]; if (!fig) throw new Error(`notes, ${n.id}: no diagram ${f[1]} ${f[2]}`); n.pages.at(-1).blocks.push({ fig, lesson: f[1] }); }
      else if (l.startsWith('yaad: ')) { flush(); n.pages.at(-1).blocks.push({ yaad: l.slice(6) }); } else if (l.startsWith('> ')) { flush(); n.pages.at(-1).blocks.push({ key: l.slice(2) }); } else md.push(l.startsWith('## ') ? '#' + l : l);
    }
    flush(); if (!n.pages.length || n.pages.some(x => !x.blocks.length)) throw new Error(`notes, ${n.id}: a page is empty`); return n;
  });
}
export function loadContent(dir) {
  const c = { modules: [], lessons: {}, labs: {}, questions: [], notes: {} }, json = f => JSON.parse(fs.readFileSync(path.join(dir, f)));
  for (const f of fs.readdirSync(dir + '/modules').filter(f => f.endsWith('.md')).sort()) {
    const text = fs.readFileSync(`${dir}/modules/${f}`, 'utf8'), nl = text.indexOf('\n'), mod = { ...JSON.parse(text.slice(0, nl)), lessons: [], labs: [] };
    let lesson; c.modules.push(mod); mod.quiz = [];
    for (const p of parts(text.slice(nl + 1))) {
      if (p.tag === 'lesson') { const [id, title, tag, minutes] = p.arg.split('|').map(s => s.trim()); if (c.lessons[id]) throw new Error('two lessons named ' + id); lesson = { id, title, tag, minutes: +minutes, module: mod.id, body: p.body }; c.lessons[id] = lesson; mod.lessons.push(id); }
      else if (p.tag === 'quiz') mod.quiz.push(...parseQuiz(p.body)); else if (p.tag === 'questions') c.questions.push(...parseQuestions(p.body, mod.id)); else if (p.tag === 'notes') c.notes[mod.id] = p.body;
      else throw new Error(`${f}: unknown part ${p.tag}`);
    }
  }
  // Folder deep/: more lessons and questions, the detailed part of each lesson and answer, and the Hinglish summaries.
  const words = t => t.split(/\s+/).filter(Boolean).length, deep = fs.existsSync(dir + '/deep') ? fs.readdirSync(dir + '/deep').filter(f => f.endsWith('.md')).sort() : [], later = [];
  for (const f of deep) {
    const text = fs.readFileSync(`${dir}/deep/${f}`, 'utf8'), nl = text.indexOf('\n'), id = JSON.parse(text.slice(0, nl)).module, mod = c.modules.find(m => m.id === id); if (!mod) throw new Error(`${f}: unknown module ${id}`);
    for (const p of parts(text.slice(nl + 1))) {
      if (p.tag === 'lesson') { const [lid, title, tag, minutes] = p.arg.split('|').map(s => s.trim()); if (c.lessons[lid]) throw new Error('two lessons named ' + lid); c.lessons[lid] = { id: lid, title, tag, minutes: +minutes, module: id, body: p.body }; mod.lessons.push(lid); }
      else if (p.tag === 'quiz') mod.quiz.push(...parseQuiz(p.body)); else if (p.tag === 'questions') c.questions.push(...parseQuestions(p.body, id, c.questions.filter(q => q.module === id).length));
      else if (['deep', 'yaad', 'why'].includes(p.tag)) later.push([f, p]); else throw new Error(`${f}: unknown part ${p.tag}`);
    }
  }
  for (const [f, p] of later) {
    if (p.tag === 'why') { const q = c.questions.find(x => x.id === p.arg); if (!q || q.more) throw new Error(`${f}: no question ${p.arg}, or explained twice`); const [more, yaad] = p.body.split(/^Yaad: /m); q.more = more.trim(); q.yaad = (yaad || '').trim(); continue; }
    const l = Object.hasOwn(c.lessons, p.arg) && c.lessons[p.arg]; if (!l || l[p.tag]) throw new Error(`${f}: no lesson ${p.arg}, or it has two parts ${p.tag}`);
    l[p.tag] = p.body; if (p.tag === 'deep') { l.short = l.minutes; l.minutes += Math.round(words(p.body) / 110); }
  }
  // Folder visuals/: the picture and the diagrams of each lesson. A diagram can also belong to interview questions.
  for (const f of fs.existsSync(dir + '/visuals') ? fs.readdirSync(dir + '/visuals').filter(f => f.endsWith('.md')).sort() : []) for (const p of parts(fs.readFileSync(`${dir}/visuals/${f}`, 'utf8'))) {
    const [id, ...a] = p.arg.split('|').map(s => s.trim()), l = Object.hasOwn(c.lessons, id) && c.lessons[id]; if (!l) throw new Error(`${f}: no lesson ${id}`);
    if (p.tag === 'art') { if (l.art) throw new Error(`${f}: two pictures for ${id}`); l.art = { icon: a[0], photo: a[1] || '', caption: a[2] || '' }; continue; }
    if (p.tag !== 'fig' || !FIGS.includes(a[0])) throw new Error(`${f}: unknown part ${p.tag} ${a[0]}`);
    const fig = { kind: a[0], title: a[1], rows: p.body.split('\n').filter(x => x.trim()) }; (l.figs ||= []).push(fig);
    for (const q of (a[2] || '').split(/\s+/).filter(Boolean)) { const x = c.questions.find(y => y.id === q); if (!x || x.fig) throw new Error(`${f}: no question ${q}, or it has two diagrams`); x.fig = fig; x.lesson = id; }
  }
  // Folder easy/: the short version of each lesson and interview answer.
  for (const f of fs.existsSync(dir + '/easy') ? fs.readdirSync(dir + '/easy').filter(f => f.endsWith('.md')).sort() : []) for (const p of parts(fs.readFileSync(`${dir}/easy/${f}`, 'utf8'))) {
    const x = (Object.hasOwn(c.lessons, p.arg) && c.lessons[p.arg]) || c.questions.find(q => q.id === p.arg); if (p.tag !== 'easy' || !x || x.easy) throw new Error(`${f}: no lesson or question ${p.arg}, or it is there twice`);
    x.easy = parseEasy(p.body); if (!x.easy.line || x.easy.points.length < 2 || !x.easy.example) throw new Error(`${f}: ${p.arg} needs one sentence, at least two points and an example`);
  }
  for (const f of fs.readdirSync(dir + '/labs').filter(f => f.endsWith('.md')).sort()) {
    let lab;
    for (const p of parts(fs.readFileSync(`${dir}/labs/${f}`, 'utf8'))) {
      if (p.tag === 'lab') {
        const [id, module, title, kind, tag, minutes] = p.arg.split('|').map(s => s.trim()); const mod = c.modules.find(m => m.id === module);
        if (!mod || c.labs[id]) throw new Error(`lab ${id}: unknown module or used twice`);
        lab = { id, module, title, kind, tag, minutes: +minutes, hints: [], files: {}, solved: {}, opts: {}, ask: [], brief: '', solution: '' }; c.labs[id] = lab; mod.labs.push(id);
      } else if (p.tag === 'hint') lab.hints.push(p.body); else if (p.tag === 'file') lab.files[p.arg] = p.body + '\n'; else if (p.tag === 'solved') lab.solved[p.arg] = p.body + '\n';
      else if (p.tag === 'opts') lab.opts = JSON.parse(p.body); else if (p.tag === 'ask') lab.ask = parseQuiz(p.body);
      else if (['brief', 'solution', 'setup', 'solve', 'check'].includes(p.tag)) lab[p.tag] = p.body; else throw new Error(`lab ${lab?.id}: unknown part ${p.tag}`);
    }
  }
  const read = (f, parse) => fs.existsSync(`${dir}/${f}`) ? parse(fs.readFileSync(`${dir}/${f}`, 'utf8')) : []; c.maps = read('maps.md', parseMaps); c.flows = read('flows.md', parseFlows); c.pairs = read('pairs.md', parsePairs); c.speak = read('speak.md', parseSpeak); c.book = fs.existsSync(dir + '/notes') ? fs.readdirSync(dir + '/notes').filter(f => f.endsWith('.md')).sort().flatMap(f => parseNotes(fs.readFileSync(`${dir}/notes/${f}`, 'utf8'), c.lessons)) : []; c.companies = read('companies.md', parseCompanies);
  for (const x of c.speak) if (!c.questions.some(q => q.id === x.id)) throw new Error(`speak.md: no interview question ${x.id}`); for (const x of c.companies) for (const q of x.questions) if (!c.speak.some(s => s.id === q)) throw new Error(`companies.md, ${x.id}: no spoken answer ${q}`);
  const isLesson = (id, where) => { if (!Object.hasOwn(c.lessons, id)) throw new Error(`${where}: no lesson ${id}`); }, isModule = (id, where) => { if (!c.modules.some(m => m.id === id)) throw new Error(`${where}: no module ${id}`); };
  for (const b of c.book) isModule(b.id, 'notes'); for (const m of c.modules) if (c.book.length && !c.book.some(b => b.id === m.id)) throw new Error(`notes: no notes for ${m.id}`);
  for (const m of c.maps) { isModule(m.id, 'maps.md'); m.branches.forEach(b => isLesson(b.lesson, 'maps.md')); const w = m.branches.flatMap(b => b.leaves.map(l => l.word)); if (new Set(w).size !== w.length) throw new Error(`maps.md, ${m.id}: a word is there twice`); } for (const f of c.flows) { isModule(f.module, 'flows.md'); isLesson(f.lesson, 'flows.md'); } for (const p of c.pairs) isModule(p.module, 'pairs.md');
  c.glossary = json('glossary.json'); c.skills = json('skills.json'); c.stories = json('stories.json'); c.plans = json('plans.json'); c.bugs = json('../shoplab/bugs.json');
  return c;
}
export const publicLab = l => ({ id: l.id, module: l.module, title: l.title, kind: l.kind, tag: l.tag, minutes: l.minutes, tier: l.opts.tier || (['code', 'terminal'].includes(l.kind) ? 'core' : 'none'), types: l.opts.types || [] });
