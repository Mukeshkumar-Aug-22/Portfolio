// import { useEffect, useRef, useState } from 'react';
// import { AREAS } from '../data/areas';

// const clamp = (v) => Math.max(0, Math.min(1, v));
// const mix = (a, b, k) => a + (b - a) * k;
// const ease = (k) => k * k * (3 - 2 * k);
// const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
// const TAU = Math.PI * 2;

// // Each shape returns [x, y, rotateZ, rotateY, scale, opacity].
// // i = card number (0-23), t = time, u = stage size, z = card zoom
// const SHAPES = [
//   // Carousels
//   (i, t, u, z) => {
//     const a = (i / 24) * TAU + t;
//     return [Math.cos(a) * u * 0.55, Math.sin(a) * u * 0.22 - Math.cos(a) * u * 0.08, -6, -Math.cos(a) * 40, (0.7 + Math.sin(a) * 0.3) * z, 1];
//   },
//   // Rings: 14 outside, 10 inside, turning opposite ways
//   (i, t, u, z) => {
//     const outer = i < 14;
//     const a = outer ? (i / 14) * TAU + t * 0.6 : ((i - 14) / 10) * TAU - t * 0.6;
//     const r = u * (outer ? 0.47 : 0.27);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.64 : 0.46) * z, 1];
//   },
//   // Grids: 5 columns x 4 rows
//   (i, t, u, z) => [((i % 5) - 2) * u * 0.2, (Math.floor(i / 5) - 1.5) * u * 0.24, 0, 0, 0.72 * z, i < 20 ? 1 : 0],
//   // Rolls
//   (i, t, u, z) => {
//     const a = ((i % 12) / 12) * TAU + t;
//     const row = i < 12 ? -1 : 1;
//     return [Math.sin(a) * u * 0.55, row * u * 0.18 + Math.cos(a) * u * 0.06, 0, Math.sin(a) * 60, (0.65 + Math.cos(a) * 0.2) * z, 0.65 + Math.cos(a) * 0.35];
//   },
//   // Fields
//   (i, t, u, z) => {
//     const a = i * 2.399 + t * 0.3;
//     const r = Math.sqrt((i + 0.5) / 24) * u * 0.55;
//     return [Math.cos(a) * r, Math.sin(a) * r * 0.85, Math.sin(i + t) * 20, 0, (0.45 + (i % 4) * 0.1) * z, 1];
//   },
//   // Reveals
//   (i, t, u, z) => [((i % 6) - 2.5) * u * 0.2, (Math.floor(i / 6) - 1.5) * u * 0.24, 0, Math.sin(t * 3 - (i % 6) * 0.6 - Math.floor(i / 6) * 0.4) * 75, 0.72 * z, 1],
//   // Trails
//   (i, t, u, z) => {
//     const lag = i * 0.2;
//     return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
//   },
// ];

// export default function useMotion() {
//   const heroCards = useRef([]);
//   const listCards = useRef([]);
//   const home = useRef(null);
//   const title = useRef(null);
//   const behind = useRef(null);
//   const motion = useRef(null);

//   const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
//   const modeRef = useRef(-1); // -1 means Auto

//   const [paused, setPaused] = useState(pausedRef.current);
//   const [active, setActive] = useState(0);
//   const [mode, setMode] = useState(-1);

//   useEffect(() => {
//     const state = new Map();
//     let t = 0;
//     let frameId;
//     const N = heroCards.current.length;

//     const put = (el, to) => {
//       const cur = (state.get(el) || [0, 0, 0, 0, 0, 0]).map((v, i) => mix(v, to[i], 0.1));
//       state.set(el, cur);
//       const [x, y, z, r, s, o] = cur;
//       el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s})`;
//       el.style.opacity = o;
//       el.style.zIndex = Math.round(s * 10);
//     };

//     const frame = () => {
//       if (!pausedRef.current) t += 0.008;

//       const w = innerWidth;
//       const h = innerHeight;
//       const m = w <= 700;
//       const p = progress(home.current);
//       const pop = Math.sin(clamp(p / 0.45) * Math.PI);
//       const k = ease(clamp((p - 0.45) / 0.4));

//       // Header cards
//       heroCards.current.forEach((el, i) => {
//         const a = (i / N) * TAU + t + p * 4;
//         const R = 1 + pop * 0.45;
//         const ring = m
//           ? [Math.cos(a) * w * 0.43 * R, Math.sin(a) * w * 0.5 * R, Math.sin(a + i) * 22, Math.cos(a) * 25, (1.2 + 0.35 * Math.sin(a - 2.2)) * (1 + pop * 0.2), 1]
//           : [Math.cos(a) * w * 0.38 * R, Math.sin(a) * h * 0.34 * R, Math.sin(a + i) * 18, Math.cos(a) * 25, 1 + pop * 0.25, 1];
//         const wall = [
//           (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
//           (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
//           -12, 18, 1.05, 1,
//         ];
//         put(el, ring.map((v, j) => mix(v, wall[j], k)));
//       });

//       title.current.style.opacity = 1 - clamp((p - 0.3) / 0.2);
//       behind.current.style.opacity = k;
//       behind.current.style.pointerEvents = k > 0.6 ? 'auto' : 'none';

//       // The active area follows the scroll position only
//       const area = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       setActive(area);

//       // Size and centre of the tech stack animation
//       const q = modeRef.current < 0 ? area : modeRef.current;
//       const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
//       const u = area === 0 && !m ? size * 0.75 : size; // smaller for Web on laptop
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       const cy = m ? 65 : -h * 0.04;

//       listCards.current.forEach((el, i) => {
//         const [x, y, ...rest] = SHAPES[q](i, t, u, z);
//         put(el, [x + cx, y + cy, ...rest]);
//       });

//       frameId = requestAnimationFrame(frame);
//     };

//     frameId = requestAnimationFrame(frame);
//     return () => cancelAnimationFrame(frameId);
//   }, []);

//   const togglePause = () => {
//     pausedRef.current = !pausedRef.current;
//     setPaused(pausedRef.current);
//   };

//   const chooseMode = (value) => {
//     modeRef.current = value;
//     setMode(value);
//   };

//   const chooseArea = (i) => {
//     const el = motion.current;
//     chooseMode(-1);
//     window.scrollTo({
//       top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
//       behavior: 'smooth',
//     });
//   };

//   return { heroCards, listCards, home, title, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
// }


import { useEffect, useRef, useState } from 'react';
import { AREAS } from '../data/areas';

const clamp = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, k) => a + (b - a) * k;
const ease = (k) => k * k * (3 - 2 * k);
const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
const TAU = Math.PI * 2;

// Mobile header path, clockwise: [x, y, tilt, size] on a 360 x 720 screen
const PATH = [
  [-130, -85, -30, 1.25], [-105, -168, -10, 1.4], [-38, -198, 18, 1.35], [26, -170, 20, 0.95],
  [76, -138, 0, 0.8], [135, -98, -18, 1.35], [155, -15, 5, 1.5], [131, 65, 32, 1.45],
  [80, 108, 10, 0.85], [32, 143, -18, 1.25], [-30, 165, -20, 1.35], [-97, 143, 3, 1.4],
  [-122, 68, 14, 1.15], [-125, -8, -8, 1],
];

// Smooth curve through the points
function onPath(position) {
  const n = PATH.length;
  const base = Math.floor(position);
  const f = position - base;
  const [a, b, c, d] = [-1, 0, 1, 2].map((o) => PATH[(((base + o) % n) + n) % n]);
  return b.map((v, j) => 0.5 * (
    2 * v + (c[j] - a[j]) * f
    + (2 * a[j] - 5 * v + 4 * c[j] - d[j]) * f * f
    + (3 * v - a[j] - 3 * c[j] + d[j]) * f * f * f
  ));
}

// Each shape returns [x, y, rotateZ, rotateY, scale, opacity].
// i = card number (0-23), t = time, u = stage size, z = card zoom
const SHAPES = [
  // Carousels
  (i, t, u, z) => {
    const a = (i / 24) * TAU + t;
    return [Math.cos(a) * u * 0.55, Math.sin(a) * u * 0.22 - Math.cos(a) * u * 0.08, -6, -Math.cos(a) * 40, (0.7 + Math.sin(a) * 0.3) * z, 1];
  },
  // Rings
  (i, t, u, z) => {
    const outer = i < 14;
    const a = outer ? (i / 14) * TAU + t * 0.6 : ((i - 14) / 10) * TAU - t * 0.6;
    const r = u * (outer ? 0.47 : 0.27);
    return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.64 : 0.46) * z, 1];
  },
  // Grids
  (i, t, u, z) => [((i % 5) - 2) * u * 0.2, (Math.floor(i / 5) - 1.5) * u * 0.24, 0, 0, 0.72 * z, i < 20 ? 1 : 0],
  // Rolls
  (i, t, u, z) => {
    const a = ((i % 12) / 12) * TAU + t;
    const row = i < 12 ? -1 : 1;
    return [Math.sin(a) * u * 0.55, row * u * 0.18 + Math.cos(a) * u * 0.06, 0, Math.sin(a) * 60, (0.65 + Math.cos(a) * 0.2) * z, 0.65 + Math.cos(a) * 0.35];
  },
  // Fields
  (i, t, u, z) => {
    const a = i * 2.399 + t * 0.3;
    const r = Math.sqrt((i + 0.5) / 24) * u * 0.55;
    return [Math.cos(a) * r, Math.sin(a) * r * 0.85, Math.sin(i + t) * 20, 0, (0.45 + (i % 4) * 0.1) * z, 1];
  },
  // Reveals: 5 columns on mobile, 6 on laptop
  (i, t, u, z) => {
    const cols = innerWidth <= 700 ? 5 : 6;
    const col = i % cols;
    const row = Math.floor(i / cols);
    return [(col - (cols - 1) / 2) * u * 0.2, (row - 1.5) * u * 0.24, 0, Math.sin(t * 3 - col * 0.6 - row * 0.4) * 75, 0.72 * z, row < 4 ? 1 : 0];
  },
  // Trails
  (i, t, u, z) => {
    const lag = i * 0.2;
    return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
  },
];

export default function useMotion() {
  const heroCards = useRef([]);
  const listCards = useRef([]);
  const home = useRef(null);
  const title = useRef(null);
  const behind = useRef(null);
  const motion = useRef(null);

  const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
  const modeRef = useRef(-1); // -1 means Auto

  const [paused, setPaused] = useState(pausedRef.current);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState(-1);

  useEffect(() => {
    const state = new Map();
    let t = 0;
    let frameId;
    const N = heroCards.current.length;

    const put = (el, to) => {
      const cur = (state.get(el) || [0, 0, 0, 0, 0, 0]).map((v, i) => mix(v, to[i], 0.1));
      state.set(el, cur);
      const [x, y, z, r, s, o] = cur;
      el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s})`;
      el.style.opacity = o;
      el.style.zIndex = Math.round(s * 10);
    };

    const frame = () => {
      if (!pausedRef.current) t += 0.008;

      const w = innerWidth;
      const h = innerHeight;
      const m = w <= 700;
      const p = progress(home.current);
      const pop = Math.sin(clamp(p / 0.45) * Math.PI);
      const k = ease(clamp((p - 0.45) / 0.4));

      // Header cards
      heroCards.current.forEach((el, i) => {
        let ring;
        if (m) {
          const [x, y, tilt, s] = onPath(i + t * 2.2 + p * 9);
          const R = 1 + pop * 0.45;
          ring = [x * (w / 360) * R, y * (h / 720) * R, tilt, 0, s * (w / 360) * (1 + pop * 0.2), 1];
        } else {
          const a = (i / N) * TAU + t + p * 4;
          const R = 1 + pop * 0.45;
          ring = [Math.cos(a) * w * 0.38 * R, Math.sin(a) * h * 0.34 * R, Math.sin(a + i) * 18, Math.cos(a) * 25, 1 + pop * 0.25, 1];
        }
        const wall = [
          (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
          (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
          -12, 18, 1.05, 1,
        ];
        put(el, ring.map((v, j) => mix(v, wall[j], k)));
      });

      title.current.style.opacity = 1 - clamp((p - 0.3) / 0.2);
      behind.current.style.opacity = k;
      behind.current.style.pointerEvents = k > 0.6 ? 'auto' : 'none';

      // Tech stack animation
      const area = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
      setActive(area);

      const q = modeRef.current < 0 ? area : modeRef.current;
      const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
      let fit = 1;
      if (m && q === 0) fit = 0.72; // smaller Carousels on mobile
      if (!m && area === 0) fit = 0.75; // smaller Web on laptop
      const u = size * fit;
      const z = u / (m ? 420 : 500);
      const cx = m ? 0 : w * 0.23;
      const cy = m ? 65 : -h * 0.04;

      listCards.current.forEach((el, i) => {
        const [x, y, ...rest] = SHAPES[q](i, t, u, z);
        put(el, [x + cx, y + cy, ...rest]);
      });

      frameId = requestAnimationFrame(frame);
    };

    frameId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  };

  const chooseMode = (value) => {
    modeRef.current = value;
    setMode(value);
  };

  const chooseArea = (i) => {
    const el = motion.current;
    chooseMode(-1);
    window.scrollTo({
      top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
      behavior: 'smooth',
    });
  };

  return { heroCards, listCards, home, title, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
}