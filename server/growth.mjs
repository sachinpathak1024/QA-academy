// Career paths, skill map, exam practice, talk practice, challenges and badges.
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import { gradeAsk } from './grade.mjs'; import { parseQuiz } from './content.mjs';
const fail = (m, status = 400) => Object.assign(new Error(m), { status }), sum = l => l.reduce((a, b) => a + b, 0), avg = l => l.length ? sum(l) / l.length : 0;
// content/talks.md: ": line of the other person", "+2 what you say => what they answer || why". Points: 2 best, 1 okay, 0 bad.
export function parseTalks(text) {
  return text.split(/^@@ talk /m).slice(1).map(p => {
    const [head, ...rest] = p.split('\n'), [id, title, who, icon, job, goal] = head.split('|').map(s => s.trim()), t = { id, title, who, icon, job, goal, intro: '', steps: [] };
    for (const l of rest) {
      const m = l.match(/^\+([012]) (.+?) => (.+?) \|\| (.+)$/);
      if (l.startsWith(': ')) t.steps.push({ line: l.slice(2), options: [] }); else if (m) t.steps.at(-1).options.push({ points: +m[1], say: m[2], reply: m[3], why: m[4] }); else if (l.trim()) { if (t.steps.length) throw new Error(`talks.md, ${id}: cannot read "${l}"`); t.intro += l + ' '; }
    }
    for (const s of t.steps) { if (s.options.length !== 3 || sum(s.options.map(o => o.points)) !== 3) throw new Error(`talks.md, ${id}: each line needs answers with 2, 1 and 0 points`); const key = o => createHash('md5').update(id + o.say).digest('hex'); s.options.sort((a, b) => key(a) < key(b) ? -1 : 1); }
    return t;
  });
}
export const SKILLS = [
  { id: 'design', title: 'Test design', icon: '🔍', mods: ['manual', 'types'] }, { id: 'team', title: 'Teamwork', icon: '🤝', mods: ['agile'], talks: true }, { id: 'tools', title: 'Linux and Git', icon: '🐧', mods: ['linux', 'git'] }, { id: 'data', title: 'Databases', icon: '🗄️', mods: ['sql'] }, { id: 'api', title: 'API testing', icon: '🛎️', mods: ['api'] },
  { id: 'code', title: 'Programming', icon: '⌨️', mods: ['prog'] }, { id: 'ui', title: 'UI automation', icon: '🤖', mods: ['selpy', 'seljava', 'cypress', 'playwright'], best: true }, { id: 'mobile', title: 'Mobile', icon: '📱', mods: ['mobile'] }, { id: 'device', title: 'Devices and IoT', icon: '📡', mods: ['device'] }, { id: 'pipe', title: 'Pipelines', icon: '🚦', mods: ['cicd'] }, { id: 'ai', title: 'AI quality', icon: '🧠', mods: ['ai'] },
];
const CHALLENGES = [
  { id: 'starter', title: 'Starter', icon: '🥉', n: 3, about: 'Three labs about finding bugs, test design and the first commands.', mods: ['manual', 'agile', 'linux', 'git'] },
  { id: 'tester', title: 'Tester', icon: '🥈', n: 3, about: 'Three labs about test types, databases and APIs.', mods: ['types', 'sql', 'api'] },
  { id: 'auto', title: 'Automation', icon: '🥇', n: 3, about: 'Three labs with code, the browser, the pipeline or AI.', mods: ['prog', 'selpy', 'seljava', 'cypress', 'playwright', 'cicd', 'mobile', 'ai'] },
];
export function makeGrowth({ content, store, labs, route, certificates, dir }) {
  const chapters = fs.readFileSync(dir + '/exam.md', 'utf8').split(/^@@ chapter /m).slice(1).map(p => { const [n, title] = p.split('\n')[0].split('|').map(s => s.trim()); return { n: +n, title, list: parseQuiz(p) }; });
  const bank = chapters.flatMap(c => c.list.map((q, i) => ({ ...q, ch: c.n, id: `exam-${c.n}-${i}`, set: i < c.list.length / 2 ? 'a' : 'b' }))), setOf = id => id === 'a' || id === 'b' ? bank.filter(q => q.set === id) : bank.filter(q => 'ch' + q.ch === id);
  const talks = parseTalks(fs.readFileSync(dir + '/talks.md', 'utf8')), roles = JSON.parse(fs.readFileSync(dir + '/roles.json'));
  for (const r of roles) { for (const m of r.modules) if (!content.modules.some(x => x.id === m)) throw new Error(`roles.json: unknown module ${m}`); for (const t of r.talks) if (!talks.some(x => x.id === t)) throw new Error(`roles.json: unknown talk ${t}`); }
  // The value of a module: labs count half, the quiz 30, lessons 20. Who passes the quiz with 80% knows the lessons already.
  const all = u => ({ lessons: store.list(u.id, 'lesson'), labs: store.list(u.id, 'lab'), quiz: store.list(u.id, 'quiz') }), must = (l, from) => { const x = l.filter(i => from[i].tag === 'must'); return x.length ? x : l; };
  const value = (id, d) => { const m = content.modules.find(x => x.id === id), labsOf = must(m.labs, content.labs), les = must(m.lessons, content.lessons), q = d.quiz[id]?.best || 0; return 50 * avg(labsOf.map(i => d.labs[i]?.passed ? 1 : 0)) + .3 * q + 20 * (q >= 80 ? 1 : avg(les.map(i => d.lessons[i] ? 1 : 0))); };
  function skills(u) { const d = all(u), t = store.list(u.id, 'talk'); return SKILLS.map(s => { const v = s.mods.map(m => value(m, d)); let x = s.best ? Math.max(...v) : avg(v); if (s.talks) x = x * .6 + .4 * avg(talks.map(k => t[k.id]?.best || 0)); return { id: s.id, title: s.title, icon: s.icon, value: Math.round(x), module: s.best ? s.mods[v.indexOf(Math.max(...v))] : s.mods.find((m, i) => v[i] < 100) || s.mods[0] }; }); }
  // What a role needs: 75 in each skill that belongs to its modules.
  const needs = r => SKILLS.filter(s => s.mods.some(m => r.modules.includes(m))).map(s => s.id);
  const count = d => Array.isArray(d) ? d.length : d && typeof d === 'object' ? Math.max(0, ...Object.values(d).filter(Array.isArray).map(x => x.length)) : 0;
  const BADGES = [
    ['Learn', '🌱', 'First lesson', 'Finish one lesson', x => [x.les, 1]], ['Learn', '📚', 'Reader', 'Finish 25 lessons', x => [x.les, 25]], ['Learn', '🎓', 'Every lesson', `Finish all ${Object.keys(content.lessons).length} lessons`, x => [x.les, Object.keys(content.lessons).length]], ['Learn', '✅', 'Quiz starter', 'Pass 3 quizzes with 70%', x => [x.quiz70, 3]], ['Learn', '💯', 'No mistake', 'Get 100% in one quiz', x => [x.quiz100, 1]], ['Learn', '🧭', 'All topics', 'Pass the quiz of each module', x => [x.quiz70, content.modules.filter(m => m.quiz.length).length]],
    ['Practise', '🧪', 'First lab', 'Pass one lab', x => [x.lab, 1]], ['Practise', '🔧', 'Hands on', 'Pass 10 labs', x => [x.lab, 10]], ['Practise', '🏗️', 'Builder', 'Pass 50 labs', x => [x.lab, 50]], ['Practise', '💪', 'On my own', 'Pass 10 labs without a hint', x => [x.alone, 10]], ['Practise', '🐞', 'Bug hunter', 'Pass 5 bug hunts', x => [x.hunt, 5]], ['Practise', '🌍', 'Three languages', 'Pass a Python, a Java and a JavaScript lab', x => [x.langs, 3]],
    ['Team', '🎫', 'Ticket closer', 'Close your first bug ticket', x => [x.closed, 1]], ['Team', '🏃', 'Sprint done', 'Finish one sprint', x => [x.sprints, 1]], ['Team', '🚨', 'Fire fighter', 'Solve an incident in the DevOps room', x => [x.drills, 1]], ['Team', '💬', 'Good talk', 'Reach 75% in one talk', x => [x.talk75, 1]], ['Team', '🕊️', 'Diplomat', `Reach 75% in all ${talks.length} talks`, x => [x.talk75, talks.length]], ['Team', '🔥', 'Seven days', 'Learn on 7 different days', x => [x.days, 7]],
    ['Career', '⏱️', 'Under pressure', 'Win one challenge', x => [x.wins, 1]], ['Career', '🥇', 'Triple winner', 'Win a challenge of each level', x => [x.winLevels, CHALLENGES.length]], ['Career', '📝', 'Exam passed', 'Pass a full practice exam in time', x => [x.exams, 1]], ['Career', '🎤', 'Interview ready', 'Do 3 mock interviews', x => [x.mocks, 3]], ['Career', '🏅', 'First certificate', 'Earn one module certificate', x => [x.certs, 1]], ['Career', '🏆', 'Final project', 'Pass the final project', x => [x.project, 1]], ['Career', '🗣️', 'Clear voice', 'Say 10 interview answers aloud with 75%', x => [x.spoken, 10]],
  ].map(([family, icon, title, text, f], i) => ({ id: 'b' + i, family, icon, title, text, f }));
  const times = d => [...Object.values(d.lessons).map(x => x.at), ...Object.values(d.labs).map(x => x.passedAt), ...Object.values(d.quiz).map(x => x.at)];
  function facts(u) {
    const d = all(u), passed = Object.entries(d.labs).filter(([id, x]) => x.passed && content.labs[id]), ex = store.get(u.id, 'state', 'examHistory', []), t = store.list(u.id, 'talk'), won = store.get(u.id, 'state', 'challengeHistory', []).filter(x => x.won), lang = r => passed.some(([id]) => r.test(Object.keys(content.labs[id].files).join(' ')));
    const at = [...times(d), ...ex.map(x => x.at), ...Object.values(t).map(x => x.at), ...Object.values(store.list(u.id, 'speak')).map(x => x.at)].filter(Boolean);
    return { at, les: Object.keys(d.lessons).length, lab: passed.length, quiz70: Object.values(d.quiz).filter(q => q.best >= 70).length, quiz100: Object.values(d.quiz).filter(q => q.best === 100).length, alone: passed.filter(([, x]) => !x.hints && !x.solution).length, hunt: passed.filter(([id]) => ['hunt', 'phone'].includes(content.labs[id].kind)).length, langs: [/\.py\b/, /\.java\b/, /\.js\b/].filter(lang).length,
      closed: Object.values(store.list(u.id, 'ticket')).filter(x => x.type === 'bug' && x.status === 'Closed').length, sprints: Object.keys(store.list(u.id, 'sprintHistory')).length, drills: (store.get(u.id, 'state', 'ops')?.solved || []).length, talk75: talks.filter(k => t[k.id]?.best >= 75).length, days: new Set(at.map(x => new Date(x).toDateString())).size, wins: won.length, winLevels: new Set(won.map(x => x.level)).size, exams: ex.filter(x => x.passed && x.full).length, mocks: count(store.get(u.id, 'doc', 'mocks')), spoken: Object.values(store.list(u.id, 'speak')).filter(x => Math.max(x.short || 0, x.long || 0) >= 75).length, certs: certificates(u).length, project: d.labs['project-final']?.passed ? 1 : 0 };
  }
  function badges(u, x) { const have = store.list(u.id, 'badge'); return BADGES.map(({ f, ...b }) => { const [v, goal] = f(x); if (v >= goal && !have[b.id]) have[b.id] = store.put(u.id, 'badge', b.id, { at: Date.now() }); return { ...b, value: Math.min(v, goal), goal, at: have[b.id]?.at || null }; }); }
  route('GET /api/growth', ({ user }) => { const x = facts(user), goal = store.get(user.id, 'state', 'role'); return { talkTitles: Object.fromEntries(talks.map(t => [t.id, t.title.replaceAll('"', '')])), skills: skills(user), badges: badges(user, x), role: goal, roles: roles.map(r => ({ ...r, skills: needs(r) })), times: x.at, talks: Object.fromEntries(Object.entries(store.list(user.id, 'talk')).map(([k, v]) => [k, v.best])), exams: store.get(user.id, 'state', 'examHistory', []), wins: x.wins }; });
  route('POST /api/growth/role', ({ user, b }) => { if (b.role && !roles.some(r => r.id === b.role)) throw fail('Unknown career path', 404); store.put(user.id, 'state', 'role', b.role || null); return {}; });

  // Exam practice. The time runs on the server, so closing the page does not stop it.
  const LIMIT = { a: 60, b: 60 }, openExam = u => { const e = store.get(u.id, 'state', 'exam'); return e && e.at + (e.minutes ? (e.minutes + 60) * 6e4 : 7 * 864e5) > Date.now() ? e : null; }, show = e => e && ({ ...e, left: e.minutes ? Math.max(0, e.at + e.minutes * 6e4 - Date.now()) : null, questions: setOf(e.set).map(q => ({ q: q.q, options: q.options, ch: q.ch })) });
  route('GET /api/exam', ({ user }) => ({ chapters: chapters.map(c => ({ n: c.n, title: c.title, count: c.list.length, inExam: c.list.length / 2 })), history: store.get(user.id, 'state', 'examHistory', []), open: show(openExam(user)) }));
  route('POST /api/exam/start', ({ user, b }) => { if (typeof b.set !== 'string' || !setOf(b.set).length) throw fail('Unknown exam', 404); return show(store.put(user.id, 'state', 'exam', { set: b.set, at: Date.now(), minutes: LIMIT[b.set] ? (b.extra ? 75 : 60) : 0 })); });
  route('POST /api/exam/stop', ({ user }) => { store.del(user.id, 'state', 'exam'); return {}; });
  route('POST /api/exam/finish', ({ user, b }) => {
    const e = openExam(user); if (!e) throw fail('No exam is running. Start a new one.', 409); const list = setOf(e.set), g = gradeAsk(list, b.answers), full = !!LIMIT[e.set], used = Math.round((Date.now() - e.at) / 1000), late = full && used > e.minutes * 60 + 45, percent = Math.round(g.score / g.total * 100), by = {};
    g.results.forEach((r, i) => { const q = list[i]; r.right = q.right; const c = by[q.ch] ||= { ok: 0, n: 0 }; c.n++; if (r.ok) { c.ok++; store.del(user.id, 'mistake', q.id); } else store.put(user.id, 'mistake', q.id, { q: q.q, a: q.options[q.right[0]], why: q.why, at: Date.now() }); });
    const row = { set: e.set, full, score: g.score, total: g.total, percent, by, seconds: used, late, passed: percent >= 65 && !late, at: Date.now() }; store.put(user.id, 'state', 'examHistory', [row, ...store.get(user.id, 'state', 'examHistory', [])].slice(0, 30)); store.del(user.id, 'state', 'exam'); return { ...row, results: g.results };
  });

  route('GET /api/talks', ({ user }) => { const t = store.list(user.id, 'talk'); return talks.map(k => ({ ...k, best: t[k.id]?.best ?? null })); });
  route('POST /api/talks/:id', ({ user, p, b }) => { const t = talks.find(x => x.id === p.id); if (!t) throw fail('This talk does not exist', 404); if (!Array.isArray(b.picks) || b.picks.length !== t.steps.length || b.picks.some((x, i) => !t.steps[i].options[x])) throw fail('Finish the talk first'); const percent = Math.round(sum(b.picks.map((x, i) => t.steps[i].options[x].points)) / (2 * t.steps.length) * 100), old = store.get(user.id, 'talk', t.id, { best: 0 }); store.put(user.id, 'talk', t.id, { best: Math.max(old.best, percent), at: Date.now() }); return { percent, best: Math.max(old.best, percent) }; });

  // Challenges: three labs, one clock, no hints.
  const key = ['state', 'challenge'], history = u => store.get(u.id, 'state', 'challengeHistory', []);
  function end(u, c, won) { store.put(u.id, 'state', 'challengeHistory', [{ level: c.level, won, labs: c.labs, done: Object.keys(c.done).length, seconds: Math.round((Math.min(Date.now(), c.at + c.minutes * 6e4) - c.at) / 1000), at: Date.now() }, ...history(u)].slice(0, 30)); store.del(u.id, ...key); }
  const active = u => { const c = store.get(u.id, ...key); if (c && c.at + c.minutes * 6e4 < Date.now()) { end(u, c, false); return null; } return c; };
  const viewC = c => c && ({ ...c, left: c.at + c.minutes * 6e4 - Date.now(), labs: c.labs.map(id => ({ id, title: content.labs[id].title, minutes: content.labs[id].minutes, kind: content.labs[id].kind, done: !!c.done[id] })) });
  route('GET /api/challenge', ({ user }) => ({ active: viewC(active(user)), levels: CHALLENGES.map(({ mods, ...c }) => c), history: history(user).map(h => ({ ...h, labs: h.labs.map(id => content.labs[id]?.title || id) })) }));
  route('POST /api/challenge', async ({ user, b }) => {
    const c = CHALLENGES.find(x => x.id === b.level); if (!c) throw fail('Unknown level', 404); if (active(user)) throw fail('A challenge is already running', 409);
    const tier = (await labs.status(user)).tier, st = store.list(user.id, 'lab'), can = l => ['exercise', 'hunt', 'phone'].includes(l.kind) || tier === 'full' || (tier && l.opts.tier !== 'full'), rank = l => st[l.id]?.solution ? 3 : st[l.id]?.passed ? 2 : st[l.id]?.started ? 1 : 0;
    const pool = c.mods.flatMap(m => content.modules.find(x => x.id === m).labs).map(i => content.labs[i]).filter(can).map(l => [rank(l), Math.random(), l]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map(x => x[2]), pick = [];
    for (const l of pool) if (pick.length < c.n && !pick.some(p => p.module === l.module)) pick.push(l); for (const l of pool) if (pick.length < c.n && !pick.includes(l)) pick.push(l);
    if (pick.length < c.n) throw fail('The labs are not running at the moment, so there are not enough for this level. Try again in a minute, or start the app again.', 503);
    for (const l of pick) if (st[l.id]?.started) await labs.start(user, l.id, true);   // fresh files: an old solution would be no challenge
    return viewC(store.put(user.id, ...key, { level: c.id, title: c.title, labs: pick.map(l => l.id), minutes: sum(pick.map(l => l.minutes)), at: Date.now(), done: {} }));
  });
  route('POST /api/challenge/stop', ({ user }) => { const c = active(user); if (c) end(user, c, false); return {}; });
  const inIt = (u, id) => { const c = active(u); return c?.labs.includes(id) ? c : null; };
  return {
    // Called after each check of a lab.
    labDone(u, id) { const c = inIt(u, id); if (!c || c.done[id]) return null; c.done[id] = Date.now(); if (c.labs.every(x => c.done[x])) { end(u, c, true); return { won: true, level: c.title }; } store.put(u.id, ...key, c); return { won: false }; },
    noHelp(u, id) { if (inIt(u, id)) throw fail('A challenge has no hints. End the challenge on its page to open them again.', 409); },
    hide: (u, id, v) => inIt(u, id) ? { ...v, hints: [], solution: null, challenge: true } : v,
  };
}
