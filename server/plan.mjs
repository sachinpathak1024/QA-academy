// Study plans: choose topics, then spread them over days. Everything here is simple arithmetic.
export function matchJd(content, text) {
  const t = ' ' + String(text).toLowerCase().replace(/[^a-z0-9+#./ ]+/g, ' ') + ' ';
  const found = content.skills.filter(s => s.words.some(w => new RegExp(`[^a-z0-9]${w.replace(/[.+*?/]/g, '\\$&')}(?![a-z0-9+#])`).test(t)));
  return { skills: found.map(s => ({ name: s.name, modules: s.modules, covered: s.modules.length > 0, note: s.note })), modules: [...new Set(found.flatMap(s => s.modules))] };
}
const TAGS = { must: 1, should: 2, good: 3 };
// The "should" and "good" items that do not fit into the normal time of a plan. They stay in the library as extras.
// More hours or days bring them back. Less time does not remove more: then the plan says openly that it does not fit.
function extrasOf(content, p, chosen, hours, days) {
  const study = d => d - Math.floor(d / p.revisionEvery) - (d % p.revisionEvery ? 1 : 0), room = Math.max(study(days) * hours, study(p.days) * 2) * 60 * (1 - p.reserve) * .9;
  let used = 0; const optional = [];
  for (const m of content.modules.filter(m => p.modules.includes(m.id) && chosen.includes(m.id))) {
    for (const [ids, all] of [[m.lessons, content.lessons], [m.labs, content.labs]]) ids.forEach((id, i) => { const l = all[id], t = TAGS[l.tag], min = minutesOf(l, p); if (t === 1) used += min; else if (t <= p.depth) optional.push({ id, min, rank: t + i / ids.length }); });
    used += (m.quiz.length ? 15 : 0) + questionMinutes(content, m.id, p);
  }
  const extra = []; for (const o of optional.sort((a, b) => a.rank - b.rank)) if (used + o.min <= room) used += o.min; else extra.push(o.id);
  return extra;
}
const minutesOf = (l, p) => Math.round((p.quick && l.short || l.minutes) * p.pace);
const questionMinutes = (content, id, p) => { const n = content.questions.filter(q => q.module === id).length; return n ? 5 + n * (p.quick ? 2 : 3) : 0; };
export function buildPlan(content, { preset = '12w', modules, hours = 2, days, drop = [] } = {}) {
  const p = Object.hasOwn(content.plans, preset) && content.plans[preset]; if (!p) throw Object.assign(new Error('Unknown plan'), { status: 400 }); if (modules != null && !Array.isArray(modules)) modules = null; if (!Array.isArray(drop)) drop = [];
  const known = new Set(content.modules.map(m => m.id)), chosen = (modules?.length ? modules : p.modules).filter(m => known.has(m)); hours = Math.min(12, Math.max(.5, +hours || 2)); days = Math.min(365, Math.max(3, Math.round(+days || p.days)));
  const items = [], perModule = {}, extras = extrasOf(content, p, chosen, hours, days), skip = new Set([...drop, ...extras]);
  for (const m of content.modules.filter(m => chosen.includes(m.id))) {
    // Topics the learner adds are shown in full down to "should know", even in a short plan.
    const limit = p.modules.includes(m.id) ? p.depth : Math.max(2, p.depth); let mins = 0;
    for (const id of m.lessons) { const l = content.lessons[id]; if (TAGS[l.tag] <= limit && !skip.has(id)) { const min = minutesOf(l, p); items.push({ type: 'lesson', id, title: l.title, module: m.id, tag: l.tag, minutes: min }); mins += min; } }
    for (const id of m.labs) { const l = content.labs[id]; if (TAGS[l.tag] <= limit && !skip.has(id)) { const min = minutesOf(l, p); items.push({ type: 'lab', id, title: l.title, module: m.id, tag: l.tag, minutes: min }); mins += min; } }
    if (m.quiz.length) { items.push({ type: 'quiz', id: m.id, title: `Quiz: ${m.title}`, module: m.id, tag: 'must', minutes: 15 }); mins += 15; }
    const asked = content.questions.filter(q => q.module === m.id).length;
    if (asked) { const min = questionMinutes(content, m.id, p); items.push({ type: 'questions', id: m.id, title: `Answer aloud: ${asked} interview questions, ${m.title}`, module: m.id, tag: 'must', minutes: min }); mins += min; }
    perModule[m.id] = mins;
  }
  const isRevision = d => d % p.revisionEvery === 0 || d === days, learning = Array.from({ length: days }, (_, i) => i + 1).filter(d => !isRevision(d));
  // A part of each day stays free for practice, tickets and flashcards.
  const daily = hours * 60 * (1 - p.reserve), total = items.reduce((s, i) => s + i.minutes, 0), room = learning.length * daily, out = Array.from({ length: days }, (_, i) => ({ day: i + 1, items: [] }));
  // A task that is longer than one study day is split over several days.
  for (let i = 0; i < items.length; i++) if (items[i].minutes > daily * 1.2) { const n = Math.ceil(items[i].minutes / daily), it = items[i]; items.splice(i, 1, ...Array.from({ length: n }, (_, j) => ({ ...it, title: `${it.title} (part ${j + 1} of ${n})`, minutes: Math.round(it.minutes / n) }))); i += n - 1; }
  let k = 0, used = 0, left = total; const overflow = [];
  for (let n = 0; n < learning.length; n++) {
    // Share the remaining work evenly over the remaining days, but never above the daily hours (by more than one item).
    const target = Math.min(daily, left / (learning.length - n)); used = 0; const day = out[learning[n] - 1];
    while (k < items.length && (used === 0 || used + items[k].minutes / 2 <= target)) { day.items.push(items[k]); used += items[k].minutes; left -= items[k].minutes; k++; }
    if (hours * 60 - used >= 15) day.items.push({ type: 'practice', title: p.practice[n % p.practice.length], minutes: Math.round((hours * 60 - used) / 5) * 5 });
  }
  overflow.push(...items.slice(k));
  for (const d of out) if (isRevision(d.day)) d.items.push({ type: 'revise', title: d.day === days ? 'Last day: read the one-page notes, do one mock interview, sleep well' : 'Revision day: flashcards, "my mistakes", and repeat one lab without hints', minutes: Math.round(hours * 60) });
  const overMin = overflow.reduce((s, i) => s + i.minutes, 0), fits = !overflow.length, advice = [];
  if (!fits) {
    let d = days; while (d < 365) { d++; if ((d - Math.floor(d / p.revisionEvery) - (d % p.revisionEvery ? 1 : 0)) * daily >= total * 1.08) break; }
    advice.push({ type: 'days', value: d, text: `Add ${d - days} more days (${d} in total)` }, { type: 'hours', value: Math.min(12, Math.ceil(hours * total * 1.08 / room * 2) / 2), text: `Study ${Math.min(12, Math.ceil(hours * total * 1.08 / room * 2) / 2)} hours a day` });
    const extra = items.filter(i => i.type === 'lesson' || i.type === 'lab').sort((a, b) => TAGS[b.tag] - TAGS[a.tag]), gone = []; let cut = 0; for (const i of extra) { if (cut >= overMin * 1.1 || i.tag === 'must') break; cut += i.minutes; gone.push(i.id); }
    if (gone.length) advice.push({ type: 'drop', value: gone, text: `Leave out ${gone.length} less important item${gone.length > 1 ? 's' : ''}`, names: items.filter(i => gone.includes(i.id)).map(i => i.title) });
  }
  return { preset, title: p.title, note: p.note, modules: chosen, hours, days, drop, totalMinutes: total, perModule, schedule: out, extras: extras.filter(id => chosen.includes((content.lessons[id] || content.labs[id]).module)).map(id => ({ id, type: content.lessons[id] ? 'lesson' : 'lab', title: (content.lessons[id] || content.labs[id]).title })), fits, overflow, advice };
}
export const moduleHours = content => Object.fromEntries(content.modules.map(m => [m.id, Math.round((m.lessons.reduce((s, i) => s + content.lessons[i].minutes, 0) + m.labs.reduce((s, i) => s + content.labs[i].minutes, 0) + 15) / 6) / 10]));
