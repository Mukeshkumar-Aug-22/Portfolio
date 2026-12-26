// import { useEffect, useRef, useState } from 'react';

// const PATHS = ['M10 75V15l30 35 30-35v60', 'M100 15v60M145 15l-45 32 48 28'];
// const SIZE = 120;

// export default function Intro() {
//   const [done, setDone] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
//   const box = useRef(null);
//   const veil = useRef(null);

//   useEffect(() => {
//     if (done) return;
//     const logo = document.querySelector('nav .logo');
//     if (!logo) { setDone(true); return; }
//     const r = logo.getBoundingClientRect();
//     const start = `translate(${(innerWidth - SIZE) / 2}px, ${(innerHeight - SIZE) / 2}px)`;
//     logo.style.visibility = 'hidden';

//     // Pop in, write M then K, fly to the navbar
//     const pop = box.current.animate(
//       [{ transform: `${start} scale(.2)`, opacity: 0 }, { transform: `${start} scale(1)`, opacity: 1 }],
//       { duration: 400, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'both' },
//     );
//     const write = [...box.current.querySelectorAll('path')].map((path, i) => path.animate(
//       { strokeDashoffset: [1, 0] },
//       { duration: 700, delay: 350 + i * 650, fill: 'forwards', easing: 'ease-in-out' },
//     ));
//     const move = box.current.animate(
//       [{ transform: `${start} scale(1)` }, { transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / SIZE})` }],
//       { duration: 800, delay: 1900, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' },
//     );
//     const fade = veil.current.animate({ opacity: [1, 0] }, { duration: 600, delay: 2000, fill: 'forwards' });
//     move.onfinish = () => setDone(true);

//     return () => {
//       [pop, move, fade, ...write].forEach((a) => a.cancel());
//       logo.style.visibility = '';
//     };
//   }, [done]);

//   if (done) return null;

//   return (
//     <div aria-hidden="true">
//       <div ref={veil} style={{ position: 'fixed', inset: 0, zIndex: 100, background: '#fff' }} />
//       <div ref={box} style={{ position: 'fixed', left: 0, top: 0, zIndex: 101, width: SIZE, height: SIZE, borderRadius: 30, background: '#0c0c0e', display: 'grid', placeItems: 'center', transformOrigin: '0 0', opacity: 0 }}>
//         <svg viewBox="0 0 160 90" width="90" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
//           {PATHS.map((d) => <path key={d} d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />)}
//         </svg>
//       </div>
//     </div>
//   );
// }







import { useEffect, useRef, useState } from 'react';

const PATHS = ['M10 75V15l30 35 30-35v60', 'M93 15v60M130 15L93 51M106 38.5L133 75'];
const SIZE = 120;

export default function Intro() {
  const [done, setDone] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const box = useRef(null);
  const veil = useRef(null);

  useEffect(() => {
    if (done) return;
    const logo = document.querySelector('nav .logo');
    if (!logo) { setDone(true); return; }
    const r = logo.getBoundingClientRect();
    const start = `translate(${(innerWidth - SIZE) / 2}px, ${(innerHeight - SIZE) / 2}px)`;
    logo.style.visibility = 'hidden';

    // Pop in, write M then K, fly to the navbar
    const pop = box.current.animate(
      [{ transform: `${start} scale(.2)`, opacity: 0 }, { transform: `${start} scale(1)`, opacity: 1 }],
      { duration: 400, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'both' },
    );
    const write = [...box.current.querySelectorAll('path')].map((path, i) => path.animate(
      { strokeDashoffset: [1, 0] },
      { duration: 700, delay: 350 + i * 650, fill: 'forwards', easing: 'ease-in-out' },
    ));
    const move = box.current.animate(
      [{ transform: `${start} scale(1)` }, { transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / SIZE})` }],
      { duration: 800, delay: 1900, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' },
    );
    const fade = veil.current.animate({ opacity: [1, 0] }, { duration: 600, delay: 2000, fill: 'forwards' });
    move.onfinish = () => setDone(true);

    return () => {
      [pop, move, fade, ...write].forEach((a) => a.cancel());
      logo.style.visibility = '';
    };
  }, [done]);

  if (done) return null;

  return (
    <div aria-hidden="true" data-intro>
      <div ref={veil} style={{ position: 'fixed', inset: 0, zIndex: 100, background: '#fff' }} />
      <div ref={box} style={{ position: 'fixed', left: 0, top: 0, zIndex: 101, width: SIZE, height: SIZE, borderRadius: 30, background: '#0c0c0e', display: 'grid', placeItems: 'center', transformOrigin: '0 0', opacity: 0, willChange: 'transform' }}>
        <svg viewBox="0 0 160 90" width="90" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
          {PATHS.map((d) => <path key={d} d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />)}
        </svg>
      </div>
    </div>
  );
}