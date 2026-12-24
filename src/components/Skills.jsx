import { useState } from 'react';
import { SKILLS } from '../data/skills';
import SkillFace from './SkillFace';

const GROUPS = ['Frontend', 'Backend', 'Database', 'Real-time & AI', 'Tools'];

export default function Skills() {
  const [group, setGroup] = useState(0);

  return (
    <section className="sec" id="skills">
      <h2>Skills</h2>
      <div className="split">
        <div className="tabs" id="tabs">
          {GROUPS.map((name, i) => (
            <button key={name} aria-pressed={i === group} onClick={() => setGroup(i)}>{name}</button>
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
    </section>
  );
}
