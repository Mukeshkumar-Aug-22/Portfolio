import { useEffect, useRef, useState } from 'react';
import { CERTIFICATES } from '../data/content';
import { SKILLS } from '../data/skills';
import { Icon } from './SkillFace';
import './certs.css';

// Deep tones for each panel: [background, accent]
const TONES = [['#1c1a12', '#f2d46b'], ['#1f1222', '#e8a9c9'], ['#23120d', '#ff9a76']];

// A soft light follows the mouse
const light = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

function Panel({ index, name, icon, text, open, onOpen }) {
  const skill = SKILLS.find((s) => s[0] === icon);
  const [bg, accent] = TONES[index % TONES.length];
  return (
    <button className="cert" style={{ '--i': index, '--bg': bg, '--accent': accent }} aria-expanded={open}
      onClick={onOpen} onPointerEnter={(e) => { if (e.pointerType === 'mouse') onOpen(); }} onPointerMove={light}>
      <span className="cert-mark" aria-hidden="true">{skill ? <Icon path={skill[1]} /> : '✦'}</span>
      <span className="cert-info">
        <strong>{name}</strong>
        <span className="cert-text">{text}</span>
      </span>
    </button>
  );
}

export default function Certifications() {
  const row = useRef(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setShown(true); },
      { threshold: 0.3 },
    );
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="sec" id="certs">
      <h2>Certifications</h2>
      <div className={shown ? 'cert-row show' : 'cert-row'} ref={row}>
        {CERTIFICATES.map((c, i) => (
          <Panel key={c.name} index={i} {...c} open={i === active} onOpen={() => setActive(i)} />
        ))}
      </div>
    </section>
  );
}