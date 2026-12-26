// // import { useEffect, useRef, useState } from 'react';
// // import { AREAS } from '../data/areas';
// // import { arcTarget, edge } from './heroArc';

// // const clamp = (v) => Math.max(0, Math.min(1, v));
// // const mix = (a, b, k) => a + (b - a) * k;
// // const ease = (k) => k * k * (3 - 2 * k);
// // const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
// // const TAU = Math.PI * 2;

// // // Mobile header path: [x, y, tilt, size] on a 360 x 720 screen
// // const PATH = [
// //   [-130, -85, -30, 1.25], [-105, -168, -10, 1.4], [-38, -198, 18, 1.35], [26, -170, 20, 0.95],
// //   [76, -138, 0, 0.8], [135, -98, -18, 1.35], [155, -15, 5, 1.5], [131, 65, 32, 1.45],
// //   [80, 108, 10, 0.85], [32, 143, -18, 1.25], [-30, 165, -20, 1.35], [-97, 143, 3, 1.4],
// //   [-122, 68, 14, 1.15], [-125, -8, -8, 1],
// // ];

// // function onPath(position) {
// //   const n = PATH.length;
// //   const base = Math.floor(position);
// //   const f = position - base;
// //   const [a, b, c, d] = [-1, 0, 1, 2].map((o) => PATH[(((base + o) % n) + n) % n]);
// //   return b.map((v, j) => 0.5 * (
// //     2 * v + (c[j] - a[j]) * f
// //     + (2 * a[j] - 5 * v + 4 * c[j] - d[j]) * f * f
// //     + (3 * v - a[j] - 3 * c[j] + d[j]) * f * f * f
// //   ));
// // }

// // // Each shape returns [x, y, rotateZ, rotateY, scale, opacity]
// // const SHAPES = [
// //   // Carousels
// //   (i, t, u, z) => {
// //     const a = (i / 24) * TAU + t;
// //     return [Math.cos(a) * u * 0.55, Math.sin(a) * u * 0.22 - Math.cos(a) * u * 0.08, -6, -Math.cos(a) * 40, (0.7 + Math.sin(a) * 0.3) * z, 1];
// //   },
// //   // Rings
// //   (i, t, u, z) => {
// //     const outer = i < 14;
// //     const a = outer ? (i / 14) * TAU + t * 0.6 : ((i - 14) / 10) * TAU - t * 0.6;
// //     const r = u * (outer ? 0.47 : 0.27);
// //     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.64 : 0.46) * z, 1];
// //   },
// //   // Grids
// //   (i, t, u, z) => [((i % 5) - 2) * u * 0.2, (Math.floor(i / 5) - 1.5) * u * 0.24, 0, 0, 0.72 * z, i < 20 ? 1 : 0],
// //   // Rolls
// //   (i, t, u, z) => {
// //     const a = ((i % 12) / 12) * TAU + t;
// //     const row = i < 12 ? -1 : 1;
// //     return [Math.sin(a) * u * 0.55, row * u * 0.18 + Math.cos(a) * u * 0.06, 0, Math.sin(a) * 60, (0.65 + Math.cos(a) * 0.2) * z, 0.65 + Math.cos(a) * 0.35];
// //   },
// //   // Fields
// //   (i, t, u, z) => {
// //     const a = i * 2.399 + t * 0.3;
// //     const r = Math.sqrt((i + 0.5) / 24) * u * 0.55;
// //     return [Math.cos(a) * r, Math.sin(a) * r * 0.85, Math.sin(i + t) * 20, 0, (0.45 + (i % 4) * 0.1) * z, 1];
// //   },
// //   // Reveals
// //   (i, t, u, z) => {
// //     const cols = innerWidth <= 700 ? 5 : 6;
// //     const col = i % cols;
// //     const row = Math.floor(i / cols);
// //     return [(col - (cols - 1) / 2) * u * 0.2, (row - 1.5) * u * 0.24, 0, Math.sin(t * 3 - col * 0.6 - row * 0.4) * 75, 0.72 * z, row < 4 ? 1 : 0];
// //   },
// //   // Trails
// //   (i, t, u, z) => {
// //     const lag = i * 0.2;
// //     return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
// //   },
// // ];

// // export default function useMotion() {
// //   const heroCards = useRef([]);
// //   const listCards = useRef([]);
// //   const home = useRef(null);
// //   const title = useRef(null);
// //   const know = useRef(null);
// //   const behind = useRef(null);
// //   const motion = useRef(null);

// //   const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
// //   const modeRef = useRef(-1); // -1 means Auto

// //   const [paused, setPaused] = useState(pausedRef.current);
// //   const [active, setActive] = useState(0);
// //   const [mode, setMode] = useState(-1);

// //   useEffect(() => {
// //     const state = new Map();
// //     let t = 0;
// //     let frameId;
// //     const N = heroCards.current.length;

// //     const put = (el, to) => {
// //       const old = state.get(el);
// //       if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) state.set(el, to);
// //       const cur = (state.get(el) || [0, 0, 0, 0, 0, 0]).map((v, i) => mix(v, to[i], 0.1));
// //       state.set(el, cur);
// //       const [x, y, z, r, s, o] = cur;
// //       el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s})`;
// //       el.style.opacity = o;
// //       el.style.zIndex = Math.round(s * 10);
// //     };

// //     const frame = () => {
// //       if (!pausedRef.current) t += 0.008;

// //       const w = innerWidth;
// //       const h = innerHeight;
// //       const m = w <= 700;

// //       // Header: ring -> What I know globe -> Behind the build wall
// //       const p = progress(home.current);
// //       const toGlobe = ease(clamp((p - 0.12) / 0.18));
// //       const toWall = ease(clamp((p - 0.68) / 0.2));

// //       heroCards.current.forEach((el, i) => {
// //         let ring;
// //         if (m) {
// //           const [x, y, tilt, s] = onPath(i + t * 2.2 + p * 9);
// //           ring = [x * (w / 360), y * (h / 660) + 40, tilt, 0, s * (w / 360), 1];
// //         } else {
// //           const a = (i / N) * TAU + t + p * 4;
// //           ring = [Math.cos(a) * w * 0.38, Math.sin(a) * h * 0.34, Math.sin(a + i) * 18, Math.cos(a) * 25, 1, 1];
// //         }

// //         const y = 1 - (2 * (i + 0.5)) / N;
// //         const r = Math.sqrt(1 - y * y);
// //         const turn = i * 2.399 + t * 2 + p * 6;
// //         const x = Math.cos(turn) * r;
// //         const depth = (Math.sin(turn) * r + 1) / 2;
// //         // const R = m ? w * 0.36 : Math.min(w * 0.24, h * 0.3);
// //         // const globe = [x * R, y * R * 0.9 + h * (m ? 0.1 : 0.14), 0, x * 35, (0.6 + depth * 0.55) * (m ? 0.95 : 1), 0.35 + depth * 0.65];

// //         // On laptops, fit the globe into the space below the sentence
// //         const top = know.current.offsetTop + know.current.offsetHeight + 20;
// //         const room = h - 30 - top;
// //         const k = m ? 0.95 : Math.min(1, room / 520);
// //         const Ry = m ? w * 0.324 : room / 2 - 72 * k;
// //         const Rx = m ? w * 0.36 : Math.min(w * 0.24, Ry * 1.5);
// //         const cy = m ? h * 0.1 : top + room / 2 - h / 2;
// //         const globe = [x * Rx, y * Ry + cy, 0, x * 35, (0.6 + depth * 0.55) * k, 0.35 + depth * 0.65];

// //         const wall = [
// //           (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
// //           (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
// //           -12, 18, 1.05, 1,
// //         ];

// //         put(el, ring.map((v, j) => mix(mix(v, globe[j], toGlobe), wall[j], toWall)));
// //       });

// //       title.current.style.opacity = 1 - clamp((p - 0.08) / 0.1);
// //       title.current.style.visibility = p > 0.19 ? 'hidden' : 'visible';   //////////////////////////////////
// //       know.current.style.opacity = clamp((p - 0.2) / 0.1) * (1 - clamp((p - 0.66) / 0.08));
// //       behind.current.style.opacity = toWall;
// //       behind.current.style.pointerEvents = toWall > 0.6 ? 'auto' : 'none';

// //       // Tech stack animation
// //       const area = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
// //       setActive(area);

// //       const q = modeRef.current < 0 ? area : modeRef.current;
// //       const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
// //       let fit = 1;
// //       if (m && q === 0) fit = 0.72;
// //       if (!m && area === 0) fit = 0.75;
// //       const u = size * fit;
// //       const z = u / (m ? 420 : 500);
// //       const cx = m ? 0 : w * 0.23;
// //       const cy = m ? 65 : -h * 0.04;

// //       listCards.current.forEach((el, i) => {
// //         const [x, y, ...rest] = SHAPES[q](i, t, u, z);
// //         put(el, [x + cx, y + cy, ...rest]);
// //       });

// //       frameId = requestAnimationFrame(frame);
// //     };

// //     frameId = requestAnimationFrame(frame);
// //     return () => cancelAnimationFrame(frameId);
// //   }, []);

// //   const togglePause = () => {
// //     pausedRef.current = !pausedRef.current;
// //     setPaused(pausedRef.current);
// //   };

// //   const chooseMode = (value) => {
// //     modeRef.current = value;
// //     setMode(value);
// //   };

// //   const chooseArea = (i) => {
// //     const el = motion.current;
// //     chooseMode(-1);
// //     window.scrollTo({
// //       top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
// //       behavior: 'smooth',
// //     });
// //   };

// //   return { heroCards, listCards, home, title, know, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
// // }








// import { useEffect, useRef, useState } from 'react';
// import { AREAS } from '../data/areas';

// const clamp = (v) => Math.max(0, Math.min(1, v));
// const mix = (a, b, k) => a + (b - a) * k;
// const ease = (k) => k * k * (3 - 2 * k);
// const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
// const TAU = Math.PI * 2;

// // Header card curve on a 1344 x 665 screen: [x, y, tilt]. The end points are off screen.
// const PATH = [
//   [-230, 420, -4], [-70, 450, -8],
//   [75, 398, -6], [200, 478, -5], [326, 518, 4], [456, 558, 7], [599, 543, 0],
//   [743, 553, -7], [878, 538, 5], [1014, 526, -2], [1153, 433, 6], [1300, 398, 0],
//   [1440, 450, 7], [1580, 420, 4],
// ];

// // Returns [x, y, rotateZ, rotateY, scale, opacity], measured from the screen centre
// function arcTarget(i, t, p, w, h) {
//   const n = PATH.length;
//   const q = (((i + 2 - t * 0.65 - p * 3) % n) + n) % n;
//   const k = Math.floor(q);
//   const f = q - k;
//   const a = PATH[k];
//   const b = PATH[(k + 1) % n];
//   const wrap = k === n - 1;
//   const x = wrap ? (f < 0.5 ? a[0] : b[0]) : mix(a[0], b[0], f);
//   const y = wrap ? a[1] : mix(a[1], b[1], f);
//   const tilt = wrap ? a[2] : mix(a[2], b[2], f);

//   if (w <= 700) {
//     const u = w / 440;
//     return [(x - 25) * u * 1.05 - w / 2, h / 2 - 135 + (y - 500) * 0.4, tilt, 0, u * 1.4, 1];
//   }
//   const u = Math.min(w / 1344, h / 665);
//   const px = (x * w) / 1344 - w / 2;
//   return [px, ((y + 36) * h) / 665 - h / 2, tilt, (-px / w) * 36, u * 0.95, 1];
// }

// // Each shape returns [x, y, rotateZ, rotateY, scale, opacity]
// const SHAPES = [
//   // Carousels
//   (i, t, u, z) => {
//     const a = (i / 24) * TAU + t;
//     return [Math.cos(a) * u * 0.55, Math.sin(a) * u * 0.22 - Math.cos(a) * u * 0.08, -6, -Math.cos(a) * 40, (0.7 + Math.sin(a) * 0.3) * z, 1];
//   },
//   // Rings
//   (i, t, u, z) => {
//     const outer = i < 14;
//     const a = outer ? (i / 14) * TAU + t * 0.6 : ((i - 14) / 10) * TAU - t * 0.6;
//     const r = u * (outer ? 0.47 : 0.27);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.64 : 0.46) * z, 1];
//   },
//   // Grids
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
//   (i, t, u, z) => {
//     const cols = innerWidth <= 700 ? 5 : 6;
//     const col = i % cols;
//     const row = Math.floor(i / cols);
//     return [(col - (cols - 1) / 2) * u * 0.2, (row - 1.5) * u * 0.24, 0, Math.sin(t * 3 - col * 0.6 - row * 0.4) * 75, 0.72 * z, row < 4 ? 1 : 0];
//   },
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
//   const know = useRef(null);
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

//     const put = (el, to) => {
//       if (!el) return;
//       let old = state.get(el);
//       // a card that loops round jumps instead of flying across the screen
//       if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
//       const cur = (old || [0, 0, 0, 0, 0, 0]).map((v, i) => mix(v, to[i], 0.1));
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
//       const N = heroCards.current.length;

//       // Header: curve -> What I know globe -> Behind the build wall
//       const p = progress(home.current);
//       const toGlobe = ease(clamp((p - 0.12) / 0.18));
//       const toWall = ease(clamp((p - 0.68) / 0.2));

//       // Space for the globe below the "What I know" text
//       const top = know.current.offsetTop + know.current.offsetHeight + 20;
//       const room = h - 30 - top;
//       const k = m ? 0.95 : Math.min(1, room / 520);
//       const Ry = m ? w * 0.324 : room / 2 - 72 * k;
//       const Rx = m ? w * 0.36 : Math.min(w * 0.24, Ry * 1.5);
//       const globeY = m ? h * 0.1 : top + room / 2 - h / 2;

//       heroCards.current.forEach((el, i) => {
//         if (!el) return;
//         const arc = arcTarget(i, t, p, w, h);
//         const streak = clamp((Math.abs(arc[0] / w) * 2 - 0.55) / 0.4) * (1 - toGlobe);
//         el.style.setProperty('--e', streak);
//         el.classList.toggle('lead', arc[0] < 0);

//         const y = 1 - (2 * (i + 0.5)) / N;
//         const r = Math.sqrt(1 - y * y);
//         const turn = i * 2.399 + t * 2 + p * 6;
//         const x = Math.cos(turn) * r;
//         const depth = (Math.sin(turn) * r + 1) / 2;
//         const globe = [x * Rx, y * Ry + globeY, 0, x * 35, (0.6 + depth * 0.55) * k, 0.35 + depth * 0.65];

//         const wall = [
//           (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
//           (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
//           -12, 18, 1.05, 1,
//         ];

//         put(el, arc.map((v, j) => mix(mix(v, globe[j], toGlobe), wall[j], toWall)));
//       });

//       title.current.style.opacity = 1 - clamp((p - 0.08) / 0.1);
//       title.current.style.visibility = p > 0.19 ? 'hidden' : 'visible';
//       know.current.style.opacity = clamp((p - 0.2) / 0.1) * (1 - clamp((p - 0.66) / 0.08));
//       behind.current.style.opacity = toWall;
//       behind.current.style.pointerEvents = toWall > 0.6 ? 'auto' : 'none';

//       // Tech stack animation
//       const area = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       setActive(area);

//       const q = modeRef.current < 0 ? area : modeRef.current;
//       const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
//       let fit = 1;
//       if (m && q === 0) fit = 0.72;
//       if (!m && area === 0) fit = 0.75;
//       const u = size * fit;
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       const cy = m ? 65 : -h * 0.04;

//       listCards.current.forEach((el, i) => {
//         const [x, y, ...rest] = SHAPES[q % SHAPES.length](i, t, u, z);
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

//   return { heroCards, listCards, home, title, know, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
// }




// import { useEffect, useRef, useState } from 'react';
// import { AREAS } from '../data/areas';

// const clamp = (v) => Math.max(0, Math.min(1, v));
// const mix = (a, b, k) => a + (b - a) * k;
// const ease = (k) => k * k * (3 - 2 * k);
// const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
// const TAU = Math.PI * 2;

// // Header card curve on a 1344 x 665 screen: [x, y, tilt]. The end points are off screen.
// const PATH = [
//   [-230, 420, -4], [-70, 450, -8],
//   [75, 398, -6], [200, 478, -5], [326, 518, 4], [456, 558, 7], [599, 543, 0],
//   [743, 553, -7], [878, 538, 5], [1014, 526, -2], [1153, 433, 6], [1300, 398, 0],
//   [1440, 450, 7], [1580, 420, 4],
// ];

// // Returns [x, y, rotateZ, rotateY, scale, opacity], measured from the screen centre
// function arcTarget(i, t, p, w, h) {
//   const n = PATH.length;
//   const q = (((i + 2 + t * 0.65 + p * 3) % n) + n) % n;
//   const k = Math.floor(q);
//   const f = q - k;
//   const a = PATH[k];
//   const b = PATH[(k + 1) % n];
//   const wrap = k === n - 1;
//   const x = wrap ? (f < 0.5 ? a[0] : b[0]) : mix(a[0], b[0], f);
//   const y = wrap ? a[1] : mix(a[1], b[1], f);
//   const tilt = wrap ? a[2] : mix(a[2], b[2], f);

//   if (w <= 700) {
//     const u = w / 440;
//     return [(x - 25) * u * 1.05 - w / 2, h / 2 - 135 + (y - 500) * 0.4, tilt, 0, u * 1.4, 1];
//   }
//   const u = Math.min(w / 1344, h / 665);
//   const px = (x * w) / 1344 - w / 2;
//   return [px, ((y + 36) * h) / 665 - h / 2, tilt, (-px / w) * 62, u * (0.93 + Math.abs(px / w) * 0.22), 1];
// }

// // Each shape returns [x, y, rotateZ, rotateY, scale, opacity]
// const SHAPES = [
//   // Carousels
//   (i, t, u, z) => {
//     const a = (i / 24) * TAU + t;
//     return [Math.cos(a) * u * 0.55, Math.sin(a) * u * 0.22 - Math.cos(a) * u * 0.08, -6, -Math.cos(a) * 40, (0.7 + Math.sin(a) * 0.3) * z, 1];
//   },
//   // Rings
//   (i, t, u, z) => {
//     const outer = i < 14;
//     const a = outer ? (i / 14) * TAU + t * 0.6 : ((i - 14) / 10) * TAU - t * 0.6;
//     const r = u * (outer ? 0.47 : 0.27);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.64 : 0.46) * z, 1];
//   },
//   // Grids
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
//   (i, t, u, z) => {
//     const cols = innerWidth <= 700 ? 5 : 6;
//     const col = i % cols;
//     const row = Math.floor(i / cols);
//     return [(col - (cols - 1) / 2) * u * 0.2, (row - 1.5) * u * 0.24, 0, Math.sin(t * 3 - col * 0.6 - row * 0.4) * 75, 0.72 * z, row < 4 ? 1 : 0];
//   },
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
//   const know = useRef(null);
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

//     const put = (el, to) => {
//       if (!el) return;
//       let old = state.get(el);
//       // a card that loops round jumps instead of flying across the screen
//       if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
//       const cur = (old || [0, 0, 0, 0, 0, 0]).map((v, i) => mix(v, to[i], 0.1));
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
//       const N = heroCards.current.length;

//       // Header: curve -> What I know globe -> Behind the build wall
//       const p = progress(home.current);
//       const toGlobe = ease(clamp((p - 0.12) / 0.18));
//       const toWall = ease(clamp((p - 0.68) / 0.2));

//       // Space for the globe below the "What I know" text
//       const top = know.current.offsetTop + know.current.offsetHeight + 20;
//       const room = h - 30 - top;
//       const k = m ? 0.95 : Math.min(1, room / 520);
//       const Ry = m ? w * 0.324 : room / 2 - 72 * k;
//       const Rx = m ? w * 0.36 : Math.min(w * 0.24, Ry * 1.5);
//       const globeY = m ? h * 0.1 : top + room / 2 - h / 2;

//       heroCards.current.forEach((el, i) => {
//         if (!el) return;
//         const arc = arcTarget(i, t, p, w, h);
//         // coloured blur: while appearing (left), at the bottom centre and while leaving (right)
//         const side = (arc[0] / w) * 2;
//         const entering = clamp((-side - 0.5) / 0.4);
//         const centre = clamp(1 - Math.abs(side) / 0.3);
//         const leaving = clamp((side - 0.5) / 0.4);
//         const calm = (1 - toGlobe) * (1 - toWall);
//         el.style.setProperty('--e', (Math.max(entering, centre, leaving) * calm).toFixed(3));
//         el.style.setProperty('--side', (clamp((side + 1) / 2) * 2 - 1) * calm);

//         const y = 1 - (2 * (i + 0.5)) / N;
//         const r = Math.sqrt(1 - y * y);
//         const turn = i * 2.399 + t * 2 + p * 6;
//         const x = Math.cos(turn) * r;
//         const depth = (Math.sin(turn) * r + 1) / 2;
//         const globe = [x * Rx, y * Ry + globeY, 0, x * 35, (0.6 + depth * 0.55) * k, 0.35 + depth * 0.65];

//         const wall = [
//           (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
//           (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
//           -12, 18, 1.05, 1,
//         ];

//         put(el, arc.map((v, j) => mix(mix(v, globe[j], toGlobe), wall[j], toWall)));
//       });

//       title.current.style.opacity = 1 - clamp((p - 0.08) / 0.1);
//       title.current.style.visibility = p > 0.19 ? 'hidden' : 'visible';
//       know.current.style.opacity = clamp((p - 0.2) / 0.1) * (1 - clamp((p - 0.66) / 0.08));
//       behind.current.style.opacity = toWall;
//       behind.current.style.pointerEvents = toWall > 0.6 ? 'auto' : 'none';

//       // Tech stack animation
//       const area = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       setActive(area);

//       const q = modeRef.current < 0 ? area : modeRef.current;
//       const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
//       let fit = 1;
//       if (m && q === 0) fit = 0.72;
//       if (!m && area === 0) fit = 0.75;
//       const u = size * fit;
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       const cy = m ? 65 : -h * 0.04;

//       listCards.current.forEach((el, i) => {
//         const [x, y, ...rest] = SHAPES[q % SHAPES.length](i, t, u, z);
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

//   return { heroCards, listCards, home, title, know, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
// }
















// import { useEffect, useRef, useState } from 'react';
// import { AREAS } from '../data/areas';

// const clamp = (v) => Math.max(0, Math.min(1, v));
// const mix = (a, b, k) => a + (b - a) * k;
// const ease = (k) => k * k * (3 - 2 * k);
// const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
// const TAU = Math.PI * 2;

// // Header card curve on a 1344 x 665 screen: [x, y, tilt]. The end points are off screen.
// const PATH = [
//   [-230, 420, -4], [-70, 450, -8],
//   [75, 398, -6], [200, 478, -5], [326, 518, 4], [456, 558, 7], [599, 543, 0],
//   [743, 553, -7], [878, 538, 5], [1014, 526, -2], [1153, 433, 6], [1300, 398, 0],
//   [1440, 450, 7], [1580, 420, 4],
// ];

// // Returns [x, y, rotateZ, rotateY, scale, opacity], measured from the screen centre
// function arcTarget(i, t, p, w, h) {
//   const n = PATH.length;
//   const q = (((i + 2 + t * 0.65 + p * 3) % n) + n) % n;
//   const k = Math.floor(q);
//   const f = q - k;
//   const a = PATH[k];
//   const b = PATH[(k + 1) % n];
//   const wrap = k === n - 1;
//   const x = wrap ? (f < 0.5 ? a[0] : b[0]) : mix(a[0], b[0], f);
//   const y = wrap ? a[1] : mix(a[1], b[1], f);
//   const tilt = wrap ? a[2] : mix(a[2], b[2], f);

//   if (w <= 700) {
//     const u = w / 440;
//     return [(x - 25) * u * 1.05 - w / 2, h / 2 - 135 + (y - 500) * 0.4, tilt, 0, u * 1.4, 1];
//   }
//   const u = Math.min(w / 1344, h / 665);
//   const px = (x * w) / 1344 - w / 2;
//   return [px, ((y + 36) * h) / 665 - h / 2, tilt, (-px / w) * 62, u * (0.93 + Math.abs(px / w) * 0.22), 1];
// }

// // Each shape returns [x, y, rotateZ, rotateY, scale, opacity]
// const SHAPES = [
//   // Carousels
//   (i, t, u, z) => {
//     const a = (i / 24) * TAU + t;
//     return [Math.cos(a) * u * 0.55, Math.sin(a) * u * 0.22 - Math.cos(a) * u * 0.08, -6, -Math.cos(a) * 40, (0.7 + Math.sin(a) * 0.3) * z, 1];
//   },
//   // Rings
//   (i, t, u, z) => {
//     const outer = i < 14;
//     const a = outer ? (i / 14) * TAU + t * 0.6 : ((i - 14) / 10) * TAU - t * 0.6;
//     const r = u * (outer ? 0.47 : 0.27);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.64 : 0.46) * z, 1];
//   },
//   // Grids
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
//   (i, t, u, z) => {
//     const cols = innerWidth <= 700 ? 5 : 6;
//     const col = i % cols;
//     const row = Math.floor(i / cols);
//     return [(col - (cols - 1) / 2) * u * 0.2, (row - 1.5) * u * 0.24, 0, Math.sin(t * 3 - col * 0.6 - row * 0.4) * 75, 0.72 * z, row < 4 ? 1 : 0];
//   },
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
//   const know = useRef(null);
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
//     const springs = []; // one stretch spring for each header card

//     const put = (el, to, stretch = 0) => {
//       if (!el) return;
//       let old = state.get(el);
//       // a card that loops round jumps instead of flying across the screen
//       if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
//       const cur = (old || [0, 0, 0, 0, 0, 0]).map((v, i) => mix(v, to[i], 0.1));
//       state.set(el, cur);
//       const [x, y, z, r, s, o] = cur;
//       el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s}) scale(${1 - stretch * 0.14},${1 + stretch * 0.3}) skewY(${stretch * -5}deg)`;
//       el.style.opacity = o;
//       el.style.zIndex = Math.round(s * 10);
//     };

//     const frame = () => {
//       if (!pausedRef.current) t += 0.008;

//       const w = innerWidth;
//       const h = innerHeight;
//       const m = w <= 700;
//       const N = heroCards.current.length;

//       // Header: curve -> What I know globe -> Behind the build wall
//       const p = progress(home.current);
//       const toGlobe = ease(clamp((p - 0.12) / 0.18));
//       const toWall = ease(clamp((p - 0.68) / 0.2));

//       // Space for the globe below the "What I know" text
//       const top = know.current.offsetTop + know.current.offsetHeight + 20;
//       const room = h - 30 - top;
//       const k = m ? 0.95 : Math.min(1, room / 520);
//       const Ry = m ? w * 0.324 : room / 2 - 72 * k;
//       const Rx = m ? w * 0.36 : Math.min(w * 0.24, Ry * 1.5);
//       const globeY = m ? h * 0.1 : top + room / 2 - h / 2;

//       heroCards.current.forEach((el, i) => {
//         if (!el) return;
//         const arc = arcTarget(i, t, p, w, h);
//         // coloured blur: while appearing (left), at the bottom centre and while leaving (right)
//         const side = (arc[0] / w) * 2;
//         const entering = clamp((-side - 0.6) / 0.3);
//         const centre = clamp(1 - Math.abs(side) / 0.24);
//         const leaving = clamp((side - 0.6) / 0.3);
//         const calm = (1 - toGlobe) * (1 - toWall);
//         const hit = Math.max(entering, centre, leaving) * calm;
//         // elastic: stretches during a hit, wobbles once, then moves normally
//         const spring = springs[i] || (springs[i] = { value: 0, speed: 0 });
//         spring.speed = (spring.speed + (hit - spring.value) * 0.14) * 0.8;
//         spring.value += spring.speed;
//         el.style.setProperty('--e', hit.toFixed(3));
//         el.style.setProperty('--side', (clamp((side + 1) / 2) * 2 - 1) * calm);

//         const y = 1 - (2 * (i + 0.5)) / N;
//         const r = Math.sqrt(1 - y * y);
//         const turn = i * 2.399 + t * 2 + p * 6;
//         const x = Math.cos(turn) * r;
//         const depth = (Math.sin(turn) * r + 1) / 2;
//         const globe = [x * Rx, y * Ry + globeY, 0, x * 35, (0.6 + depth * 0.55) * k, 0.35 + depth * 0.65];

//         const wall = [
//           (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
//           (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
//           -12, 18, 1.05, 1,
//         ];

//         put(el, arc.map((v, j) => mix(mix(v, globe[j], toGlobe), wall[j], toWall)), spring.value * calm);
//       });

//       title.current.style.opacity = 1 - clamp((p - 0.08) / 0.1);
//       title.current.style.visibility = p > 0.19 ? 'hidden' : 'visible';
//       know.current.style.opacity = clamp((p - 0.2) / 0.1) * (1 - clamp((p - 0.66) / 0.08));
//       behind.current.style.opacity = toWall;
//       behind.current.style.pointerEvents = toWall > 0.6 ? 'auto' : 'none';

//       // Tech stack animation
//       const area = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       setActive(area);

//       const q = modeRef.current < 0 ? area : modeRef.current;
//       const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
//       let fit = 1;
//       if (m && q === 0) fit = 0.72;
//       if (!m && area === 0) fit = 0.75;
//       const u = size * fit;
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       const cy = m ? 65 : -h * 0.04;

//       listCards.current.forEach((el, i) => {
//         const [x, y, ...rest] = SHAPES[q % SHAPES.length](i, t, u, z);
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

//   return { heroCards, listCards, home, title, know, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
// }

















// import { useEffect, useRef, useState } from 'react';
// import { AREAS } from '../data/areas';

// const clamp = (v) => Math.max(0, Math.min(1, v));
// const mix = (a, b, k) => a + (b - a) * k;
// const ease = (k) => k * k * (3 - 2 * k);
// const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
// const TAU = Math.PI * 2;

// // Header card curve on a 1344 x 665 screen: [x, y, tilt]. The end points are off screen.


// const PATH = [
//   [-230, 420, -4], [-70, 450, -8],
//   [75, 398, -6], [200, 478, -5], [326, 518, 4], [456, 558, 7], [599, 543, 0],
//   [743, 553, -7], [878, 538, 5], [1014, 526, -2], [1153, 433, 6], [1300, 398, 0],
//   [1440, 450, 7], [1580, 420, 4],
// ];


// // Returns [x, y, rotateZ, rotateY, scale, opacity], measured from the screen centre
// function arcTarget(i, t, p, w, h) {
//   const n = PATH.length;
//   const q = (((i + 2 + t * 0.65 + p * 3) % n) + n) % n;
//   const k = Math.floor(q);
//   const f = q - k;
//   const a = PATH[k];
//   const b = PATH[(k + 1) % n];
//   const wrap = k === n - 1;
//   const x = wrap ? (f < 0.5 ? a[0] : b[0]) : mix(a[0], b[0], f);
//   const y = wrap ? a[1] : mix(a[1], b[1], f);
//   const tilt = wrap ? a[2] : mix(a[2], b[2], f);

//   if (w <= 700) {
//     const u = w / 440;
//     return [(x - 25) * u * 1.05 - w / 2, h / 2 - 135 + (y - 500) * 0.4, tilt, 0, u * 1.4, 1];
//   }
//   const u = Math.min(w / 1344, h / 665);
//   const px = (x * w) / 1344 - w / 2;
//   return [px, ((y + 36) * h) / 665 - h / 2, tilt, (-px / w) * 62, u * (0.93 + Math.abs(px / w) * 0.22), 1];
// }

// // Each shape returns [x, y, rotateZ, rotateY, scale, opacity]
// const SHAPES = [
//   // Carousels
//   (i, t, u, z) => {
//     const a = (i / 24) * TAU + t;
//     return [Math.cos(a) * u * 0.55, Math.sin(a) * u * 0.22 - Math.cos(a) * u * 0.08, -6, -Math.cos(a) * 40, (0.7 + Math.sin(a) * 0.3) * z, 1];
//   },
//   // Rings
//   (i, t, u, z) => {
//     const outer = i < 14;
//     const a = outer ? (i / 14) * TAU + t * 0.6 : ((i - 14) / 10) * TAU - t * 0.6;
//     const r = u * (outer ? 0.47 : 0.27);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.64 : 0.46) * z, 1];
//   },
//   // Grids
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
//   (i, t, u, z) => {
//     const cols = innerWidth <= 700 ? 5 : 6;
//     const col = i % cols;
//     const row = Math.floor(i / cols);
//     return [(col - (cols - 1) / 2) * u * 0.2, (row - 1.5) * u * 0.24, 0, Math.sin(t * 3 - col * 0.6 - row * 0.4) * 75, 0.72 * z, row < 4 ? 1 : 0];
//   },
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
//   const know = useRef(null);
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
//     let last = performance.now();
//     let blend = 0.1;
//     const shown = new Map(); // last --e value written to each card
//     const springs = []; // one stretch spring for each header card

//     const put = (el, to, stretch = 0) => {
//       if (!el) return;
//       let old = state.get(el);
//       // a card that loops round jumps instead of flying across the screen
//       if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
//       const cur = (old || to).map((v, i) => mix(v, to[i], blend));
//       state.set(el, cur);
//       const [x, y, z, r, s, o] = cur;
//       el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s}) scale(${1 - stretch * 0.14},${1 + stretch * 0.3}) skewY(${stretch * -5}deg)`;
//       el.style.opacity = o;
//       el.style.zIndex = Math.round(s * 10);
//     };

//     const frame = (now = performance.now()) => {
//       // wait while the intro plays, so its animation stays smooth
//       if (state.size && document.querySelector('[data-intro]')) {
//         frameId = requestAnimationFrame(frame);
//         return;
//       }

//       // same speed even when the browser drops frames
//       const dt = Math.min(3, Math.max(0, (now - last) / 16.7));
//       last = now;
//       blend = 1 - 0.9 ** dt;
//       if (!pausedRef.current) t += 0.008 * dt;
//       // skip sections that are not on screen
//       const onScreen = (el) => {
//         const r = el.getBoundingClientRect();
//         return r.bottom > 0 && r.top < innerHeight;
//       };
//       const heroOn = !state.size || onScreen(home.current);
//       const stackOn = onScreen(motion.current);

//       const w = innerWidth;
//       const h = innerHeight;
//       const m = w <= 700;
//       const N = heroCards.current.length;

//       // Header: curve -> What I know globe -> Behind the build wall
//       const p = progress(home.current);
//       const toGlobe = ease(clamp((p - 0.12) / 0.18));
//       const toWall = ease(clamp((p - 0.68) / 0.2));

//       // Space for the globe below the "What I know" text
//       const top = know.current.offsetTop + know.current.offsetHeight + 20;
//       const room = h - 30 - top;
//       const k = m ? 0.95 : Math.min(1, room / 520);
//       const Ry = m ? w * 0.324 : room / 2 - 72 * k;
//       const Rx = m ? w * 0.36 : Math.min(w * 0.24, Ry * 1.5);
//       const globeY = m ? h * 0.1 : top + room / 2 - h / 2;

//       heroCards.current.forEach((el, i) => {
//         if (!el || !heroOn) return;
//         const arc = arcTarget(i, t, p, w, h);
//         // coloured blur: while appearing (left), at the bottom centre and while leaving (right)
//         const side = (arc[0] / w) * 2;
//         const entering = clamp((-side - 0.6) / 0.3);
//         const centre = clamp(1 - Math.abs(side) / 0.24);
//         const leaving = clamp((side - 0.6) / 0.3);
//         const calm = (1 - toGlobe) * (1 - toWall);
//         const hit = Math.max(entering, centre, leaving) * calm;
//         // elastic: stretches during a hit, wobbles once, then moves normally
//         const spring = springs[i] || (springs[i] = { value: 0, speed: 0 });
//         spring.speed = (spring.speed + (hit - spring.value) * 0.14) * 0.8;
//         spring.value += spring.speed;
//         const e = hit.toFixed(1);
//         if (shown.get(el) !== e) {
//           el.style.setProperty('--e', e);
//           shown.set(el, e);
//         }

//         const y = 1 - (2 * (i + 0.5)) / N;
//         const r = Math.sqrt(1 - y * y);
//         const turn = i * 2.399 + t * 2 + p * 6;
//         const x = Math.cos(turn) * r;
//         const depth = (Math.sin(turn) * r + 1) / 2;
//         const globe = [x * Rx, y * Ry + globeY, 0, x * 35, (0.6 + depth * 0.55) * k, 0.35 + depth * 0.65];

//         const wall = [
//           (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
//           (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
//           -12, 18, 1.05, 1,
//         ];

//         put(el, arc.map((v, j) => mix(mix(v, globe[j], toGlobe), wall[j], toWall)), spring.value * calm);
//       });

//       title.current.style.opacity = 1 - clamp((p - 0.08) / 0.1);
//       title.current.style.visibility = p > 0.19 ? 'hidden' : 'visible';
//       know.current.style.opacity = clamp((p - 0.2) / 0.1) * (1 - clamp((p - 0.66) / 0.08));
//       behind.current.style.opacity = toWall;
//       behind.current.style.pointerEvents = toWall > 0.6 ? 'auto' : 'none';

//       // Tech stack animation
//       const area = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       setActive(area);

//       const q = modeRef.current < 0 ? area : modeRef.current;
//       const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
//       let fit = 1;
//       if (m && q === 0) fit = 0.72;
//       if (!m && area === 0) fit = 0.75;
//       const u = size * fit;
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       const cy = m ? 65 : -h * 0.04;

//       listCards.current.forEach((el, i) => {
//         if (!stackOn) return;
//         const [x, y, ...rest] = SHAPES[q % SHAPES.length](i, t, u, z);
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

//   return { heroCards, listCards, home, title, know, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
// }



















import { useEffect, useRef, useState } from 'react';
import { AREAS } from '../data/areas';

const clamp = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, k) => a + (b - a) * k;
const ease = (k) => k * k * (3 - 2 * k);
const progress = (el) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
const TAU = Math.PI * 2;

// Header card curve on a 1344 x 665 screen: [x, y, tilt]. The end points are off screen.
const PATH = [
  [-230, 420, -4], [-70, 450, -8],
  [75, 398, -6], [200, 478, -5], [326, 518, 4], [456, 558, 7], [599, 543, 0],
  [743, 553, -7], [878, 538, 5], [1014, 526, -2], [1153, 433, 6], [1300, 398, 0],
  [1440, 450, 7], [1580, 420, 4],
];

// Returns [x, y, rotateZ, rotateY, scale, opacity], measured from the screen centre
function arcTarget(i, t, p, w, h) {
  const n = PATH.length;
  const q = (((i + 2 + t * 0.65 + p * 3) % n) + n) % n;
  const k = Math.floor(q);
  const f = q - k;
  const a = PATH[k];
  const b = PATH[(k + 1) % n];
  const wrap = k === n - 1;
  const x = wrap ? (f < 0.5 ? a[0] : b[0]) : mix(a[0], b[0], f);
  const y = wrap ? a[1] : mix(a[1], b[1], f);
  const tilt = wrap ? a[2] : mix(a[2], b[2], f);

  if (w <= 700) {
    const u = w / 440;
    return [(x - 25) * u * 1.05 - w / 2, h / 2 - 135 + (y - 500) * 0.4, tilt, 0, u * 1.4, 1];
  }
  const u = Math.min(w / 1344, h / 665);
  const px = (x * w) / 1344 - w / 2;
  return [px, ((y + 36) * h) / 665 - h / 2, tilt, (-px / w) * 62, u * (0.93 + Math.abs(px / w) * 0.22), 1];
}

// Each shape returns [x, y, rotateZ, rotateY, scale, opacity]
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
  // Reveals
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
  const know = useRef(null);
  const behind = useRef(null);
  const motion = useRef(null);

  const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
  const modeRef = useRef(-1); // -1 means Auto
  const jumpRef = useRef({ area: 0, until: 0 }); // list chosen by click

  const [paused, setPaused] = useState(pausedRef.current);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState(-1);

  useEffect(() => {
    const state = new Map();
    let t = 0;
    let frameId;
    let last = performance.now();
    let blend = 0.1;
    const shown = new Map(); // last --e value written to each card
    const springs = []; // one stretch spring for each header card

    const put = (el, to, stretch = 0) => {
      if (!el) return;
      let old = state.get(el);
      // a card that loops round jumps instead of flying across the screen
      if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
      const cur = (old || to).map((v, i) => mix(v, to[i], blend));
      state.set(el, cur);
      const [x, y, z, r, s, o] = cur;
      el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s}) scale(${1 - stretch * 0.14},${1 + stretch * 0.3}) skewY(${stretch * -5}deg)`;
      el.style.opacity = o;
      el.style.zIndex = Math.round(s * 10);
    };

    const frame = (now = performance.now()) => {
      // wait while the intro plays, so its animation stays smooth
      if (state.size && document.querySelector('[data-intro]')) {
        frameId = requestAnimationFrame(frame);
        return;
      }

      // same speed even when the browser drops frames
      const dt = Math.min(3, Math.max(0, (now - last) / 16.7));
      last = now;
      blend = 1 - 0.9 ** dt;
      if (!pausedRef.current) t += 0.008 * dt;
      // skip sections that are not on screen
      const onScreen = (el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < innerHeight;
      };
      const heroOn = !state.size || onScreen(home.current);
      const stackOn = onScreen(motion.current);

      const w = innerWidth;
      const h = innerHeight;
      const m = w <= 700;
      const N = heroCards.current.length;

      // Header: curve -> What I know globe -> Behind the build wall
      const p = progress(home.current);
      const toGlobe = ease(clamp((p - 0.12) / 0.18));
      const toWall = ease(clamp((p - 0.68) / 0.2));

      // Space for the globe below the "What I know" text
      const top = know.current.offsetTop + know.current.offsetHeight + 20;
      const room = h - 30 - top;
      const k = m ? 0.95 : Math.min(1, room / 520);
      const Ry = m ? w * 0.324 : room / 2 - 72 * k;
      const Rx = m ? w * 0.36 : Math.min(w * 0.24, Ry * 1.5);
      const globeY = m ? h * 0.1 : top + room / 2 - h / 2;

      heroCards.current.forEach((el, i) => {
        if (!el || !heroOn) return;
        const arc = arcTarget(i, t, p, w, h);
        // coloured blur: while appearing (left), at the bottom centre and while leaving (right)
        const side = (arc[0] / w) * 2;
        const entering = clamp((-side - 0.6) / 0.3);
        const centre = clamp(1 - Math.abs(side) / 0.24);
        const leaving = clamp((side - 0.6) / 0.3);
        const calm = (1 - toGlobe) * (1 - toWall);
        const hit = Math.max(entering, centre, leaving) * calm;
        // elastic: stretches during a hit, wobbles once, then moves normally
        const spring = springs[i] || (springs[i] = { value: 0, speed: 0 });
        spring.speed = (spring.speed + (hit - spring.value) * 0.14) * 0.8;
        spring.value += spring.speed;
        const e = hit.toFixed(1);
        if (shown.get(el) !== e) {
          el.style.setProperty('--e', e);
          shown.set(el, e);
        }

        const y = 1 - (2 * (i + 0.5)) / N;
        const r = Math.sqrt(1 - y * y);
        const turn = i * 2.399 + t * 2 + p * 6;
        const x = Math.cos(turn) * r;
        const depth = (Math.sin(turn) * r + 1) / 2;
        const globe = [x * Rx, y * Ry + globeY, 0, x * 35, (0.6 + depth * 0.55) * k, 0.35 + depth * 0.65];

        const wall = [
          (m ? 0 : -w * 0.25) + ((i % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(i / 4) % 2) * 30,
          (Math.floor(i / 4) - 1.5) * (m ? 90 : 146) - (i % 4) * 24 - (m ? h * 0.14 : 0),
          -12, 18, 1.05, 1,
        ];

        put(el, arc.map((v, j) => mix(mix(v, globe[j], toGlobe), wall[j], toWall)), spring.value * calm);
      });

      title.current.style.opacity = 1 - clamp((p - 0.08) / 0.1);
      title.current.style.visibility = p > 0.19 ? 'hidden' : 'visible';
      know.current.style.opacity = clamp((p - 0.2) / 0.1) * (1 - clamp((p - 0.66) / 0.08));
      behind.current.style.opacity = toWall;
      behind.current.style.pointerEvents = toWall > 0.6 ? 'auto' : 'none';

      // Tech stack animation
      const scrolled = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
      const area = now < jumpRef.current.until ? jumpRef.current.area : scrolled;
      setActive(area);

      const q = modeRef.current < 0 ? area : modeRef.current;
      const size = m ? Math.min(w * 0.95, h * 0.45) : Math.min(w * 0.42, h * 0.64);
      let fit = 1;
      if (m && q === 0) fit = 0.72;
      if (!m && area === 0) fit = 0.75;
      const u = size * fit;
      const z = u / (m ? 420 : 500);
      const cx = m ? 0 : w * 0.23;
      const cy = m ? 65 : -h * 0.04;

      listCards.current.forEach((el, i) => {
        if (!stackOn) return;
        const [x, y, ...rest] = SHAPES[q % SHAPES.length](i, t, u, z);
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
    jumpRef.current = { area: i, until: performance.now() + 900 };
    window.scrollTo({
      top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
      behavior: 'smooth',
    });
  };

  return { heroCards, listCards, home, title, know, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
}