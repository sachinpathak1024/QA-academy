// Fixed, predictable grading. No AI is used here.
const norm = s => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
export const sameAnswer = (given, accept) => accept.some(a => norm(a).replace(/[\s₹,]/g, '') === norm(given).replace(/[\s₹,]/g, ''));
export function gradeAsk(ask, answers) {
  const results = ask.map((q, i) => { const g = answers?.[i]; const ok = q.accept ? sameAnswer(g, q.accept) : Array.isArray(g) && g.length === q.right.length && q.right.every(x => g.includes(x)); return { ok, why: q.why }; });
  return { passed: results.every(r => r.ok), score: results.filter(r => r.ok).length, total: ask.length, results };
}
// A planted bug has "signs": what the report must say (where, with what, what goes wrong). All of them must be there.
// The expected result is not used here, because it describes the right behaviour and not the bug.
const PRAISE = /^(?!.*\b(but|however|still|instead)\b).*\b(works? (fine|correctly|well|as expected|perfectly)|is (fine|correct|ok)|no (problem|bug|issue)s?)\b/;
// The learner chooses what the shop did. Words alone can't tell "the coupon is refused" from "the coupon should be refused".
export const DID = ['allowed', 'refused', 'wrong', 'missing', 'leak', 'error', 'fine'];
const didOf = r => String(r.did ?? '').split(',')[0];
export function matchBug(report, bugs) {
  const did = didOf(report); if (did) bugs = bugs.filter(b => b.did.includes(did));
  const tidy = s => norm(s).replace(/[’‘`]/g, "'"), title = tidy(report.title), text = [title, tidy(report.steps), tidy(report.actual)].join(' . '), actual = tidy(report.actual);
  if (PRAISE.test(actual) || (PRAISE.test(title) && !actual)) return null;
  let best = null; const rule = ruleOf(report);
  for (const b of bugs) {
    const signs = b.signs.map(s => new RegExp(s)); if (!signs.every(r => r.test(text))) continue;
    // The problem itself must be in the title or the actual result, and not only in the steps.
    if (!signs.at(-1).test(title + ' . ' + actual)) continue;
    // "fine" describes the right behaviour, for example "the coupon is refused". That is not this bug.
    if (b.fine && new RegExp(b.fine).test(title + ' . ' + actual)) continue;
    const score = signs.filter(r => r.test(title)).length * 2 + signs.filter(r => r.test(actual)).length + (rule === b.rule ? 3 : 0) + (norm(report.area) === b.area ? 1 : 0);
    if (!best || score > best.score) best = { bug: b, score };
  }
  return best?.bug || null;
}
// The text fits a bug, but the chosen answer does not.
export const didTip = (r, bugs) => !matchBug(r, bugs) && matchBug({ ...r, did: '' }, bugs) ? 'Look at your answer to "What did the shop do?" again, and compare it with the shop rule. If the shop follows the rule, it is not a bug.' : '';
export const ruleOf = r => r.rule && /^REQ-\d\d$/.test(r.rule) ? r.rule : (String(r.expected || '').match(/REQ-?\s?(\d{1,2})\b/i)?.[1] || '').replace(/^\d+$/, n => 'REQ-' + n.padStart(2, '0'));
export const ruleTip = (r, b) => { const x = ruleOf(r); return !x ? `Next time add the rule number. This one is ${b.rule}.` : x === b.rule ? '' : `The rule for this bug is ${b.rule}, not ${x}.`; };
export function reviewReport(r) {
  const tips = [], steps = String(r.steps || '').split(/\n|(?<=[.!?])\s+/).filter(s => s.trim().length > 3);
  const words = norm(r.title).split(' ').filter(Boolean).length;
  if (words < 4) tips.push('Make the title a full sentence: what is wrong, and where.');
  const request = /\b(GET|POST|PUT|PATCH|DELETE)\s+\/?\S*\//.test(String(r.steps || ''));   // one exact API request is enough to repeat the bug
  if (steps.length < 2 && !request) tips.push('Write the steps one by one, so a developer can repeat them (at least 2 steps).');
  if (norm(r.expected).length < 10) tips.push('Say what should happen. Use the rule number, for example REQ-07.');
  if (norm(r.actual).length < 10) tips.push('Say what really happened, with the exact value or message.');
  if (!DID.includes(didOf(r))) tips.push('Choose an answer for "What did the shop do?".'); else if (didOf(r) === 'fine') tips.push('You say that the shop follows the rules. Then this is not a bug. An idea or a wish goes to the product owner, not into a bug report.');
  return { tips, complete: !tips.length };
}
export function severityTip(r, bug) {
  const order = ['trivial', 'minor', 'major', 'critical'], d = order.indexOf(norm(r.severity)) - order.indexOf(bug.severity);
  return d === 0 ? '' : Math.abs(d) === 1 ? `Severity is close. The team lead chose "${bug.severity}".` : `Check the severity again. The team lead changed it to "${bug.severity}".`;
}
