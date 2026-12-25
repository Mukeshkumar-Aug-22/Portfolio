// import { useEffect, useRef, useState } from 'react';
// import { ALL_SKILLS } from '../data/extra';
// import { Icon } from './SkillFace';

// const TS = 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z';
// const ROBOT = 'M11 2h2v4h-2zM4 7h16v13H4zM8 11v3h3v-3zM13 11v3h3v-3zM1 11h2v5H1zM21 11h2v5h-2z';
// const CHAT = 'M3 3h18v14H9l-6 5z';
// const PROMPT = 'M4 5l7 7-7 7-1.5-1.5L8 12 2.5 6.5zM12 17h9v2h-9z';

// // Logo and colours come from your skills data
// const skill = (name, note) => {
//   const [, path, bg, fg] = ALL_SKILLS.find((s) => s[0] === name);
//   return { name, note, path, bg, fg };
// };

// const GROUPS = [
//   {
//     name: 'Styling', title: 'Styling the interface',
//     text: 'Clean, responsive layouts that work on phones and laptops.',
//     rows: [
//       skill('HTML5', 'Semantic structure'),
//       skill('CSS3', 'Layout and animation'),
//       skill('Bootstrap', 'Ready-made components'),
//       skill('Tailwind CSS', 'Utility-first styling'),
//     ],
//   },
//   {
//     name: 'Web', title: 'Web apps',
//     text: 'Interactive interfaces built with React and JavaScript.',
//     rows: [
//       skill('React', 'Component-based UI'),
//       skill('JavaScript', 'ES6+ features'),
//       { name: 'TypeScript', note: 'Typed JavaScript', path: TS, bg: '#2f6fdb', fg: '#fff' },
//       skill('Redux', 'State management'),
//     ],
//   },
//   {
//     name: 'Server', title: 'Server side',
//     text: 'APIs, data and sign-in for full stack apps.',
//     rows: [
//       skill('Node.js', 'JavaScript runtime'),
//       skill('Express.js', 'Routes and middleware'),
//       skill('MongoDB', 'Document database'),
//       skill('REST APIs', 'Client and server communication'),
//       skill('JWT', 'Secure sign-in'),
//     ],
//   },
//   {
//     name: 'AI', title: 'AI in web apps',
//     text: 'AI features inside web apps, using Gemini and OpenAI.',
//     rows: [
//       { name: 'AI Agent', note: 'Autonomous tasks using AI tools', path: ROBOT, bg: '#d9ef6b', fg: '#24300a' },
//       { name: 'AI Chat', note: 'Conversation assistants', path: CHAT, bg: '#2f4bd0', fg: '#fff' },
//       { name: 'Prompt Engineering', note: 'Writing and refining prompts', path: PROMPT, bg: '#ffd15c', fg: '#2b2000' },
//       skill('Gemini API', 'Summaries and recommendations'),
//       skill('OpenAI API', 'Language model features'),
//     ],
//   },
// ];

// export default function Skills() {
//   const [active, setActive] = useState(0);
//   const section = useRef(null);
//   const group = GROUPS[active];

//   useEffect(() => {
//     const onScroll = () => {
//       const el = section.current;
//       const passed = -el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight);
//       setActive(Math.max(0, Math.min(GROUPS.length - 1, Math.floor(passed * GROUPS.length))));
//     };
//     onScroll();
//     window.addEventListener('scroll', onScroll, { passive: true });
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   const goTo = (i) => {
//     const el = section.current;
//     window.scrollTo({
//       top: el.offsetTop + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / GROUPS.length,
//       behavior: 'smooth',
//     });
//   };

//   return (
//     <section className="scene" id="skills" ref={section} style={{ height: '280vh' }}>
//       <div className="pin tk">
//         <div className="tk-stage">
//           <div className="tk-window" key={active}>
//             <div className="tk-bar">{group.name}</div>
//             <div className="tk-body">
//               <h3>{group.title}</h3>
//               {group.rows.map((row, i) => (
//                 <div className="tk-row" key={row.name} style={{ '--d': `${i * 80}ms` }}>
//                   <span className="tk-icon" style={{ background: row.bg, color: row.fg }}>
//                     <Icon path={row.path} />
//                   </span>
//                   <span><b>{row.name}</b><small>{row.note}</small></span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="tk-side">
//           <h2>One developer.<br />The full stack.</h2>
//           {GROUPS.map((g, i) => (
//             <div key={g.name} className={i === active ? 'tk-item on' : 'tk-item'}>
//               <button onClick={() => goTo(i)}><i>0{i + 1}</i>{g.name}</button>
//               {i === active && <p>{g.text}</p>}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




import { useEffect, useRef, useState } from 'react';
import { GROUPS, VIEWS } from './SkillViews';
import './skill.css';

const MOBILE = '(max-width: 700px)';

export default function Skills() {
  const [active, setActive] = useState(0);
  const section = useRef(null);
  const group = GROUPS[active];
  const View = VIEWS[active];

  // Desktop only: scrolling moves through the tabs. On phones the section
  // has its natural height and the tabs are tapped.
  useEffect(() => {
    const onScroll = () => {
      if (matchMedia(MOBILE).matches) return;
      const el = section.current;
      const distance = el.offsetHeight - window.innerHeight;
      if (distance <= 0) return;
      const passed = -el.getBoundingClientRect().top / distance;
      setActive(Math.max(0, Math.min(GROUPS.length - 1, Math.floor(passed * GROUPS.length))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const goTo = (i) => {
    setActive(i);
    if (matchMedia(MOBILE).matches) return;
    const el = section.current;
    window.scrollTo({
      top: el.offsetTop + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / GROUPS.length,
      behavior: 'smooth',
    });
  };

  return (
    <section className="scene sk" id="skills" ref={section}>
      <div className="sk-pin">
        <div className="sk-stage">
          <div className="sk-view" key={group.name}>
            <View group={group} />
          </div>
        </div>

        <div className="sk-side">
          <h2>One developer.<br />The full stack.</h2>
          <div className="sk-tabs">
            {GROUPS.map((g, i) => (
              <div key={g.name} className={i === active ? 'sk-item on' : 'sk-item'}>
                <button aria-pressed={i === active} onClick={() => goTo(i)}><i>0{i + 1}</i>{g.name}</button>
                {i === active && <p>{g.text}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}