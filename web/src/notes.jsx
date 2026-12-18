// Notes: revision notes in points, page by page, like a good notebook. Only reading, no tests and no games.
import { useEffect } from 'react'; import { Busy, Link, Md, useApp, useLoad } from './lib.jsx'; import { tint } from './learn.jsx'; import { Fig, Pic, YaadLine, lead } from './visual.jsx';
export function Notes({ id }) {
  const { content } = useApp(), s = useLoad('/book'); if (!s.data) return <Busy s={s} />; if (id) return <Chapter key={id} id={id} />;
  return <><header className="band k3"><div><h1>Notes</h1><p className="lead">All topics in short points, with diagrams. Nothing to tick and no tests: only read and revise.</p></div><Pic e="📒" size={112} /></header>
    <ol className="book">{content.modules.map((m, i) => { const c = s.data.find(x => x.id === m.id); return c && <li key={m.id} className={tint(content, m.id)}><Link to={'/notes/' + m.id}><span className="bnum">{i + 1}</span><Pic e={m.icon} size={54} /><span><b>{m.title}</b><small className="num">{c.pages.length} pages: {c.pages.map(p => lead(p)[1]).slice(0, 3).join(', ')}{c.pages.length > 3 ? ' …' : ''}</small></span></Link></li>; })}</ol></>;
}
function Chapter({ id }) {
  const { content } = useApp(), s = useLoad('/book/' + id), all = content.modules, m = all.find(x => x.id === id), i = all.indexOf(m), [prev, next] = [all[i - 1], all[i + 1]];
  useEffect(() => { const h = location.hash.slice(1); if (s.data && h) document.getElementById(h)?.scrollIntoView(); }, [s.data]); if (!m) return <><h1>This chapter does not exist</h1><Link to="/notes">All notes</Link></>; if (!s.data) return <Busy s={s} />;
  return <div className="notebook"><p className="soft noprint"><Link to="/notes">All notes</Link></p><div className="row sp"><h1 className="nbanner"><span aria-hidden="true">#</span>{m.title}</h1><button className="sec noprint" onClick={() => print()}>Print</button></div>
    <nav className="ntoc2 noprint" aria-label="Pages of this topic">{s.data.pages.map((p, n) => { const [e, t] = lead(p.title); return <a key={n} href={'#p' + n}>{e && <Pic e={e} size={22} />}{t}</a>; })}</nav>
    {s.data.pages.map((p, n) => { const [e, t] = lead(p.title); return <section key={n} id={'p' + n} className="npage"><h2>{e && <Pic e={e} size={40} />}{t}</h2>{p.blocks.map((b, k) => b.md ? <Md key={k} text={b.md} /> : b.fig ? <Fig key={k} fig={b.fig} /> : b.key ? <p key={k} className="nkey">{b.key}</p> : <YaadLine key={k} text={b.yaad} />)}</section>; })}
    <nav className="row sp noprint nnext" aria-label="Other topics">{prev ? <Link className="btn sec" to={'/notes/' + prev.id}>Before: {prev.title}</Link> : <span />}{next && <Link className="btn" to={'/notes/' + next.id}>Next: {next.title}</Link>}</nav></div>;
}
