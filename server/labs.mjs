// Starts labs, runs learner code in the lab container, and checks results.
import { didTip, gradeAsk, matchBug, reviewReport, ruleTip, severityTip } from './grade.mjs';
import { createHash } from 'node:crypto';
export function makeLabs({ content, store, cfg, hooks }) {
  const tenantOf = (u, suffix = '') => `u${u.id}-${createHash('sha256').update(cfg.secret + u.id).digest('hex').slice(0, 10)}${suffix ? '-' + suffix : ''}`;
  const httpJson = async (url, opt, what) => {
    let r; try { r = await fetch(url, opt); } catch { throw Object.assign(new Error(`${what} is not running. Run "./qa doctor" to see how to fix it.`), { status: 503 }); }
    const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || `${what} answered with an error`), { status: [400, 404].includes(r.status) ? r.status : 502 }); return j;
  };
  const shop = (tenant, body) => httpJson(`${cfg.shopUrl}/_admin/${tenant}`, { method: body ? 'POST' : 'GET', headers: { 'x-shop-token': cfg.shopToken }, body: body && JSON.stringify(body) }, 'ShopLab');
  const agent = async (u, path, body) => { const lab = await hooks.resolveLab(u); return httpJson(lab.url + path, { method: 'POST', headers: { 'x-lab-token': lab.token }, body: JSON.stringify({ ...body, id: lab.learnerId ?? u.id, name: u.username.toLowerCase().replace(/[^a-z0-9-]/g, '') }) }, 'The lab container'); };
  const shopLink = (u, suffix) => `${cfg.shopPublicUrl}/s/${tenantOf(u, suffix)}/`;
  // Each lab has its own copy of the shop, so two open labs never change each other's bugs.
  const labShop = id => 'l-' + id;
  const env = (u, suffix) => ({ SHOP_URL: `${cfg.shopInternalUrl}/s/${tenantOf(u, suffix)}` });
  const get = id => { const l = Object.hasOwn(content.labs, id) && content.labs[id]; if (!l) throw Object.assign(new Error('This lab does not exist'), { status: 404 }); return l; };
  const work = l => l.kind === 'terminal' || l.kind === 'code';
  const state = (u, l) => store.get(u.id, 'lab', l.id, { hints: 0, solution: false, passed: false, found: [], tries: 0 });
  const save = (u, l, s) => store.put(u.id, 'lab', l.id, { ...s, at: Date.now() });

  async function writeLab(u, l) {
    await agent(u, '/files/write', { lab: l.id, reset: true, files: l.files });
    if (l.setup) { const r = await agent(u, '/run', { lab: l.id, cmd: l.setup, timeout: 60_000, env: env(u, labShop(l.id)) }); if (r.code) throw new Error('The lab could not be prepared:\n' + r.out.slice(-600)); }
  }
  async function start(u, id, reset, resetShop) {
    const l = get(id), s = state(u, l);
    if (work(l)) {
      const tier = (await status(u)).tier; if (!tier) await hooks.resolveLab(u);   // may have a better message
      if (!tier) throw Object.assign(new Error('The lab container is not running. Run "./qa doctor".'), { status: 503 });
      if (l.opts.tier === 'full' && tier !== 'full') throw Object.assign(new Error('This lab needs the browser and Java tools. Write LAB_TIER=full in the file .env, then run: docker compose up -d --build'), { status: 409 });
      if (reset || !(await agent(u, '/files/read', { lab: l.id })).exists) await writeLab(u, l);
    }
    await shop(tenantOf(u, labShop(id)), { bugs: l.opts.bugs || [], reset: !!reset || !!resetShop || !s.started }); store.put(u.id, 'state', 'lastLab', id);
    if (reset) { s.found = []; } if (!s.started) s.started = Date.now(); return view(u, l, save(u, l, s));
  }
  async function view(u, l, s = state(u, l)) {
    let files = null; if (work(l) && s.started) { try { files = (await agent(u, '/files/read', { lab: l.id })).files; } catch {} }
    return { id: l.id, module: l.module, title: l.title, kind: l.kind, tag: l.tag, minutes: l.minutes, brief: l.brief, run: l.opts.run, entry: l.opts.entry || Object.keys(l.files)[0], needsFull: l.opts.tier === 'full',
      ask: l.ask.map(q => ({ q: q.q, options: q.options, many: q.right.length > 1, typed: !!q.accept })), bugsToFind: l.opts.find || (l.opts.bugs || []).length, phone: l.kind === 'phone', hintCount: l.hints.length, hints: l.hints.slice(0, s.hints), solution: s.solution ? solutionOf(l) : null, files, shopUrl: shopLink(u, labShop(l.id)),
      state: { ...s, found: (s.found || []).map(id => content.bugs.find(b => b.id === id)?.title) } };
  }
  const solutionOf = l => ({ text: l.solution, files: l.solved, solve: l.solve, answers: l.ask.map(q => ({ q: q.q, a: q.accept ? q.accept[0] : q.right.map(i => q.options[i]).join('; '), why: q.why })), bugs: (l.opts.bugs || []).map(id => { const b = content.bugs.find(x => x.id === id); return { title: b.title, steps: b.steps, expected: b.expected, actual: b.actual, severity: b.severity }; }) });

  // One check at a time for each learner: all checks use the same test copy of the shop.
  const checking = new Map();
  function check(u, id, body) { const p = (checking.get(u.id) || Promise.resolve()).catch(() => {}).then(() => doCheck(u, id, body)); checking.set(u.id, p); p.catch(() => {}).finally(() => { if (checking.get(u.id) === p) checking.delete(u.id); }); return p; }
  async function doCheck(u, id, body = {}) {
    const l = get(id), s = state(u, l); s.tries++;
    let out;
    if (l.kind === 'exercise') out = gradeAsk(l.ask, body.answers);
    else if (work(l)) {
      if (!s.started) throw Object.assign(new Error('Start the lab first'), { status: 409 });
      out = await checkWork(u, l);
      if (out.passed && l.ask.length) { const g = gradeAsk(l.ask, body.answers); out.ask = g; out.passed = g.passed; if (!g.passed) out.message = 'Your work is right. Now answer all the questions correctly.'; }
    }
    else throw Object.assign(new Error('Send a bug report in this lab'), { status: 400 });
    if (out.passed) { s.passed = true; s.passedAt ||= Date.now(); } save(u, l, s); return out;
  }
  async function checkWork(u, l) {
    const { files } = await agent(u, '/files/read', { lab: l.id }), all = Object.entries(files).filter(([f]) => !l.opts.look || new RegExp(l.opts.look).test(f)).map(([, t]) => t || '').join('\n');
    const bare = all.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*(#|\/\/).*$/gm, '');
    for (const [re, msg] of l.opts.must || []) if (!new RegExp(re, 'm').test(bare)) return { passed: false, message: msg };
    for (const [re, msg] of l.opts.mustNot || []) if (new RegExp(re, 'm').test(bare)) return { passed: false, message: msg };
    if (l.check) { await shop(tenantOf(u, 'check'), { bugs: [], reset: true }); const r = await agent(u, '/run', { freePhone: l.module === 'mobile', lab: l.id, cmd: l.check, timeout: l.opts.timeout || 120_000, env: env(u, 'check') }); if (r.code) return { passed: false, message: (r.out.trim() || 'Not finished yet').slice(-3000) }; }
    if (l.opts.run && !l.opts.noRunCheck) {
      const t = tenantOf(u, 'check'), go = async bugs => { await shop(t, { bugs, reset: true }); return agent(u, '/run', { lab: l.id, cmd: l.opts.run, timeout: l.opts.timeout || 120_000, env: env(u, 'check') }); };
      const good = await go([]); const after = !good.code && l.opts.after ? await agent(u, '/run', { lab: l.id, cmd: l.opts.after, timeout: 30_000, env: env(u, 'check') }) : null;
      if (after?.code) return { passed: false, message: after.out.trim().slice(-1500) || 'Something is missing. Read the task again.' }; if (good.code) return { passed: false, message: good.timedOut ? 'Your test took too long and was stopped.' : 'Your test fails on a healthy shop. Fix this first.', output: good.out.slice(-5000) };
      for (const bug of l.opts.mutants || []) {
        const bad = await go([bug]), b = content.bugs.find(x => x.id === bug);
        if (!bad.code) return { passed: false, message: `Your test passes on a healthy shop, but it misses this bug: "${b.title}". A useful test must fail here.`, output: bad.out.slice(-2500) };
      }
    }
    const any = l.opts.anyMutants;
    if (any) {
      await shop(tenantOf(u, 'check'), { bugs: [], reset: true }); const ok = await agent(u, '/run', { lab: l.id, cmd: any.run, timeout: 60_000, env: env(u, 'check') });
      if (ok.code) return { passed: false, message: 'Your tests fail on a healthy shop. Fix this first.', output: ok.out.slice(-4000) };
      const missed = [];
      for (const bug of any.of) { await shop(tenantOf(u, 'check'), { bugs: [bug], reset: true }); const r = await agent(u, '/run', { lab: l.id, cmd: any.run, timeout: 60_000, env: env(u, 'check') }); if (!r.code) missed.push(content.bugs.find(x => x.id === bug).title); }
      if (any.of.length - missed.length < any.need) return { passed: false, message: `Your tests catch ${any.of.length - missed.length} of ${any.of.length} planted bugs. You need ${any.need}. Not caught yet: ${missed.join('; ')}.` };
    }
    return { passed: true, message: (l.opts.mutants || []).length ? 'Passed. Your test is green on the healthy shop and catches the planted bug.' : 'Passed. Well done.' };
  }
  function report(u, id, r) {
    const l = get(id); if (!['hunt', 'phone'].includes(l.kind)) throw Object.assign(new Error('This lab has no bug reports. Press Check.'), { status: 400 });
    const s = state(u, l), planted = content.bugs.filter(b => (l.opts.bugs || []).includes(b.id)), need = l.opts.find || planted.length; s.tries++;
    const review = reviewReport(r), bug = matchBug(r, planted); let out;
    if (!review.complete) out = { ok: false, message: 'The team lead sent your report back. It needs more detail.', tips: review.tips };
    else if (!bug) out = { ok: false, message: 'The developer could not match this to a real problem. Check it against the shop rules.', tips: didTip(r, planted) ? [didTip(r, planted)] : ['Title: say what is wrong, not only where.', 'Steps: name the exact value that you used, for example the product, the number or the email.', 'Actual result: say what the shop did, for example "the account was created" or "49 was added".'] };
    else if (s.found.includes(bug.id)) out = { ok: false, message: 'Duplicate. You already reported this bug.', tips: [] };
    else { s.found.push(bug.id); out = { ok: true, message: `Accepted: ${bug.title}`, tips: [severityTip(r, bug), ruleTip(r, bug)].filter(Boolean) }; }
    if (s.found.length >= need) { s.passed = true; s.passedAt ||= Date.now(); } save(u, l, s); return { ...out, found: s.found.length, need, passed: s.passed };
  }
  function help(u, id, what) { const l = get(id), s = state(u, l); if (what === 'hint') s.hints = Math.min(l.hints.length, s.hints + 1); else if (s.hints >= l.hints.length) s.solution = true; else throw Object.assign(new Error('Open all the hints first. Then you can see the full solution.'), { status: 409 }); save(u, l, s); return { hints: l.hints.slice(0, s.hints), solution: s.solution ? solutionOf(l) : null }; }
  async function run(u, id, cmd) { const l = get(id); if (!work(l)) throw Object.assign(new Error('Nothing to run here'), { status: 400 }); return agent(u, '/run', { freePhone: l.module === 'mobile', lab: l.id, cmd: cmd || l.opts.run, timeout: 180_000, env: env(u, labShop(id)) }); }
  async function status(u) { try { const lab = await hooks.resolveLab(u); const r = await fetch(lab.url + '/health', { signal: AbortSignal.timeout(2500) }); return { tier: (await r.json()).tier }; } catch { return { tier: null }; } }
  return { labShop, start, view: (u, id) => view(u, get(id)), check, report, help, run, status, agent, shop, shopLink, tenantOf, env, get, solutionOf };
}
