// The DevOps room: builds, environments, releases, monitoring, rollback and hotfix drills.
const err = (m, s = 409) => Object.assign(new Error(m), { status: s }), ENVS = ['dev', 'qa', 'staging', 'production'];
const DRILLS = [
  { id: 'money', bug: 'checkout-total', alert: 'Customers say they pay ₹49 more than the cart shows. Complaints started right after the last release.' },
  { id: 'errors', bug: 'order-500', alert: 'The error rate of POST /api/orders jumped from 0% to 9% after the last release.' },
  { id: 'slow', bug: 'slow-products', alert: 'The product list now needs 2.5 seconds. Visitors are leaving.' },
];
export function makeOps({ store, labs, content }) {
  const get = u => store.get(u.id, 'state', 'ops') || { builds: [{ v: '1.4.0', bugs: [], at: Date.now(), ok: true, note: 'Stable release' }], env: { dev: '1.4.0', qa: '1.4.0', staging: '1.4.0', production: '1.4.0' }, log: [], drill: null, solved: [] };
  const save = (u, o) => store.put(u.id, 'state', 'ops', o), build = (o, v) => o.builds.find(b => b.v === v), note = (o, t) => { o.log = [{ t, at: Date.now() }, ...o.log].slice(0, 40); };
  const deploy = async (u, o, env, v) => { o.env[env] = v; if (env !== 'qa') await labs.shop(labs.tenantOf(u, env), { bugs: build(o, v).bugs, reset: false }); note(o, `${env} now runs ${v}`); };
  const bump = (v, patch) => { const [a, b, c] = v.split('.').map(Number); return patch ? `${a}.${b}.${c + 1}` : `${a}.${b + 1}.0`; };
  const newest = o => o.builds.map(b => b.v).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).at(-1);
  const stages = [['Build', 'npm ci && npm run build'], ['Unit tests', '212 passed'], ['Package', 'docker build -t shoplab'], ['Deploy to dev', 'ok'], ['Smoke test', '6 passed']];
  return {
    async view(u) { const o = get(u), bugs = build(o, o.env.production).bugs; if (bugs.length) { const t = labs.tenantOf(u, 'production'), have = (await labs.shop(t).catch(() => ({ bugs }))).bugs; if (bugs.some(b => !have.includes(b))) await labs.shop(t, { bugs }); } return { ...o, envs: ENVS, stages, urls: Object.fromEntries(ENVS.map(e => [e, labs.shopLink(u, e)])), monitor: { errorRate: bugs.includes('order-500') ? 9.2 : 0.1, productMs: bugs.includes('slow-products') ? 2510 : 80, complaints: bugs.includes('checkout-total') ? 37 : 0 }, drills: DRILLS.map(d => ({ id: d.id, alert: d.alert })) }; },
    async act(u, b) {
      const o = get(u);
      if (b.action === 'build') { const v = bump(newest(o)); o.builds.push({ v, bugs: store.get(u.id, 'state', 'qaBugs', []), at: Date.now(), ok: true, note: 'Built from main' }); await deploy(u, o, 'dev', v); }
      else if (b.action === 'promote') { const i = ENVS.indexOf(b.from), to = ENVS[i + 1]; if (i < 0 || !to) throw err('Unknown environment', 400); if (o.env[to] === o.env[b.from]) throw err(`${to} already runs this build.`); if (to === 'production' && !b.approved) throw err('Production needs an approval. Tick the box after you checked the release list.'); await deploy(u, o, to, o.env[b.from]); }
      else if (b.action === 'drill') {
        const d = DRILLS.find(x => x.id === b.id); if (!d) throw err('Unknown drill', 400); if (o.drill) throw err('Finish the current drill first.'); const good = o.env.production, v = bump(newest(o));
        o.builds.push({ v, bugs: [d.bug], at: Date.now(), ok: true, note: 'Friday evening release' }); o.drill = { id: d.id, alert: d.alert, bad: v, good, bug: d.bug, started: Date.now(), steps: [] }; await deploy(u, o, 'production', v);
      } else if (b.action === 'rollback') { if (!o.drill || o.env.production !== o.drill.bad) throw err('There is nothing to roll back.'); o.drill.steps.push('rollback'); await deploy(u, o, 'production', o.drill.good); o.drill.minutes = Math.max(1, Math.round((Date.now() - o.drill.started) / 60_000)); note(o, 'Customers are safe. Now fix the cause with a hotfix.'); }
      else if (b.action === 'hotfix') {
        if (!o.drill) throw err('There is no incident to fix.'); const cause = content.bugs.find(x => x.id === o.drill.bug); if (b.cause !== cause.id) { o.drill.wrong = (o.drill.wrong || 0) + 1; save(u, o); throw err('That is not the cause. Open the production shop and compare it with the shop rules. Wrong guesses are counted: ' + o.drill.wrong, 400); }
        if (String(b.test || '').trim().length < 15) throw err('Write one regression test idea first, so this never comes back.', 400); const v = bump(o.drill.bad, true); o.builds.push({ v, bugs: [], at: Date.now(), ok: true, note: `Hotfix: ${cause.title}` }); await deploy(u, o, 'staging', v); await deploy(u, o, 'production', v);
        const firstRollback = o.drill.steps.includes('rollback'), guesses = o.drill.wrong || 0; o.solved = [...new Set([...o.solved, o.drill.id])]; o.lesson = firstRollback ? 'Very good. You made customers safe first (rollback), then fixed the cause (hotfix).' : 'Solved. Next time roll back first: customers had the problem while you were working on the fix.'; if (guesses) o.lesson += ` You released or tried ${guesses} wrong fix${guesses > 1 ? 'es' : ''}. Repeat the problem first, then decide.`; o.drill = null; note(o, 'Incident closed');
      } else throw err('Unknown action', 400);
      save(u, o); return this.view(u);
    },
  };
}
