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

export default function CardSet({ cardsRef, cards = CARDS }) {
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