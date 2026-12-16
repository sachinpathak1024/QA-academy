// Proves that every lab works: the starting files must NOT pass, the official solution MUST pass.
// Needs a running app. Usage: node tests/verify-labs.mjs [part of a lab id ...]
import { loadContent } from '../server/content.mjs'; import { Learner } from './helpers.mjs';
const c = loadContent(new URL('../content', import.meta.url).pathname), only = process.argv.slice(2), me = await Learner.create('verify'), tier = (await me.get('/api/labs-status')).body.tier;
let ok = 0, bad = 0, skipped = 0; const fail = (id, why) => { bad++; console.log(`FAIL ${id}: ${why}`); };
for (const l of Object.values(c.labs)) {
  if (only.length && !only.some(o => l.id.includes(o))) continue;
  if (l.opts.tier === 'full' && tier !== 'full') { skipped++; continue; }
  const u = `/api/labs/${l.id}`, t0 = Date.now(), s = await me.post(u + '/start', {}); if (s.status !== 200) { fail(l.id, 'start: ' + JSON.stringify(s.body)); continue; }
  if (l.hints.length !== 3 || !l.solution || !l.brief) fail(l.id, 'needs a brief, 3 hints and a solution');
  const right = l.ask.map(q => q.accept ? q.accept[0] : q.right);
  if (l.kind === 'hunt' || l.kind === 'phone') {
    const r0 = await me.post(u + '/report', { title: 'Something is broken somewhere', steps: 'Open it. Click it.', expected: 'It should work fine', actual: 'It does not work at all', area: 'cart' }); if (r0.body.ok) fail(l.id, 'a meaningless report was accepted');
    let last; for (const id of l.opts.bugs) { const b = c.bugs.find(x => x.id === id); last = await me.post(u + '/report', b); if (!last.body.ok) fail(l.id, `own report refused for ${id}: ${JSON.stringify(last.body)}`); }
    if (!last.body.passed) { fail(l.id, 'not passed after all reports'); continue; }
  } else {
    const work = l.kind !== 'exercise', wrong = await me.post(u + '/check', { answers: l.ask.map(q => q.accept ? 'zzz' : q.options.map((_, i) => i).filter(i => !q.right.includes(i))) });
    if (wrong.body.passed !== false) fail(l.id, 'the starting files or wrong answers pass: ' + JSON.stringify(wrong.body).slice(0, 300));
    if (work) { if (Object.keys(l.solved).length) await me.post(u + '/files', { files: l.solved }); if (l.solve) { const r = await me.post(u + '/run', { cmd: l.solve }); if (r.body.code) { fail(l.id, 'the solve script failed: ' + r.body.out); continue; } } }
    const r = await me.post(u + '/check', { answers: right }); if (!r.body.passed) { fail(l.id, 'the official solution does not pass: ' + JSON.stringify(r.body).slice(0, 1800)); continue; }
  }
  ok++; console.log(`ok   ${l.id} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
console.log(`\n${ok} labs work, ${bad} problems, ${skipped} skipped (tool set: ${tier})`); process.exit(bad ? 1 : 0);
