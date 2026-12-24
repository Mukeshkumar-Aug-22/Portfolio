// import { useState } from 'react';
// import { SKILLS } from '../data/skills';
// import SkillFace from './SkillFace';

// const GROUPS = ['Frontend', 'Backend', 'Database', 'Real-time & AI', 'Tools'];

// export default function Skills() {
//   const [group, setGroup] = useState(0);

//   return (
//     <section className="sec" id="skills">
//       <h2>Skills</h2>
//       <div className="split">
//         <div className="tabs" id="tabs">
//           {GROUPS.map((name, i) => (
//             <button key={name} aria-pressed={i === group} onClick={() => setGroup(i)}>{name}</button>
//           ))}
//         </div>
//         <div id="grid">
//           {SKILLS.filter((s) => s[4] === group).map((skill, i) => (
//             <div
//               key={skill[0]}
//               className="tile"
//               style={{ background: skill[2], color: skill[3], animationDelay: `${i * 60}ms` }}
//             >
//               <SkillFace skill={skill} />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useRef, useState } from 'react';
import { SKILLS } from '../data/skills';
import SkillFace from './SkillFace';

const GROUPS = ['Frontend', 'Backend', 'Database', 'Real-time & AI', 'Tools'];

export default function Skills() {
  const [group, setGroup] = useState(0);
  const section = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const el = section.current;
      const passed = -el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight);
      const index = Math.floor(passed * GROUPS.length);
      setGroup(Math.max(0, Math.min(GROUPS.length - 1, index)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (i) => {
    const el = section.current;
    window.scrollTo({
      top: el.offsetTop + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / GROUPS.length,
      behavior: 'smooth',
    });
  };

  return (
    <section className="scene" id="skills" ref={section} style={{ height: '300vh' }}>
      <div className="pin sec skills-pin">
        <h2>Skills</h2>
        <div className="split">
          <div className="tabs" id="tabs">
            {GROUPS.map((name, i) => (
              <button key={name} aria-pressed={i === group} onClick={() => goTo(i)}>{name}</button>
            ))}
          </div>
          <div id="grid">
            {SKILLS.filter((s) => s[4] === group).map((skill, i) => (
              <div
                key={skill[0]}
                className="tile"
                style={{ background: skill[2], color: skill[3], animationDelay: `${i * 60}ms` }}
              >
                <SkillFace skill={skill} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}