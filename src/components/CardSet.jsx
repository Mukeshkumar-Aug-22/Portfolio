// import { CARDS } from '../data/skills';
// import SkillFace from './SkillFace';

// export default function CardSet({ cardsRef, cards = CARDS }) {
//   return cards.map((skill, i) => (
//     <div
//       key={i}
//       className="card"
//       ref={(el) => { cardsRef.current[i] = el; }}
//       style={{ background: skill[2], color: skill[3], '--g': skill[2] }}
//     >
//       <SkillFace skill={skill} />
//     </div>
//   ));
// }




import { CARDS } from '../data/skills';
import SkillFace from './SkillFace';

// three copies: one for the header curve, two more that join the fly-through
const HEADER_CARDS = [...CARDS, ...CARDS, ...CARDS];

export default function CardSet({ cardsRef, cards = HEADER_CARDS }) {
  return cards.map((skill, i) => (
    <div
      key={i}
      className="card"
      ref={(el) => { cardsRef.current[i] = el; }}
      style={{ background: skill[2], color: skill[3], '--g': skill[2] }}
    >
      <SkillFace skill={skill} />
    </div>
  ));
}