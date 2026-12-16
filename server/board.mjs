// The simulated team. Tickets move through a fixed workflow. Teammates act by themselves after a short time.
import { didTip, matchBug, reviewReport, ruleTip, severityTip } from './grade.mjs';
export const TEAM = { po: 'Anita (Product owner)', manager: 'Sanjay (QA manager)', lead: 'Priya (Team lead)', dev: 'Arjun (Developer)', tester: 'You (Tester)', devops: 'Kavya (DevOps)' };
// from: [[to, role, button text], ...]
export const FLOW = {
  story: { Backlog: [['Refined', 'po', 'Accept as refined']], Refined: [['Sprint', 'lead', 'Add to sprint']], Sprint: [['In development', 'dev', 'Start work']], 'In development': [['Code review', 'dev', 'Open pull request']], 'Code review': [['QA', 'lead', 'Approve and merge'], ['In development', 'lead', 'Ask for changes']],
    QA: [['UAT', 'tester', 'Testing passed'], ['In development', 'tester', 'Testing failed']], UAT: [['Release', 'po', 'Accept'], ['In development', 'po', 'Reject']], Release: [['Done', 'devops', 'Deploy to production']], Done: [] },
  bug: { New: [['Triaged', 'lead', 'Accept'], ['Rejected', 'lead', 'Reject'], ['Duplicate', 'lead', 'Mark as duplicate'], ['Deferred', 'manager', 'Do later']], Triaged: [['Assigned', 'lead', 'Assign to developer']], Assigned: [['Fixed', 'dev', 'Mark as fixed'], ['Rejected', 'dev', 'Not a bug']], Fixed: [['Retest', 'devops', 'Deploy to QA']],
    Retest: [['Closed', 'tester', 'Retest passed: close'], ['Reopened', 'tester', 'Still broken: reopen']], Reopened: [['Assigned', 'lead', 'Assign again'], ['Rejected', 'lead', 'Reject again'], ['Duplicate', 'lead', 'Mark as duplicate']], Deferred: [['Triaged', 'manager', 'Do it now']], Rejected: [['Reopened', 'tester', 'I have more proof: reopen']], Duplicate: [], Closed: [['Reopened', 'tester', 'Reopen']] },
  task: { 'To do': [['In progress', 'tester', 'Start']], 'In progress': [], Done: [] },
};
const AUTO_MS = +(process.env.TEAM_SPEED_MS || 12_000);
const err = (m, status = 400) => Object.assign(new Error(m), { status });
export function makeBoard({ content, store, labs }) {
  const all = u => store.list(u.id, 'ticket'), put = (u, t) => store.put(u.id, 'ticket', t.key, t), sprintOf = u => store.get(u.id, 'state', 'sprint');
  const nextKey = u => { const n = store.get(u.id, 'state', 'ticketNo', 100) + 1; store.put(u.id, 'state', 'ticketNo', n); return 'SHOP-' + n; };
  const say = (t, who, text) => { t.comments.push({ who, text, at: Date.now() }); };
  const move = (t, to, who) => { t.history.push({ from: t.status, to, who, at: Date.now() }); t.status = to; t.due = Date.now() + AUTO_MS; };
  const make = (u, f) => { const t = { key: nextKey(u), comments: [], history: [], created: Date.now(), due: Date.now() + AUTO_MS, ...f }; return put(u, t); };
  const env = u => store.get(u.id, 'state', 'qaBugs', []);
  const setEnv = async (u, bugs, reset) => { const list = [...new Set(bugs)]; store.put(u.id, 'state', 'qaBugs', list); await labs.shop(labs.tenantOf(u, 'qa'), { bugs: list, reset }); };
  const score = (u, n, why) => { const s = store.get(u.id, 'state', 'trust', { points: 0, log: [] }); s.points += n; s.log = [{ n, why, at: Date.now() }, ...s.log].slice(0, 30); store.put(u.id, 'state', 'trust', s); };

  async function startSprint(u, moduleId, goal) {
    const m = content.modules.find(x => x.id === moduleId); if (!m) throw err('Choose a module'); const old = sprintOf(u);
    if (old && !old.closed) throw err('Finish the current sprint first (review and retrospective).', 409);
    const n = (old?.number || 0) + 1, stories = content.stories.filter((_, i) => Math.floor(i / 3) === (n - 1) % Math.ceil(content.stories.length / 3));
    for (const t of Object.values(all(u))) if (!['Done', 'Closed', 'Rejected', 'Duplicate'].includes(t.status) && t.sprint) { t.carried = true; t.sprint = n; put(u, t); }
    for (const s of stories) make(u, { type: 'story', sprint: n, title: s.title, text: s.text, criteria: s.criteria, points: s.points, priority: s.priority, status: 'Backlog', assignee: 'po', story: s.id, branch: `feature/${s.id}`, comments: [{ who: 'po', text: s.ask, at: Date.now() }] });
    const passed = id => !!store.get(u.id, 'lab', id)?.passed;
    for (const id of [...m.labs].sort((a, b) => passed(a) - passed(b)).slice(0, 8)) { const l = content.labs[id], done = store.get(u.id, 'lab', id)?.passed; make(u, { type: 'task', sprint: n, title: `Lab: ${l.title}`, text: 'Open the lab, finish it and press Check. This ticket moves to Done by itself.', lab: id, points: l.minutes > 35 ? 3 : 2, priority: l.tag === 'must' ? 'High' : 'Medium', status: done ? 'Done' : 'To do', assignee: 'tester', comments: [{ who: 'lead', text: `I am assigning this to you. It should take about ${l.minutes} minutes. Ask me if something is not clear.`, at: Date.now() }] }); }
    const total = Object.values(all(u)).filter(t => t.sprint === n).reduce((s, t) => s + (t.points || 0), 0);
    // Bugs of tickets that are still open stay in the QA shop.
    const open = Object.values(all(u)).filter(t => t.sprint === n && !t.lab && !['Done', 'Closed', 'Rejected', 'Duplicate'].includes(t.status)), keep = new Set(open.flatMap(t => t.type === 'story' ? (t.planted ? storyBugs(t) : []) : t.match ? [t.match] : []));
    await setEnv(u, env(u).filter(b => keep.has(b)), true); return store.put(u.id, 'state', 'sprint', { number: n, module: moduleId, goal: String(goal || `Learn ${m.title} and test ${stories.length} stories`).slice(0, 200), day: 1, length: 10, total, burn: [total], standups: [], started: Date.now() });
  }
  const left = (u, n) => Object.values(all(u)).filter(t => t.sprint === n && !['Done', 'Closed'].includes(t.status)).reduce((s, t) => s + (t.points || 0), 0);
  function standup(u, b) {
    const s = sprintOf(u); if (!s || s.closed) throw err('Start a sprint first', 409); if (![b.yesterday, b.today].every(x => String(x || '').trim().length > 4)) throw err('Say what you did and what you will do next.');
    const tips = []; if (String(b.yesterday).split(' ').length > 45) tips.push('Keep it short. A stand-up update takes less than one minute.'); if (!/shop-\d+/i.test(b.yesterday + b.today)) tips.push('Name the ticket, for example SHOP-104. Then everyone can find it.'); if (/nothing|same as/i.test(b.yesterday)) tips.push('Say what you learned or tried, even on a slow day.');
    s.standups.push({ day: s.day, yesterday: String(b.yesterday).slice(0, 600), today: String(b.today).slice(0, 600), blockers: String(b.blockers || 'None').slice(0, 600) }); if (s.day < s.length) s.day++; s.burn[Math.min(s.burn.length, s.length)] = left(u, s.number); store.put(u.id, 'state', 'sprint', s);
    return { sprint: s, tips, reply: b.blockers && !/^(no|none)\b/i.test(String(b.blockers).trim()) ? 'Priya (Team lead): Thanks. I will help with your blocker after the meeting.' : 'Priya (Team lead): Thanks, clear update.' };
  }
  function closeSprint(u, b) {
    const s = sprintOf(u); if (!s || s.closed) throw err('There is no open sprint', 409); if (![b.demo, b.well, b.improve].every(x => String(x || '').trim().length > 4)) throw err('Fill in the review and both retrospective answers.');
    const ts = Object.values(all(u)).filter(t => t.sprint === s.number); s.closed = Date.now(); s.review = { demo: String(b.demo).slice(0, 1000), well: String(b.well).slice(0, 1000), improve: String(b.improve).slice(0, 1000) }; s.done = ts.filter(t => ['Done', 'Closed'].includes(t.status)).reduce((a, t) => a + (t.points || 0), 0);
    store.put(u.id, 'sprintHistory', s.number, s); return store.put(u.id, 'state', 'sprint', s);
  }
  // Teammates: one step for each ticket that has waited long enough.
  const busy = new Map();
  async function tick(u) {
    if (busy.has(u.id)) return busy.get(u.id); const p = doTick(u).finally(() => busy.delete(u.id)); busy.set(u.id, p); return p;
  }
  async function doTick(u) {
    const manual = store.get(u.id, 'state', 'manualTeam', false); if (manual) return;
    for (const t of Object.values(all(u))) {
      if (t.due > Date.now()) continue; const moves = FLOW[t.type][t.status]; if (!moves?.length || moves[0][1] === 'tester' || ['Deferred', 'Rejected', 'Closed'].includes(t.status)) continue;
      if (t.type === 'story' && t.status === 'Backlog' && !t.comments.some(c => c.who === 'tester')) continue;   // the PO waits for the tester's question
      const fresh = all(u)[t.key]; if (fresh.status === t.status) await act(u, fresh, t.type === 'bug' && t.status === 'Assigned' && !fresh.match ? 'Rejected' : t.status === 'UAT' ? uatChoice(u, fresh) : t.status === 'New' ? triage(u, fresh) : t.status === 'Reopened' && !fresh.match ? (x => x === 'Triaged' ? 'Assigned' : x)(triage(u, fresh)) : moves[0][0], moves[0][1], true);
    }
  }
  const storyBugs = t => content.stories.find(s => s.id === t.story)?.bugs || [];
  const uatChoice = (u, t) => storyBugs(t).some(b => env(u).includes(b)) ? 'In development' : 'Release';
  function triage(u, t) {
    if (!reviewReport(t.report).complete) return 'Rejected'; const bug = matchBug(t.report, content.bugs.filter(b => env(u).includes(b.id))); if (!bug) return 'Rejected';
    t.match = bug.id; return Object.values(all(u)).some(o => o.key !== t.key && o.match === bug.id && !['Closed', 'Rejected', 'Duplicate'].includes(o.status)) ? 'Duplicate' : 'Triaged';
  }
  async function act(u, t, to, role, auto) {
    const ok = FLOW[t.type][t.status].find(m => m[0] === to && m[1] === role) || (auto && FLOW[t.type][t.status].find(m => m[0] === to)); if (!ok) throw err(`A ${role} can't move this ticket from ${t.status} to ${to}.`, 409);
    const bugs = env(u), bug = t.match && content.bugs.find(b => b.id === t.match), from = t.status;
    if (t.type === 'story') {
      if (to === 'Refined') say(t, 'po', 'Good question. The acceptance criteria and the shop rules (REQ numbers) decide. I marked the story as refined: it is clear, small enough and testable (Definition of Ready).');
      if (to === 'Sprint') say(t, 'lead', `In the sprint. We estimated it at ${t.points} points.`);
      if (to === 'Code review') { t.pr = t.pr || 20 + (+t.key.slice(5) % 70); t.pipeline = { stages: ['build', 'unit tests', 'lint', 'package'], ok: true }; say(t, 'dev', `I opened pull request #${t.pr} from ${t.branch}. The pipeline is green.`); }
      if (to === 'QA') { t.env = 'QA'; if (!t.planted) { t.planted = true; await setEnv(u, [...bugs, ...storyBugs(t)]); } say(t, 'devops', 'The new build is on the QA environment. Over to you, tester.'); }
      if (to === 'UAT') { const open = Object.values(all(u)).filter(o => o.type === 'bug' && storyBugs(t).includes(o.match) && !['Closed', 'Deferred', 'Rejected', 'Duplicate'].includes(o.status)); if (open.length) throw err(`This story still has an open bug: ${open[0].key}. Finish the retest first.`, 409); t.env = 'Staging'; say(t, 'tester', 'I tested all acceptance criteria. Ready for UAT.'); }
      if (from === 'QA' && to === 'In development') say(t, 'dev', 'Thanks. Please link the bug ticket, so I know what to fix.');
      if (from === 'UAT' && to === 'In development') { const b = content.bugs.find(x => storyBugs(t).includes(x.id) && bugs.includes(x.id)); say(t, 'po', b ? `I found a problem in UAT that testing missed: "${b.title}". Please report it and test again.` : 'This is not what I need yet. Please check the criteria again.'); if (b) score(u, -5, `${t.key}: a bug escaped to UAT`); t.env = 'QA'; }
      if (from === 'UAT' && to === 'Release') say(t, 'po', 'Accepted. This is what the customer needs.');
      if (to === 'Done') { t.env = 'Production'; say(t, 'devops', 'Deployed to production. Monitoring looks healthy.'); score(u, 10, `${t.key} reached production without a known bug`); }
    } else if (t.type === 'bug') {
      if (to === 'Triaged') { if (!t.match) { const why = triage(u, t); if (why !== 'Triaged') t.match = t.match || null; } const b = content.bugs.find(x => x.id === t.match); if (b) { t.severity = b.severity; say(t, 'lead', `I can repeat this. Severity: ${b.severity}. ${severityTip(t.report, b)} ${ruleTip(t.report, b)}`.trim()); if (!t.scored) { t.scored = true; score(u, 5, `${t.key}: valid bug report`); } } else say(t, 'lead', 'Accepted for now.'); }
      if (to === 'Assigned') { if (!t.scored && from === 'Reopened') { if (!t.match) triage(u, t); const b = content.bugs.find(x => x.id === t.match); if (b) { t.severity = b.severity; say(t, 'lead', `Now I can repeat it. Thank you for the better report. Severity: ${b.severity}.`); if (!t.scored) { t.scored = true; score(u, 5, `${t.key}: valid bug report`); } } } t.assignee = 'dev'; t.branch = `bugfix/${t.key.toLowerCase()}`; say(t, 'lead', 'Arjun, please take this one.'); }
      if (to === 'Duplicate') say(t, 'lead', 'We already have an open ticket for this bug. Search the board before you report.');
      if (to === 'Deferred') say(t, 'manager', 'A real bug, but the release is more important now. We will do it later.');
      if (to === 'Rejected') { const r = reviewReport(t.report); say(t, role === 'dev' ? 'dev' : 'lead', r.complete ? "I can't repeat this on the QA environment, or it follows the shop rules. If you are sure, reopen it with exact steps and the rule number. " + didTip(t.report, content.bugs.filter(b => bugs.includes(b.id))) : 'I need more detail. ' + r.tips.join(' ')); }
      if (to === 'Fixed' && !bug) throw err('The developer found nothing to fix in this report. Reject it, or ask the tester for better steps.', 409);
      if (to === 'Fixed') { t.pr = 100 + (+t.key.slice(5) % 800); t.fixes = (t.fixes || 0) + 1; t.reallyFixed = !bug?.badFix || t.fixes > 1; say(t, 'dev', t.fixes > 1 ? `Sorry, I missed a case. Fixed again in pull request #${t.pr}.` : `Fixed in pull request #${t.pr}. It works on my machine.`); }
      if (to === 'Retest') { t.assignee = 'tester'; if (bug && t.reallyFixed) await setEnv(u, bugs.filter(b => b !== bug.id)); say(t, 'devops', 'The fix is on QA. Please retest with the same steps.'); }
      if (to === 'Closed') { if (bug && env(u).includes(bug.id)) { score(u, -5, `${t.key}: closed, but the bug is still there`); t.status = 'Retest'; say(t, 'lead', 'I checked again and I still see the bug. Please repeat the exact steps before you close a ticket.'); return put(u, t); } say(t, 'tester', 'Retested with the same steps. It works now.'); if (!t.closedOnce) { t.closedOnce = true; score(u, 5, `${t.key}: retested and closed`); } }
      if (to === 'Reopened') { t.assignee = 'lead'; if (from === 'Retest' && bug && env(u).includes(bug.id)) score(u, 5, `${t.key}: good catch, the fix did not work`); say(t, 'tester', from === 'Rejected' ? 'I have more proof.' : 'Retest failed. I still see the bug.'); if (from === 'Rejected') delete t.match; }
    }
    move(t, to, auto ? role : role); t.assignee = FLOW[t.type][to]?.[0]?.[1] || t.assignee; return put(u, t);
  }
  const one = (u, key) => { const l = all(u); if (!Object.hasOwn(l, key)) throw err('Ticket not found', 404); return l[key]; };
  const cleanReport = r => { if (!String(r.title || '').trim()) throw err('Write a title'); return Object.fromEntries(['title', 'area', 'steps', 'expected', 'actual', 'severity', 'priority', 'story', 'rule', 'did'].map(k => [k, String(r[k] || '').slice(0, 3000)])); };
  // The QA shop must have the bugs that the board expects, also after ShopLab lost its data.
  const sync = async u => { const want = env(u); if (!want.length) return; const t = labs.tenantOf(u, 'qa'), have = (await labs.shop(t)).bugs; if (want.some(b => !have.includes(b))) await labs.shop(t, { bugs: want }); };
  return {
    TEAM, FLOW,
    async view(u) { await sync(u).catch(() => {}); await tick(u); return { team: TEAM, flow: FLOW, tickets: Object.values(all(u)).sort((a, b) => +a.key.slice(5) - +b.key.slice(5)), sprint: sprintOf(u), history: Object.values(store.list(u.id, 'sprintHistory')), trust: store.get(u.id, 'state', 'trust', { points: 0, log: [] }), manual: store.get(u.id, 'state', 'manualTeam', false), qaUrl: labs.shopLink(u, 'qa') }; },
    startSprint, standup, closeSprint,
    setManual: (u, v) => store.put(u.id, 'state', 'manualTeam', !!v),
    async move(u, key, to, role) { const t = one(u, key); if (role !== 'tester' && !store.get(u.id, 'state', 'manualTeam', false)) throw err('Turn on "Play every role" to act as a teammate.', 409); if (t.type === 'task' && to !== 'In progress') throw err('Finish the lab to close this task.', 409); return act(u, t, to, role, false); },
    comment(u, key, text, role = 'tester') { const t = one(u, key); if (!String(text || '').trim()) throw err('Write something first'); say(t, TEAM[role] ? role : 'tester', String(text).slice(0, 2000)); if (t.status === 'Backlog') t.due = Date.now() + AUTO_MS / 2; return put(u, t); },
    // After a rejection the tester writes a better report and sends it again.
    async resend(u, key, r) { const t = one(u, key); if (t.type !== 'bug' || t.status !== 'Rejected') throw err('Only a rejected bug can be sent again.', 409); t.report = cleanReport(r); t.title = t.report.title.slice(0, 160); t.severity = t.report.severity || t.severity; return act(u, t, 'Reopened', 'tester', false); },
    reportBug(u, r) { const rep = cleanReport(r); return make(u, { type: 'bug', sprint: sprintOf(u)?.number, title: rep.title.slice(0, 160), report: rep, severity: rep.severity || 'major', priority: rep.priority || 'Medium', points: 1, status: 'New', assignee: 'lead', env: 'QA' }); },
    labDone(u, labId) { for (const t of Object.values(all(u))) if (t.lab === labId && t.status !== 'Done') { say(t, 'lead', 'Nice work. I checked the result and closed this task.'); move(t, 'Done', 'lead'); put(u, t); } },
  };
}
