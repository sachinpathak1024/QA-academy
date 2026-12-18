// Notes: all theory as a book, one chapter for each topic. Only reading, no tests and no games.
import { useEffect, useState } from 'react'; import { Busy, Link, Md, useApp, useLoad } from './lib.jsx'; import { tint } from './learn.jsx'; import { MindMap, Pair } from './maps.jsx'; import { Easy, Fig, Photo, Pic, YaadLine } from './visual.jsx';
function useLength() { const [v, setV] = useState(() => localStorage.getItem('notes-length') || 'short'); return [v, x => { localStorage.setItem('notes-length', x); setV(x); }]; }
const LengthSwitch = ({ v, set }) => <div className="tabs noprint" role="radiogroup" aria-label="Length of the notes">{[['short', 'Short: key points and pictures'], ['full', 'Full: all the theory']].map(([k, t]) => <button key={k} role="radio" aria-checked={v === k} onClick={() => set(k)}>{t}</button>)}</div>;

export function Notes({ id }) {
  const { content } = useApp(), s = useLoad('/book'), [len, setLen] = useLength(); if (!s.data) return <Busy s={s} />; if (id) return <Chapter key={id} id={id} len={len} setLen={setLen} />;
  return <><header className="band k3"><div><h1>Notes</h1><p className="lead">All the theory, as a book with pictures. Nothing to tick and no tests: only read and revise.</p></div><Pic e="📒" size={112} /></header><LengthSwitch v={len} set={setLen} />
    <p className="soft">{len === 'short' ? 'Short notes give the main points, the diagrams and the Hinglish lines. Good the week before an interview.' : 'Full notes give the whole text of every lesson, with all details and examples.'}</p>
    <ol className="book">{s.data.map((c, i) => { const m = content.modules.find(x => x.id === c.id); return <li key={c.id} className={tint(content, c.id)}><Link to={'/notes/' + c.id}><span className="bnum">{i + 1}</span><Pic e={m.icon} size={54} /><span><b>{m.title}</b><small className="num">{c.lessons} lessons, about {len === 'short' ? c.lessons * 2 : c.minutes} minutes to read</small></span></Link></li>; })}</ol></>;
}
function Chapter({ id, len, setLen }) {
  const { content } = useApp(), s = useLoad('/book/' + id), m = content.modules.find(x => x.id === id), all = content.modules, i = all.indexOf(m), [prev, next] = [all[i - 1], all[i + 1]], full = len === 'full';
  useEffect(() => { const h = location.hash.slice(1); if (s.data && h) document.getElementById(h)?.scrollIntoView(); }, [s.data]); if (!m) return <><h1>This chapter does not exist</h1><Link to="/notes">All notes</Link></>; if (!s.data) return <Busy s={s} />; const b = s.data;
  return <div className="notes"><p className="soft noprint"><Link to="/notes">All notes</Link></p><header className={'band ' + tint(content, id)}><div><h1>{m.title}</h1><p className="lead">{m.about}</p></div><Pic e={m.icon} size={112} /></header>
    <div className="row sp noprint"><LengthSwitch v={len} set={setLen} /><button className="sec" onClick={() => print()}>Print this chapter</button></div>
    <div className="nbook"><nav className="ntoc noprint" aria-label="Lessons of this topic"><b>In this topic</b><ol>{b.lessons.map(l => <li key={l.id}><a href={'#' + l.id}>{l.title}</a></li>)}{b.pairs.length > 0 && <li><a href="#mixup">Do not mix up</a></li>}{b.questions.length > 0 && <li><a href="#answers">Short interview answers</a></li>}</ol></nav>
      <div className="ntext">{b.map && <section className="nsec"><h2>The whole topic on one picture</h2><MindMap m={m} map={b.map} /></section>}
        {b.lessons.map((l, n) => <section key={l.id} id={l.id} className="nsec"><div className="nhead2"><Pic e={l.art?.icon || m.icon} size={64} /><div><small className="num">{i + 1}.{n + 1}</small><h2>{l.title}</h2></div></div>{full && <Photo art={l.art} />}
          <Easy easy={l.easy} />{(full ? l.figs : l.figs.slice(0, 2)).map(f => <Fig key={f.title} fig={f} />)}{full && <><Md text={l.body} />{l.deep && <><h3 className="ndeep">In detail</h3><Md text={l.deep} /></>}</>}<YaadLine text={l.yaad?.split('\n')[0]} />{full && l.yaad?.includes('\n') && l.yaad.split('\n').slice(1).filter(Boolean).map(y => <YaadLine key={y} text={y} />)}</section>)}
        {b.pairs.length > 0 && <section id="mixup" className="nsec"><h2>Do not mix up</h2>{b.pairs.map(p => <Pair key={p.id} p={p} />)}</section>}
        {b.questions.length > 0 && <section id="answers" className="nsec"><h2>Short interview answers</h2><dl className="nqa">{b.questions.map(q => <div key={q.q}><dt>{q.q}</dt><dd><Md text={q.a} /></dd></div>)}</dl></section>}
        <nav className="row sp noprint nnext" aria-label="Other topics">{prev ? <Link className="btn sec" to={'/notes/' + prev.id}>Before: {prev.title}</Link> : <span />}{next && <Link className="btn" to={'/notes/' + next.id}>Next: {next.title}</Link>}</nav></div></div></div>;
}
