import { memo, useEffect, useState } from 'react';
import { slotsFor } from '../data/areas';
import SkillFace from './SkillFace';

// memo: a card re-renders only when its own skill changes
const Card = memo(function Card({ skill, index, cardsRef }) {
  return (
    <div
      className="card"
      ref={(el) => { cardsRef.current[index] = el; }}
      style={{ background: skill[2], color: skill[3] }}
    >
      <SkillFace skill={skill} />
    </div>
  );
});

export default function StackCards({ cardsRef, area }) {
  const [cards, setCards] = useState(() => slotsFor(area));

  useEffect(() => {
    const next = slotsFor(area);
    let done = 0;
    let id;
    const step = () => {
      done += 4;
      const upTo = done;
      setCards((old) => old.map((card, i) => (i < upTo ? next[i] : card)));
      if (done < next.length) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [area]);

  return cards.map((skill, i) => <Card key={i} index={i} skill={skill} cardsRef={cardsRef} />);
}