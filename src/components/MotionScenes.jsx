// import { AREAS, slotsFor } from '../data/areas';
// import useMotion from '../hooks/useMotion';
// import CardSet from './CardSet';
// import MotionSelect from './MotionSelect';

// export default function MotionScenes() {
//   const {
//     heroCards, listCards, home, title, know, behind, motion,
//     active, mode, paused, togglePause, chooseMode, chooseArea,
//   } = useMotion();

//   const pauseLabel = paused ? '▶️ Play' : '⏸️ Pause';

//   return (
//     <>
//       <section className="scene" id="home" ref={home} style={{ height: '250vh' }}>
//         <div className="pin" id="p1">
//           <h1 id="title" ref={title}>Frontend and MERN Stack Developer</h1>
//           <div className="know" ref={know}>
//             <h2>What I know</h2>
//             <p>I build web apps with React, Node.js, Express and MongoDB, add live updates with Socket.io, and connect AI through the Gemini and OpenAI APIs. I focus on clean, responsive layouts, secure sign-in with JWT and REST APIs that work smoothly on phones and laptops.</p>
//           </div>
//           <div className="behind" id="behind" ref={behind}>
//             <h2>Behind the build.</h2>
//             <p>The tools I use to take an idea from a component to a finished web app.</p>
//             <a className="btn" href="#motion">Explore motion</a>
//           </div>
//           <CardSet cardsRef={heroCards} />
//           <button className="ctl hero-pause" onClick={togglePause}>{pauseLabel}</button>
//         </div>
//       </section>

//       <section className="scene" id="motion" ref={motion} style={{ height: 'calc(100vh + 5 * var(--step, 30vh))' }}>
//         <div className="pin">
//           <ul className="devs">
//             {AREAS.map(({ name }, i) => (
//               <li key={name} className={i === active ? 'on' : ''}>
//                 <button onClick={() => chooseArea(i)}>{name}</button>
//               </li>
//             ))}
//           </ul>

//           <CardSet cardsRef={listCards} cards={slotsFor(active)} />

//           <p className="stack">{AREAS[active].cards.join(' · ')}</p>

//           <div className="controls">
//             <button className="ctl" onClick={togglePause}>{pauseLabel}</button>
//             <MotionSelect mode={mode} onChange={chooseMode} />
//             <a className="ctl" href="#skills">Skip ↓</a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }





// import { AREAS, slotsFor } from '../data/areas';
// import useMotion from '../hooks/useMotion';
// import CardSet from './CardSet';
// import MotionSelect from './MotionSelect';
// import './Header.css';

// export default function MotionScenes() {
//   const {
//     heroCards, listCards, home, title, know, behind, motion,
//     active, mode, paused, togglePause, chooseMode, chooseArea,
//   } = useMotion();

//   const pauseLabel = paused ? '▶️ Play' : '⏸️ Pause';

//   return (
//     <>
//       <section className="scene" id="home" ref={home} style={{ height: '250vh' }}>
//         <div className="pin" id="p1">
//           <div className="hero" ref={title}>
//             <h1 className="hero-title left">Frontend<br />Developer</h1>
//             <h1 className="hero-title right">MERN Stack<br />Developer</h1>
//             <div className="intro-info">
//               <p className="who"><b>Mukeshkumar P</b><i>•</i>MERN Stack &amp; Frontend Developer<i>•</i>Based in Coimbatore, India</p>
//               <p className="tag">I build fast, polished apps <em>and AI agents that do real work.</em></p>
//               <div className="cols">
//                 <div><b>⚛ Frontend</b>React, Redux, Tailwind, JavaScript</div>
//                 <div><b>◎ Backend</b>Node.js, Express.js, REST APIs</div>
//                 <div><b>⛁ Database</b>MongoDB, MERN Stack</div>
//                 <div><b>✧ Real-Time &amp; AI</b>Socket.io, Google Gemini API</div>
//               </div>
//               <a className="see" href="/Mukeshkumar_Resume.pdf" download>See my resume ↘</a>
//             </div>
//             <span className="avail">Available immediately</span>
//           </div>

//           <div className="know" ref={know}>
//             <h2>What I know</h2>
//             <p>I build web apps with React, Node.js, Express and MongoDB, add live updates with Socket.io, and connect AI through the Gemini and OpenAI APIs. I focus on clean, responsive layouts, secure sign-in with JWT and REST APIs that work smoothly on phones and laptops.</p>
//           </div>
//           <div className="behind" id="behind" ref={behind}>
//             <h2>Behind the build.</h2>
//             <p>The tools I use to take an idea from a component to a finished web app.</p>
//             <a className="btn" href="#motion">Explore motion</a>
//           </div>
//           <CardSet cardsRef={heroCards} />
//           <button className="ctl hero-pause" onClick={togglePause}>
//             {paused ? '▶ Play motion' : '❚❚ Pause motion'}
//           </button>
//         </div>
//       </section>

//       <section className="scene" id="motion" ref={motion} style={{ height: 'calc(100vh + 5 * var(--step, 30vh))' }}>
//         <div className="pin">
//           <ul className="devs">
//             {AREAS.map(({ name }, i) => (
//               <li key={name} className={i === active ? 'on' : ''}>
//                 <button onClick={() => chooseArea(i)}>{name}</button>
//               </li>
//             ))}
//           </ul>

//           <CardSet cardsRef={listCards} cards={slotsFor(active)} />

//           <p className="stack">{AREAS[active].cards.join(' · ')}</p>

//           <div className="controls">
//             <button className="ctl" onClick={togglePause}>{pauseLabel}</button>
//             <MotionSelect mode={mode} onChange={chooseMode} />
//             <a className="ctl" href="#skills">Skip ↓</a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }





// import { AREAS, slotsFor } from '../data/areas';
// import useMotion from '../hooks/useMotion';
// import CardSet from './CardSet';
// import StackCards from './stackCards';
// import MotionSelect from './MotionSelect';
// import './Header.css';

// export default function MotionScenes() {
//   const {
//     heroCards, listCards, home, title, know, behind, motion,
//     active, mode, paused, togglePause, chooseMode, chooseArea,
//   } = useMotion();

//   const pauseLabel = paused ? '▶️ Play' : '⏸️ Pause';

//   return (
//     <>
//       <section className="scene" id="home" ref={home} style={{ height: '250vh' }}>
//         <div className="pin" id="p1">
//           <div className="hero" ref={title}>
//             <h1 className="hero-title left">Frontend<br />Developer</h1>
//             <h1 className="hero-title right">MERN Stack<br />Developer</h1>
//             <div className="intro-info">
//               <p className="who"><b>Mukeshkumar P</b><i>•</i>MERN Stack &amp; Frontend Developer</p>
//               <p className="tag">I build fast, polished apps <em>and AI agents that do real work.</em></p>
//               <div className="cols">
//                 <div><b>⚛ Frontend</b>React, Redux, Tailwind, JavaScript</div>
//                 <div><b>◎ Backend</b>Node.js, Express.js, REST APIs</div>
//                 <div><b>⛁ Database</b>MongoDB, MERN Stack</div>
//                 <div><b>✧ Real-Time &amp; AI</b>Socket.io, Google Gemini API</div>
//               </div>
//               <a className="see" href="/Mukeshkumar_Resume.pdf" download>See my resume ↘</a>
//             </div>
//             <span className="avail">Available immediately</span>
//           </div>

//           <div className="know" ref={know}>
//             <h2>What I know</h2>
//             <p>I build web apps with React, Node.js, Express and MongoDB, add live updates with Socket.io, and connect AI through the Gemini and OpenAI APIs. I focus on clean, responsive layouts, secure sign-in with JWT and REST APIs that work smoothly on phones and laptops.</p>
//           </div>
//           <div className="behind" id="behind" ref={behind}>
//             <h2>Behind the build.</h2>
//             <p>The tools I use to take an idea from a component to a finished web app.</p>
//             <a className="btn" href="#motion">Explore motion</a>
//           </div>
//           <CardSet cardsRef={heroCards} />
//           <button className="ctl hero-pause" onClick={togglePause}>
//             {paused ? '▶ Play motion' : '❚❚ Pause motion'}
//           </button>
//         </div>
//       </section>

//       <section className="scene" id="motion" ref={motion} style={{ height: 'calc(100vh + 5 * var(--step, 30vh))' }}>
//         <div className="pin">
//           <ul className="devs">
//             {AREAS.map(({ name }, i) => (
//               <li key={name} className={i === active ? 'on' : ''}>
//                 <button onClick={() => chooseArea(i)}>{name}</button>
//               </li>
//             ))}
//           </ul>

//           <CardSet cardsRef={listCards} cards={slotsFor(active)} />

//           <p className="stack">{AREAS[active].cards.join(' · ')}</p>

//           <div className="controls">
//             <button className="ctl" onClick={togglePause}>{pauseLabel}</button>
//             <MotionSelect mode={mode} onChange={chooseMode} />
//             <a className="ctl" href="#skills">Skip ↓</a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }









import { AREAS } from '../data/areas';
import useMotion from '../hooks/useMotion';
import CardSet from './CardSet';
import MotionSelect from './MotionSelect';
import StackCards from './stackCards';
import './Header.css';

export default function MotionScenes() {
  const {
    heroCards, listCards, home, title, know, behind, motion,
    active, mode, paused, togglePause, chooseMode, chooseArea,
  } = useMotion();

  const pauseLabel = paused ? '▶️ Play' : '⏸️ Pause';

  return (
    <>
      <section className="scene" id="home" ref={home} style={{ height: '250vh' }}>
        <div className="pin" id="p1">
          <div className="hero" ref={title}>
            <h1 className="hero-title left">Frontend<br />Developer</h1>
            <h1 className="hero-title right">MERN Stack<br />Developer</h1>
            <div className="intro-info">
              <p className="who"><b>Mukeshkumar P</b><i>•</i>MERN Stack &amp; Frontend Developer</p>
              <p className="tag">I build web apps <em>with live chat, smart price checks and clean interfaces.</em></p>
              <div className="cols">
                <div><b>⚛ Frontend</b>React, Redux, Tailwind, JavaScript</div>
                <div><b>◎ Backend</b>Node.js, Express.js, REST APIs</div>
                <div><b>⛁ Database</b>MongoDB, MERN Stack</div>
                <div><b>✧ Real-Time &amp; AI</b>Socket.io, Google Gemini API</div>
              </div>
              <a className="see" href="/Mukeshkumar_Resume.pdf" download>See my resume ↘</a>
            </div>
            <span className="avail">Available immediately</span>
          </div>

          <div className="know" ref={know}>
            <h2>What I know</h2>
            <p>I build web apps with React, Node.js, Express and MongoDB, add live updates with Socket.io, and connect AI through the Gemini and OpenAI APIs. I focus on clean, responsive layouts, secure sign-in with JWT and REST APIs that work smoothly on phones and laptops.</p>
          </div>
          <div className="behind" id="behind" ref={behind}>
            <h2>Behind the build.</h2>
            <p>The tools I use to take an idea from a component to a finished web app.</p>
            <a className="btn" href="#motion">Explore motion</a>
          </div>
          <CardSet cardsRef={heroCards} />
          <button className="ctl hero-pause" onClick={togglePause}>
            {paused ? '▶ Play motion' : '❚❚ Pause motion'}
          </button>
        </div>
      </section>

      <section className="scene" id="motion" ref={motion} style={{ height: 'calc(100vh + 5 * var(--step, 30vh))' }}>
        <div className="pin">
          <ul className="devs">
            {AREAS.map(({ name }, i) => (
              <li key={name} className={i === active ? 'on' : ''}>
                <button onClick={() => chooseArea(i)}>{name}</button>
              </li>
            ))}
          </ul>


          <StackCards cardsRef={listCards} area={active} />
          {/* <StackCards cardsRef={listCards} area={active} /> */}

          <p className="stack">{AREAS[active].cards.join(' · ')}</p>

          <div className="controls">
            <button className="ctl" onClick={togglePause}>{pauseLabel}</button>
            <MotionSelect mode={mode} onChange={chooseMode} />
            <a className="ctl" href="#skills">Skip ↓</a>
          </div>
        </div>
      </section>
    </>
  );
}