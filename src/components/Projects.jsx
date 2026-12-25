// import { useEffect, useRef, useState } from 'react';
// import { PROJECTS } from '../data/content';
// import { Chat, Deal, Shop } from './ProjectArt';

// const ART = { deal: Deal, chat: Chat, shop: Shop };

// const tilt = (e) => {
//   const r = e.currentTarget.getBoundingClientRect();
//   const x = ((e.clientX - r.left) / r.width) * 16 - 8;
//   const y = 8 - ((e.clientY - r.top) / r.height) * 16;
//   e.currentTarget.firstChild.style.transform = `perspective(700px) rotateY(${x}deg) rotateX(${y}deg)`;
// };
// const reset = (e) => { e.currentTarget.firstChild.style.transform = ''; };

// function Project({ title, summary, stack, points, art, color }) {
//   const [open, setOpen] = useState(false);
//   const [seen, setSeen] = useState(false);
//   const card = useRef(null);
//   const Art = ART[art];

//   useEffect(() => {
//     const observer = new IntersectionObserver(([entry]) => {
//       if (entry.isIntersecting) setSeen(true);
//     }, { threshold: 0.05 });
//     observer.observe(card.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <article ref={card} className={`proj${open ? ' open' : ''}${seen ? ' pop' : ''}`}>
//       <div>
//         <h3>{title}</h3>
//         <p>{summary}</p>
//         <div className="chips">{stack.map((s) => <span key={s}>{s}</span>)}</div>
//         <div className="more">{points.map((p) => <p key={p}>{p}</p>)}</div>
//         <button className="btn sm" data-more aria-expanded={open} onClick={() => setOpen(!open)}>
//           {open ? 'Hide details' : 'Show details'}
//         </button>
//       </div>
//       <div className={`art ${art}`} style={{ background: color }} onPointerMove={tilt} onPointerLeave={reset}>
//         <div className="win"><Art /></div>
//       </div>
//     </article>
//   );
// }

// export default function Projects() {
//   return (
//     <section className="sec" id="projects">
//       <h2>Projects</h2>
//       {PROJECTS.map((p) => <Project key={p.title} {...p} />)}
//     </section>
//   );
// }



import { PROJECTS } from '../data/content';
import { ALL_SKILLS } from '../data/extra';
import { Chat, Deal, Shop } from './ProjectArt';
import { Icon } from './SkillFace';
import './projects.css';

const GRID = 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z';
const BOLT = 'M13 2L4 14h6l-1 8 9-12h-6z';
const LOCK = 'M7 10V7a5 5 0 0110 0v3h-2V7a3 3 0 00-6 0v3zM4 10h16v12H4z';
const STAR = 'M12 2l3 7h7l-5.5 4.5L18.5 21 12 17l-6.5 4 2-7.5L2 9h7z';

const META = {
  deal: { kind: 'AI price comparison', Demo: Deal, icons: [BOLT, STAR, GRID] },
  chat: { kind: 'Real-time', Demo: Chat, icons: [BOLT, LOCK, GRID] },
  shop: { kind: 'E-commerce', Demo: Shop, icons: [STAR, BOLT] },
};

// The scene leans towards the mouse
const tilt = (e) => {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width - 0.5) * 16;
  const y = (0.5 - (e.clientY - r.top) / r.height) * 16;
  e.currentTarget.firstChild.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
};
const reset = (e) => { e.currentTarget.firstChild.style.transform = ''; };

function Chip({ name }) {
  const skill = ALL_SKILLS.find((s) => s[0] === (name === 'Express' ? 'Express.js' : name));
  return (
    <span className="pj-chip">
      {skill && <i style={{ background: skill[2], color: skill[3] }}><Icon path={skill[1]} /></i>}
      {name}
    </span>
  );
}

export default function Projects() {
  return (
    <section className="sec" id="projects">
      <h2>Projects</h2>
      {PROJECTS.map(({ title, summary, stack, points, art }, n) => {
        const { kind, Demo, icons } = META[art];
        return (
          <article className="pj" key={title}>
            <div className={`pj-panel ${art}`} onPointerMove={tilt} onPointerLeave={reset}>
              <div className="pj-scene"><Demo /></div>
            </div>
            <div className="pj-info">
              <small>0{n + 1} / {kind}</small>
              <h3>{title}</h3>
              <p className="pj-lead">{summary}</p>
              {points.map((point, i) => (
                <div className="pj-point" key={point}><Icon path={icons[i % icons.length]} />{point}</div>
              ))}
              <div className="pj-chips">{stack.map((s) => <Chip key={s} name={s} />)}</div>
            </div>
          </article>
        );
      })}
    </section>
  );
}