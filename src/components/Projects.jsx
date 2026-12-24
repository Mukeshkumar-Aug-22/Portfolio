import { useState } from 'react';
import { PROJECTS } from '../data/content';
import { Chat, Deal, Shop } from './ProjectArt';

const ART = { deal: Deal, chat: Chat, shop: Shop };

const tilt = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 16 - 8;
  const y = 8 - ((e.clientY - r.top) / r.height) * 16;
  e.currentTarget.firstChild.style.transform = `perspective(700px) rotateY(${x}deg) rotateX(${y}deg)`;
};
const reset = (e) => { e.currentTarget.firstChild.style.transform = ''; };

function Project({ title, summary, stack, points, art, color }) {
  const [open, setOpen] = useState(false);
  const Art = ART[art];
  return (
    <article className={open ? 'proj open' : 'proj'}>
      <div>
        <h3>{title}</h3>
        <p>{summary}</p>
        <div className="chips">{stack.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="more">{points.map((p) => <p key={p}>{p}</p>)}</div>
        <button className="btn sm" data-more aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Hide details' : 'Show details'}
        </button>
      </div>
      <div className={`art ${art}`} style={{ background: color }} onPointerMove={tilt} onPointerLeave={reset}>
        <div className="win"><Art /></div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="sec" id="projects">
      <h2>Projects</h2>
      {PROJECTS.map((p) => <Project key={p.title} {...p} />)}
    </section>
  );
}
