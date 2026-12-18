import { createContext, useContext, useEffect, useState, useCallback } from 'react'; import { marked } from 'marked';
// "user" is the learner that this tab shows. The server refuses a request when another learner is logged in.
export const session = { user: null, last: null, other: false }, inFlight = new Map();
const who = () => session.user || session.last, headers = (body, path = '') => ({ ...(body ? { 'content-type': 'application/json' } : {}), ...(who() && !/^\/(login|register)/.test(path) ? { 'x-user': String(who()) } : {}) }), spot = p => `unsaved:${who()}:${p}`;
export const stash = (p, b) => { if (who()) try { localStorage.setItem(spot(p), JSON.stringify({ at: Date.now(), b: { ...b, at: Date.now() } })); } catch {} };
export async function api(method, path, body) {
  if (method === 'GET') await inFlight.get(path)?.catch(() => {});   // first finish saving, then read the same thing
  const p = send(method, path, body); if (method === 'POST') { inFlight.set(path, p); p.catch(() => {}).finally(() => { if (inFlight.get(path) === p) inFlight.delete(path); }); } return p;
}
async function send(method, path, body) {
  let r; try { r = await fetch('/api' + path, { method, headers: headers(body, path), body: body && JSON.stringify(body) }); } catch { throw new Error('The app is not running. In the folder of the app, run: docker compose up -d'); }
  const j = await r.json().catch(() => ({})); if (j?.otherUser) { session.other = true; dispatchEvent(new Event('other-user')); }
  if (r.status === 401 && !path.startsWith('/log')) dispatchEvent(new Event('logged-out')); if (r.status === 402 && j.error) dispatchEvent(new CustomEvent('plan-ended', { detail: j.error })); if (!r.ok) throw Object.assign(new Error(j?.error || 'Something went wrong'), { status: r.status });
  if (method === 'POST' && path.startsWith('/docs/')) localStorage.removeItem(spot(path)); return j;   // newer text is saved now
}
// Used when the page closes: the browser finishes this request in the background. It allows only 64 KB for this,
// so a larger text waits in this browser until the same learner comes back. The same is done when another learner is logged in.
export const keep = (p, b) => { try { const s = JSON.stringify(b); const big = new Blob([s]).size > 60_000; if (session.other || big || p.startsWith('/docs/')) stash(p, b); if (session.other || big) return; fetch('/api' + p, { method: 'POST', keepalive: true, headers: headers(b), body: s }).catch(() => {}); } catch {} };
export async function sendUnsaved(user) {
  session.user = user || null; if (!user) return; session.last = user; const mine = `unsaved:${user}:`;
  for (const k of Object.keys(localStorage).filter(k => k.startsWith('unsaved:'))) {
    try { const x = JSON.parse(localStorage[k]); if (k.startsWith(mine)) { await api('POST', k.slice(mine.length), x.b); localStorage.removeItem(k); } else if (Date.now() - x.at > 30 * 864e5) localStorage.removeItem(k); } catch (e) { if (e.status >= 400 && e.status < 500 && e.status !== 409 && e.status !== 401) localStorage.removeItem(k); }
  }
}
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const get = p => api('GET', p), post = (p, b = {}) => api('POST', p, b);
export const App = createContext(null), useApp = () => useContext(App);
export const go = to => { history.pushState(null, '', to); dispatchEvent(new PopStateEvent('popstate')); scrollTo(0, 0); };
export const Link = ({ to, ...p }) => <a href={to} onClick={e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); go(to); p.onClick?.(e); }} {...p} />;
export function useLoad(path, deps = []) { const [s, set] = useState({ data: null, error: '', loaded: false }); const load = useCallback(() => path && get(path).then(data => set({ data, error: '', loaded: true }), e => set(o => ({ ...o, error: e.message, loaded: true }))), [path]); useEffect(() => { set({ data: null, error: '', loaded: false }); load(); }, [load, ...deps]); return { ...s, load, set: data => set({ data, error: '', loaded: true }) }; }
// Course text is part of the app. AI text is not trusted, so HTML in it is shown as plain text.
export const safe = new marked.Renderer(); safe.html = ({ text }) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;'); safe.image = ({ text }) => text.replace(/</g, '&lt;'); const link = safe.link; safe.link = function (t) { return /^(https?:|\/)/i.test(t.href) ? link.call(this, t) : t.text.replace(/</g, '&lt;'); };
export const Md = ({ text }) => <div className="md" dangerouslySetInnerHTML={{ __html: marked.parse(text || '', { renderer: safe }).replaceAll('<pre>', '<pre tabindex="0">').replace(/<input (checked="" )?disabled="" type="checkbox">/g, (x, on) => on ? '☑' : '☐') }} />;
export const Tag = ({ t }) => <span className={t}>{{ must: 'Must know', should: 'Should know', good: 'Good to know' }[t]}</span>;
export const Tick = ({ on }) => <span className={'tick' + (on ? ' on' : '')} role="img" aria-label={on ? 'Done' : 'Not done'}>{on ? '✓' : ''}</span>;
export const Msg = ({ kind = 'no', children }) => children ? <div className={'msg ' + kind} role={kind === 'no' ? 'alert' : 'status'}>{children}</div> : null;
export const Bar = ({ v, label }) => <div className="bar" role="progressbar" aria-label={label} aria-valuenow={Math.round(v)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: Math.min(100, v) + '%' }} /></div>;
// The bookmark button of a lesson, a lab or an interview question.
export function Mark({ type, id, title }) { const { progress, refresh } = useApp(), { act, busy, error } = useAct(), on = !!progress.marks[`${type}:${id}`]; return <button type="button" className={'mark' + (on ? ' on' : '')} disabled={busy} aria-pressed={on} aria-label={`Bookmark: ${title}`} title={error || (on ? 'Remove the bookmark' : 'Save as a bookmark')} onClick={e => { e.preventDefault(); act(async () => { await post('/marks', { type, id, on: !on }); await refresh(); }); }}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-4-5 4z" /></svg>{on ? 'Saved' : 'Save'}</button>; }
export const Busy = ({ s }) => s.error ? <Msg>{s.error}</Msg> : <p className="soft">Loading…</p>;
export const hm = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
export function useAct() { const [busy, setB] = useState(false), [error, setE] = useState(''); const act = async f => { setB(true); setE(''); try { return await f(); } catch (e) { setE(e.message); } finally { setB(false); } }; return { busy, error, act, setError: setE }; }
export const Field = ({ label, area, value, onChange, children, ...p }) => <label className="f">{label}{children || (area ? <textarea value={value || ''} onChange={e => onChange(e.target.value)} {...p} /> : <input value={value || ''} onChange={e => onChange(e.target.value)} {...p} />)}</label>;
export function Questions({ list, answers, setAnswers, results, name = 'q' }) {
  const set = (i, v) => setAnswers(a => ({ ...a, [i]: v }));
  return list.map((q, i) => { const r = results?.[i], a = answers[i]; return <fieldset key={i}><legend>{i + 1}. {q.q}{q.many && <span className="soft"> (choose all that fit)</span>}</legend>
    {q.typed ? <input style={{ maxWidth: 280 }} aria-label={`Answer ${i + 1}`} value={a || ''} onChange={e => set(i, e.target.value)} /> : q.options.map((o, j) => <label key={j} className={'opt' + (r?.right ? (r.right.includes(j) ? ' right' : a?.includes(j) ? ' wrong' : '') : '')}><input type={q.many ? 'checkbox' : 'radio'} name={name + i} checked={!!a?.includes(j)} onChange={e => set(i, q.many ? (e.target.checked ? [...(a || []), j] : a.filter(x => x !== j)) : [j])} />{o}</label>)}
    {r && <Msg kind={r.ok ? 'ok' : 'no'}>{(r.ok ? 'Right. ' : 'Not right. ') + (r.ok || r.right ? r.why : 'Look at the lesson or open a hint.')}</Msg>}</fieldset>; });
}
export const packAnswers = (list, a) => list.map((_, i) => a[i] ?? null);
