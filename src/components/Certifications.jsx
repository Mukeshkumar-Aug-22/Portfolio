import { useEffect, useRef, useState } from 'react';
import { CERTIFICATES } from '../data/content';
import { SKILLS } from '../data/skills';
import { Icon } from './SkillFace';

function FlipCard({ index, name, bg, fg, icon, text }) {
  const [flipped, setFlipped] = useState(false);
  const skill = SKILLS.find((s) => s[0] === icon);
  return (
    <button
      className="flip"
      style={{ '--i': index - 1, '--bg': bg, '--fg': fg }}
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <span className="in">
        <span className="f">
          <span className="ic">{skill ? <Icon path={skill[1]} /> : '✦'}</span>
          <strong>{name}</strong>
          <small>Certified</small>
        </span>
        <span className="b">
          <strong>{name}</strong>
          <span>{text}</span>
          <small>Value added course, completed</small>
        </span>
      </span>
    </button>
  );
}

export default function Certifications() {
  const deck = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setShown(true); },
      { threshold: 0.3 },
    );
    observer.observe(deck.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="sec" id="certs">
      <h2>Certifications</h2>
      <p>Select a card to see what I learned.</p>
      <div className={shown ? 'deck show' : 'deck'} ref={deck}>
        {CERTIFICATES.map((c, i) => <FlipCard key={c.name} index={i} {...c} />)}
      </div>
    </section>
  );
}
