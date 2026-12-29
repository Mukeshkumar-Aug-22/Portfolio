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
//   const jumpRef = useRef({ area: 0, until: 0 }); // list chosen by click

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
//       const scrolled = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       const area = now < jumpRef.current.until ? jumpRef.current.area : scrolled;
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
//     jumpRef.current = { area: i, until: performance.now() + 900 };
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
//     const r = u * (outer ? 0.39 : 0.235);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.8 : 0.65) * z, 1];
//   },
//   // Grids with a wave
//   (i, t, u, z) => {
//     const col = i % 5;
//     const row = Math.floor(i / 5);
//     const wave = Math.sin(t * 4 - col * 0.9 - row * 0.5);
//     return [(col - 2) * u * 0.2, (row - 1.5) * u * 0.23 + wave * u * 0.04, 0, wave * 30, (0.79 + wave * 0.06) * z, i < 20 ? 1 : 0];
//   },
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
//     // Reveals: a deck that drops its top card
//   // Reveals: the top card drops, the next one appears, then it drops too
//   (i, t, u, z) => {
//     const step = t * 1.8;
//     const place = (i - (Math.floor(step) % 24) + 24) % 24; // 0 is the top card
//     const raw = place === 0 ? clamp((step % 1 - 0.4) / 0.6) : 0;
//     const fall = raw * raw;                                // starts slow, then speeds up
//     const depth = Math.min(place, 5);
//     return [
//       -depth * u * 0.012 + fall * u * 0.1,
//       fall * u * 0.6,
//       -depth * 1.2 + fall * 25,
//       0,
//       (2.2 - depth * 0.03) * z,
//       place === 0 ? 1 - raw * raw * raw : place < 6 ? 1 : 0,
//       place === 0 ? 11 : 10 - depth,                       // stacking order
//     ];
//   },
//   // Trails
//   (i, t, u, z) => {
//     const lag = i * 0.2;
//     return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
//   },
// ];

// const AUTO = [0, 1, 2, 3, 5, 4]; // motion for each list; UI & Styling uses Reveals

// export default function useMotion() {
//   const heroCards = useRef([]);
//   const listCards = useRef([]);
//   const home = useRef(null);
//   const title = useRef(null);
//   const know = useRef(null);
//   const behind = useRef(null);
//   const motion = useRef(null);

//   const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
//   const modesRef = useRef({}); // motion chosen for each list
//   const activeRef = useRef(0);
//   const jumpRef = useRef({ area: 0, until: 0 }); // list chosen by click

//   const [paused, setPaused] = useState(pausedRef.current);
//   const [active, setActive] = useState(0);
//   const [modes, setModes] = useState({});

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
//       const scrolled = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       const area = now < jumpRef.current.until ? jumpRef.current.area : scrolled;
//       activeRef.current = area;
//       setActive(area);

//       const q = modesRef.current[area] ?? AUTO[area]; // Auto follows the list
//       // const size = m ? Math.min(w * 0.92, h * 0.4) : Math.min(w * 0.42, h * 0.6);
//       const size = m ? Math.min(w * 0.92, h * 0.4) : Math.min(w * 0.36, h * 0.5);
//       const u = size * (q === 0 ? 0.8 : 1);
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       // const cy = m ? 55 : -h * 0.11;
//       const cy = m ? 55 : -h * 0.07;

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

//   // value -1 means Auto
//   const chooseMode = (value) => {
//     if (value < 0) delete modesRef.current[activeRef.current];
//     else modesRef.current[activeRef.current] = value;
//     setModes({ ...modesRef.current });
//   };

//   const chooseArea = (i) => {
//     const el = motion.current;
//     jumpRef.current = { area: i, until: performance.now() + 900 };
//     window.scrollTo({
//       top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
//       behavior: 'smooth',
//     });
//   };

//   const mode = modes[active] ?? -1;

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
//     const r = u * (outer ? 0.39 : 0.235);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.8 : 0.65) * z, 1];
//   },
//   // Grids with a wave
//   (i, t, u, z) => {
//     const col = i % 5;
//     const row = Math.floor(i / 5);
//     const wave = Math.sin(t * 4 - col * 0.9 - row * 0.5);
//     return [(col - 2) * u * 0.2, (row - 1.5) * u * 0.23 + wave * u * 0.04, 0, wave * 30, (0.79 + wave * 0.06) * z, i < 20 ? 1 : 0];
//   },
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
//   // Reveals: the card on top drops, the next one is shown, then it drops too
//   (i, t, u, z) => {
//     const step = t * 1.8;
//     const place = (((i - Math.floor(step)) % 24) + 24) % 24; // 0 is the card on top
//     const raw = place === 0 ? clamp((step % 1 - 0.4) / 0.6) : 0;
//     const fall = raw * raw; // starts slow, then speeds up
//     const depth = Math.min(place, 5);
//     return [
//       -depth * u * 0.012 + fall * u * 0.1,
//       fall * u * 0.65,
//       -depth * 1.2 + fall * 25,
//       0,
//       (2.2 - depth * 0.03) * z,
//       place === 0 ? 1 - raw ** 4 : place < 6 ? 1 : 0,
//       place === 0 ? 11 : 10 - depth, // stacking order
//     ];
//   },
//   // Trails
//   (i, t, u, z) => {
//     const lag = i * 0.2;
//     return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
//   },
// ];

// const AUTO = [0, 1, 2, 3, 5, 4]; // motion for each list; UI & Styling uses Reveals

// export default function useMotion() {
//   const heroCards = useRef([]);
//   const listCards = useRef([]);
//   const home = useRef(null);
//   const title = useRef(null);
//   const know = useRef(null);
//   const behind = useRef(null);
//   const motion = useRef(null);

//   const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
//   const modesRef = useRef({}); // motion chosen for each list
//   const activeRef = useRef(0);
//   const jumpRef = useRef({ area: 0, until: 0 }); // list chosen by click

//   const [paused, setPaused] = useState(pausedRef.current);
//   const [active, setActive] = useState(0);
//   const [modes, setModes] = useState({});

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
//       const speed = to[6] === undefined ? blend : 1; // the deck moves without smoothing
//       const cur = (old || to).map((v, i) => mix(v, to[i], speed));
//       state.set(el, cur);
//       const [x, y, z, r, s, o] = cur;
//       el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s}) scale(${1 - stretch * 0.14},${1 + stretch * 0.3}) skewY(${stretch * -5}deg)`;
//       el.style.opacity = o;
//       el.style.zIndex = to[6] ?? Math.round(s * 10);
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
//       const scrolled = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       const area = now < jumpRef.current.until ? jumpRef.current.area : scrolled;
//       activeRef.current = area;
//       setActive(area);

//       const q = modesRef.current[area] ?? AUTO[area]; // Auto follows the list
//       const size = m ? Math.min(w * 0.92, h * 0.4) : Math.min(w * 0.36, h * 0.5);
//       const u = size * (q === 0 ? 0.8 : 1);
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       const cy = m ? 55 : -h * 0.07;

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

//   // value -1 means Auto
//   const chooseMode = (value) => {
//     if (value < 0) delete modesRef.current[activeRef.current];
//     else modesRef.current[activeRef.current] = value;
//     setModes({ ...modesRef.current });
//   };

//   const chooseArea = (i) => {
//     const el = motion.current;
//     jumpRef.current = { area: i, until: performance.now() + 900 };
//     window.scrollTo({
//       top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
//       behavior: 'smooth',
//     });
//   };

//   const mode = modes[active] ?? -1;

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

// // Each shape returns [x, y, rotateZ, rotateY, scale, opacity, stacking order (optional)]
// // i = card slot, t = time, u = stage size, z = card zoom, n = cards in this list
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
//     const r = u * (outer ? 0.39 : 0.235);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.8 : 0.65) * z, 1];
//   },
//   // Grids with a wave
//   (i, t, u, z) => {
//     const col = i % 5;
//     const row = Math.floor(i / 5);
//     const wave = Math.sin(t * 4 - col * 0.9 - row * 0.5);
//     return [(col - 2) * u * 0.2, (row - 1.5) * u * 0.23 + wave * u * 0.04, 0, wave * 30, (0.79 + wave * 0.06) * z, i < 20 ? 1 : 0];
//   },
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
//   // Reveals: the top card of the stack lifts up, turns like a page, then goes to the bottom
//   (i, t, u, z, n) => {
//     const step = t * 1.1;
//     const turn = Math.floor(step);
//     const f = step - turn; // 0 to 1 for one card
//     const now = turn % n; // cards are shown in list order

//     const small = 2 * z;
//     const big = 2.3 * z;
//     const topY = -u * 0.04; // the stack and the reveal share this centre
//     // position in the stack: 0 is the card on top of the pile
//     const pile = (p) => [p * u * 0.022, topY + p * u * 0.03, 0, 0, small * (1 - p * 0.03)];

//     if (i >= n) return [...pile(0), 0, 1];

//     if (i !== now) {
//       const place = (i - now - 1 + n) % n;
//       const depth = Math.min(place, 5);
//       // while the top card lifts, the others move up one step
//       const lift = ease(clamp(f / 0.3));
//       const from = pile(Math.min(place + 1, 5));
//       const to = pile(depth);
//       const justLeft = turn > 0 && i === (now - 1 + n) % n;
//       const opacity = justLeft ? lift : place < 6 ? 1 : 0;
//       return [...to.map((v, j) => (justLeft ? v : mix(from[j], v, lift))), opacity, 9 - depth];
//     }

//         if (f < 0.3) {
//       // ease from the top of the stack, with no jump or spin
//       const k = ease(f / 0.3);
//       return [0, topY, 0, 0, mix(small, big, k), 1, 11];
//     }

//     if (f < 0.68) return [0, topY, 0, 0, big, 1, 11]; // on display

//     // page turn: the card swings around its left edge
//     const k = ease((f - 0.68) / 0.32);
//     const angle = k * 110;
//     const hinge = 52 * big * (1 - Math.cos((angle * Math.PI) / 180));
//     return [-hinge, topY + k * u * 0.05, -k * 6, -angle, big, 1 - clamp((k - 0.6) / 0.4), 11];
//   },
//   // Trails
//   (i, t, u, z) => {
//     const lag = i * 0.2;
//     return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
//   },
// ];

// const AUTO = [0, 1, 2, 3, 5, 4]; // motion for each list; UI & Styling uses Reveals

// export default function useMotion() {
//   const heroCards = useRef([]);
//   const listCards = useRef([]);
//   const home = useRef(null);
//   const title = useRef(null);
//   const know = useRef(null);
//   const behind = useRef(null);
//   const motion = useRef(null);

//   const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
//   const modesRef = useRef({}); // motion chosen for each list
//   const activeRef = useRef(0);
//   const jumpRef = useRef({ area: 0, until: 0 }); // list chosen by click

//   const [paused, setPaused] = useState(pausedRef.current);
//   const [active, setActive] = useState(0);
//   const [modes, setModes] = useState({});

//   useEffect(() => {
//     const state = new Map();
//     let t = 0;
//     let frameId;
//     let last = performance.now();
//     let blend = 0.1;
//     const shown = new Map(); // last --e value written to each card
//     const springs = []; // one stretch spring for each header card
//     let shownKey = ''; // list and motion on screen
//     let since = 0; // time when they changed

//     const put = (el, to, stretch = 0) => {
//       if (!el) return;
//       let old = state.get(el);
//       // a card that loops round jumps instead of flying across the screen
//       if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
//       const speed = to[6] === undefined ? blend : 1; // Reveals moves without smoothing
//       const cur = (old || to).map((v, i) => mix(v, to[i], speed));
//       state.set(el, cur);
//       const [x, y, z, r, s, o] = cur;
//       el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s}) scale(${1 - stretch * 0.14},${1 + stretch * 0.3}) skewY(${stretch * -5}deg)`;
//       el.style.opacity = o;
//       el.style.zIndex = to[6] ?? Math.round(s * 10);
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
//       const scrolled = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       const area = now < jumpRef.current.until ? jumpRef.current.area : scrolled;
//       activeRef.current = area;
//       setActive(area);

//       const q = modesRef.current[area] ?? AUTO[area]; // Auto follows the list
//       const size = m ? Math.min(w * 0.92, h * 0.4) : Math.min(w * 0.36, h * 0.5);
//       const u = size * (q === 0 ? 0.8 : 1);
//       const z = u / (m ? 420 : 500);
//       const cx = m ? 0 : w * 0.23;
//       const cy = m ? 55 : -h * 0.07;

//       // start from the first card whenever the list or motion changes
//       const key = `${area}-${q}`;
//       if (key !== shownKey || !stackOn) {
//         shownKey = key;
//         since = t;
//       }
//       const count = AREAS[area].cards.length;

//       listCards.current.forEach((el, i) => {
//         if (!stackOn) return;
//         const [x, y, ...rest] = SHAPES[q % SHAPES.length](i, q === 5 ? t - since : t, u, z, count);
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

//   // value -1 means Auto
//   const chooseMode = (value) => {
//     if (value < 0) delete modesRef.current[activeRef.current];
//     else modesRef.current[activeRef.current] = value;
//     setModes({ ...modesRef.current });
//   };

//   const chooseArea = (i) => {
//     const el = motion.current;
//     jumpRef.current = { area: i, until: performance.now() + 900 };
//     window.scrollTo({
//       top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
//       behavior: 'smooth',
//     });
//   };

//   const mode = modes[active] ?? -1;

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

// // Each shape returns [x, y, rotateZ, rotateY, scale, opacity, stacking order (optional)]
// // i = card slot, t = time, u = stage size, z = card zoom, n = cards in this list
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
//     const r = u * (outer ? 0.39 : 0.235);
//     return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.8 : 0.65) * z, 1];
//   },
//   // Grids with a wave
//   (i, t, u, z) => {
//     const col = i % 5;
//     const row = Math.floor(i / 5);
//     const wave = Math.sin(t * 4 - col * 0.9 - row * 0.5);
//     return [(col - 2) * u * 0.2, (row - 1.5) * u * 0.23 + wave * u * 0.04, 0, wave * 30, (0.79 + wave * 0.06) * z, i < 20 ? 1 : 0];
//   },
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
//   // Reveals: the top card of the stack lifts up, turns like a page, then goes to the bottom
//   (i, t, u, z, n) => {
//     const step = t * 1.1;
//     const turn = Math.floor(step);
//     const f = step - turn; // 0 to 1 for one card
//     const now = turn % n; // cards are shown in list order

//     const small = 2 * z;
//     const big = 2.3 * z;
//     const topY = -u * 0.04; // the stack and the reveal share this centre
//     // position in the stack: 0 is the card on top of the pile
//     const pile = (p) => [p * u * 0.022, topY + p * u * 0.03, 0, 0, small * (1 - p * 0.03)];

//     if (i >= n) return [...pile(0), 0, 1];

//     if (i !== now) {
//       const place = (i - now - 1 + n) % n;
//       const depth = Math.min(place, 5);
//       // while the top card lifts, the others move up one step
//       const lift = ease(clamp(f / 0.3));
//       const from = pile(Math.min(place + 1, 5));
//       const to = pile(depth);
//       const justLeft = turn > 0 && i === (now - 1 + n) % n;
//       const opacity = justLeft ? lift : place < 6 ? 1 : 0;
//       return [...to.map((v, j) => (justLeft ? v : mix(from[j], v, lift))), opacity, 9 - depth];
//     }

//     if (f < 0.3) {
//       // ease from the top of the stack, with no jump or spin
//       const k = ease(f / 0.3);
//       return [0, topY, 0, 0, mix(small, big, k), 1, 11];
//     }

//     if (f < 0.68) return [0, topY, 0, 0, big, 1, 11]; // on display

//     // page turn: the card swings around its left edge
//     const k = ease((f - 0.68) / 0.32);
//     const angle = k * 110;
//     const hinge = 52 * big * (1 - Math.cos((angle * Math.PI) / 180));
//     return [-hinge, topY + k * u * 0.05, -k * 6, -angle, big, 1 - clamp((k - 0.6) / 0.4), 11];
//   },
//   // Trails
//   (i, t, u, z) => {
//     const lag = i * 0.2;
//     return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
//   },
// ];

// const AUTO = [0, 1, 2, 3, 5, 4]; // motion for each list; UI & Styling uses Reveals

// export default function useMotion() {
//   const heroCards = useRef([]);
//   const listCards = useRef([]);
//   const home = useRef(null);
//   const title = useRef(null);
//   const know = useRef(null);
//   const behind = useRef(null);
//   const motion = useRef(null);

//   const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
//   const modesRef = useRef({}); // motion chosen for each list
//   const activeRef = useRef(0);
//   const jumpRef = useRef({ area: 0, until: 0 }); // list chosen by click

//   const [paused, setPaused] = useState(pausedRef.current);
//   const [active, setActive] = useState(0);
//   const [modes, setModes] = useState({});

//   useEffect(() => {
//     const state = new Map();
//     let t = 0;
//     let frameId;
//     let last = performance.now();
//     let blend = 0.1;
//     const shown = new Map(); // last --e value written to each card
//     const springs = []; // one stretch spring for each header card
//     let shownKey = ''; // list and motion on screen
//     let since = 0; // time when they changed
//     let changedAt = 0; // same moment in milliseconds, for the fade in

//     const put = (el, to, stretch = 0) => {
//       if (!el) return;
//       let old = state.get(el);
//       // a card that loops round jumps instead of flying across the screen
//       if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
//       const speed = to[6] === undefined ? blend : 1; // Reveals moves without smoothing
//       const cur = (old || to).map((v, i) => mix(v, to[i], speed));
//       state.set(el, cur);
//       const [x, y, z, r, s, o] = cur;
//       el.style.transform = `perspective(900px) translate(${x}px,${y}px) rotateZ(${z}deg) rotateY(${r}deg) scale(${s}) scale(${1 - stretch * 0.14},${1 + stretch * 0.3}) skewY(${stretch * -5}deg)`;
//       el.style.opacity = o;
//       el.style.zIndex = to[6] ?? Math.round(s * 10);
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
//       const scrolled = Math.min(AREAS.length - 1, Math.floor(progress(motion.current) * AREAS.length));
//       const area = now < jumpRef.current.until ? jumpRef.current.area : scrolled;
//       activeRef.current = area;
//       setActive(area);

//       const q = modesRef.current[area] ?? AUTO[area]; // Auto follows the list
//       const size = m ? Math.min(w * 0.92, h * 0.4) : Math.min(w * 0.36, h * 0.5);
//       let u = size * (q === 0 ? 0.8 : 1);
//       const cx = m ? 0 : w * 0.23;
//       let cy = -h * 0.07;

//       // phones: fit the cards between the list and the description
//       if (m) {
//         const pin = motion.current.firstElementChild.getBoundingClientRect();
//         const list = motion.current.querySelector('.devs').getBoundingClientRect();
//         const text = motion.current.querySelector('.stack').getBoundingClientRect();
//         const from = list.bottom - pin.top + 8;
//         const space = Math.max(150, text.top - pin.top - 8 - from);
//         u = Math.min(w * 0.92, space * 0.95) * (q === 0 ? 0.85 : 1);
//         cy = from + space / 2 - pin.height / 2;
//       }
//       const z = u / (m ? 420 : 500);

//       // start from the first card whenever the list or motion changes
//       const key = `${area}-${q}`;
//       if (key !== shownKey || !stackOn) {
//         shownKey = key;
//         since = t;
//         changedAt = now;
//         // forget old positions, so the next animation starts in its own shape
//         listCards.current.forEach((el) => state.delete(el));
//       }
//       const count = AREAS[area].cards.length;

//       const enter = ease(clamp((now - changedAt) / 320));
//       listCards.current.forEach((el, i) => {
//         if (!stackOn) return;
//         const [x, y, rz, ry, sc, o, order] = SHAPES[q % SHAPES.length](i, q === 5 ? t - since : t, u, z, count);
//         const to = [x + cx, y + cy, rz, ry, sc * (0.8 + 0.2 * enter), o * enter];
//         if (order !== undefined) to.push(order);
//         put(el, to);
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

//   // value -1 means Auto
//   const chooseMode = (value) => {
//     if (value < 0) delete modesRef.current[activeRef.current];
//     else modesRef.current[activeRef.current] = value;
//     setModes({ ...modesRef.current });
//   };

//   const chooseArea = (i) => {
//     const el = motion.current;
//     jumpRef.current = { area: i, until: performance.now() + 900 };
//     window.scrollTo({
//       top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
//       behavior: 'smooth',
//     });
//   };

//   const mode = modes[active] ?? -1;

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

// Each shape returns [x, y, rotateZ, rotateY, scale, opacity, stacking order (optional)]
// i = card slot, t = time, u = stage size, z = card zoom, n = cards in this list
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
    const r = u * (outer ? 0.39 : 0.235);
    return [Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 0, (outer ? 0.8 : 0.65) * z, 1];
  },
  // Grids with a wave
  (i, t, u, z) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const wave = Math.sin(t * 4 - col * 0.9 - row * 0.5);
    return [(col - 2) * u * 0.2, (row - 1.5) * u * 0.23 + wave * u * 0.04, 0, wave * 30, (0.79 + wave * 0.06) * z, i < 20 ? 1 : 0];
  },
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
  // Reveals: the top card of the stack lifts up, turns like a page, then goes to the bottom
  (i, t, u, z, n) => {
    const step = t * 1.1;
    const turn = Math.floor(step);
    const f = step - turn; // 0 to 1 for one card
    const now = turn % n; // cards are shown in list order

    const small = 2 * z;
    const big = 2.3 * z;
    const topY = -u * 0.04; // the stack and the reveal share this centre
    // position in the stack: 0 is the card on top of the pile
    const pile = (p) => [p * u * 0.022, topY + p * u * 0.03, 0, 0, small * (1 - p * 0.03)];

    if (i >= n) return [...pile(0), 0, 1];

    if (i !== now) {
      const place = (i - now - 1 + n) % n;
      const depth = Math.min(place, 5);
      // while the top card lifts, the others move up one step
      const lift = ease(clamp(f / 0.3));
      const from = pile(Math.min(place + 1, 5));
      const to = pile(depth);
      const justLeft = turn > 0 && i === (now - 1 + n) % n;
      const opacity = justLeft ? lift : place < 6 ? 1 : 0;
      return [...to.map((v, j) => (justLeft ? v : mix(from[j], v, lift))), opacity, 9 - depth];
    }

    if (f < 0.3) {
      // ease from the top of the stack, with no jump or spin
      const k = ease(f / 0.3);
      return [0, topY, 0, 0, mix(small, big, k), 1, 11];
    }

    if (f < 0.68) return [0, topY, 0, 0, big, 1, 11]; // on display

    // page turn: the card swings around its left edge
    const k = ease((f - 0.68) / 0.32);
    const angle = k * 110;
    const hinge = 52 * big * (1 - Math.cos((angle * Math.PI) / 180));
    return [-hinge, topY + k * u * 0.05, -k * 6, -angle, big, 1 - clamp((k - 0.6) / 0.4), 11];
  },
  // Trails
  (i, t, u, z) => {
    const lag = i * 0.2;
    return [Math.sin(t * 1.6 - lag) * u * 0.52, Math.sin(t * 2.4 - lag * 1.3) * u * 0.34, i * 8, 0, (0.85 - i * 0.022) * z, 1];
  },
];

const AUTO = [0, 1, 2, 3, 5, 4]; // motion for each list; UI & Styling uses Reveals

export default function useMotion() {
  const heroCards = useRef([]);
  const listCards = useRef([]);
  const home = useRef(null);
  const title = useRef(null);
  const know = useRef(null);
  const behind = useRef(null);
  const motion = useRef(null);

  const pausedRef = useRef(matchMedia('(prefers-reduced-motion:reduce)').matches);
  const modesRef = useRef({}); // motion chosen for each list
  const activeRef = useRef(0);
  const jumpRef = useRef({ area: 0, until: 0 }); // list chosen by click

  const [paused, setPaused] = useState(pausedRef.current);
  const [active, setActive] = useState(0);
  const [modes, setModes] = useState({});

  useEffect(() => {
    const state = new Map();
    let t = 0;
    let frameId;
    let last = performance.now();
    let blend = 0.1;
    const shown = new Map(); // last --e value written to each card
    const springs = []; // one stretch spring for each header card
    let smooth = 0; // header scroll position, eased
    let shownKey = ''; // list and motion on screen
    let since = 0; // time when they changed
    let changedAt = 0; // same moment in milliseconds, for the transition
    let prev = null; // the animation we are leaving
    let count = 1;

    const drawn = new WeakMap(); // styles already on each card
    const put = (el, to, stretch = 0, ease1 = blend) => {
      if (!el) return;
      let old = state.get(el);
      // a card that loops round jumps instead of flying across the screen
      if (old && Math.abs(to[0] - old[0]) > innerWidth * 0.7) old = to;
      const speed = to[6] === undefined ? ease1 : 1; // Reveals moves without smoothing
      const cur = (old || to).map((v, i) => mix(v, to[i], speed));
      state.set(el, cur);
      const [x, y, z, r, s, o] = cur;
      // write only what changed, so the browser has less to redo
      const was = drawn.get(el) || {};
      const squash = Math.abs(stretch) > 0.004 ? ` scale(${1 - stretch * 0.14},${1 + stretch * 0.3}) skewY(${stretch * -5}deg)` : '';
      const transform = `perspective(900px) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotateZ(${z.toFixed(2)}deg) rotateY(${r.toFixed(2)}deg) scale(${s.toFixed(4)})${squash}`;
      const opacity = o.toFixed(3);
      const order = to[6] ?? Math.round(s * 10);
      if (was.transform !== transform) el.style.transform = transform;
      if (was.opacity !== opacity) el.style.opacity = opacity;
      if (was.order !== order) el.style.zIndex = order;
      drawn.set(el, { transform, opacity, order });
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
      // read the layout first, before any card is moved
      const homeBox = home.current.getBoundingClientRect();
      const stackBox = motion.current.getBoundingClientRect();
      const seen = (r) => r.bottom > 0 && r.top < innerHeight;
      const heroOn = !state.size || seen(homeBox);
      const stackOn = seen(stackBox);
      const along = (r) => clamp(-r.top / (r.height - innerHeight));
      const knowHeight = know.current.offsetHeight;
      let phone = null;
      if (stackOn && innerWidth <= 700) {
        phone = {
          pin: motion.current.firstElementChild.getBoundingClientRect(),
          list: motion.current.querySelector('.devs').getBoundingClientRect(),
          text: motion.current.querySelector('.stack').getBoundingClientRect(),
        };
      }

      const w = innerWidth;
      const h = innerHeight;
      const m = w <= 700;
      const N = heroCards.current.length;
      const ARC = N / 3; // cards on the header curve; the rest join for What I know

      // Header: curve -> fly through (What I know) -> Behind the build wall
      // one quick easing of the scroll; the cards follow it directly
      smooth += (along(homeBox) - smooth) * (1 - 0.8 ** dt);
      const p = smooth;
      const toFly = ease(clamp((p - 0.1) / 0.24));
      const toWall = ease(clamp((p - 0.68) / 0.2));

      // What I know sits in the middle of the screen
      const knowTop = `${Math.max(90, (h - knowHeight) / 2)}px`;
      if (know.current.style.top !== knowTop) know.current.style.top = knowTop;

      heroCards.current.forEach((el, i) => {
        if (!el || !heroOn) return;
        const arc = arcTarget(i, t, p, w, h);
        // coloured blur: while appearing (left), at the bottom centre and while leaving (right)
        const side = (arc[0] / w) * 2;
        const entering = clamp((-side - 0.6) / 0.3);
        const centre = clamp(1 - Math.abs(side) / 0.24);
        const leaving = clamp((side - 0.6) / 0.3);
        const calm = (1 - toFly) * (1 - toWall);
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

        const onArc = i < ARC;
        // extra cards are only needed while flying through
        // fewer flying cards, and they stay ready so none pops in mid-scroll
        const FLY = m ? 20 : 28;
        const unused = i >= FLY;
        const show = unused ? 'hidden' : 'visible';
        if (el.style.visibility !== show) el.style.visibility = show;
        if (unused) {
          state.delete(el);
          drawn.delete(el);
          return;
        }

        // fly through: cards come from the middle towards the viewer
        const depth = (i / FLY + t * 0.12 + p * 1.2) % 1;
        const angle = i * 2.39996;
        const far = depth * depth;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const flyX = m ? cos * w * (0.36 + far * 0.3) : cos * w * (0.39 + far * 0.32);
        const flyY = m
          ? Math.sign(sin) * h * (0.23 + Math.abs(sin) * 0.11 + far * 0.18) + 20
          : sin * h * (0.35 + far * 0.4) + 20;
        const fly = [flyX, flyY, cos * 8, 0, (m ? 0.3 : 0.35) + far * (m ? 0.9 : 1.15), clamp(depth * 4) * clamp((1 - depth) * 7)];

        const slot = i % ARC;
        const wall = [
          (m ? 0 : -w * 0.25) + ((slot % 4) - 1.5) * (m ? 76 : 126) + (Math.floor(slot / 4) % 2) * 30,
          (Math.floor(slot / 4) - 1.5) * (m ? 90 : 146) - (slot % 4) * 24 - (m ? h * 0.14 : 0),
          -12, 18, 1.05, onArc ? 1 : 0,
        ];
        const start = onArc ? arc : [fly[0] * 0.3, fly[1] * 0.3, 0, 0, 0.2, 0];

        const to = start.map((v, j) => mix(mix(v, fly[j], toFly), wall[j], toWall));
        // a fixed order also turns smoothing off, so cards can loop without flying back
        if (toFly > 0 && toWall < 1) to.push(1 + Math.round(depth * 4));
        put(el, to, spring.value * calm, 1); // no second smoothing
      });

      title.current.style.opacity = 1 - clamp((p - 0.08) / 0.1);
      title.current.style.visibility = p > 0.19 ? 'hidden' : 'visible';
      // colour trails are only for the first curve
      home.current.classList.toggle('flying', toFly > 0.02);
      know.current.style.opacity = clamp((p - 0.22) / 0.1) * (1 - clamp((p - 0.66) / 0.08));
      behind.current.style.opacity = toWall;
      behind.current.style.pointerEvents = toWall > 0.6 ? 'auto' : 'none';

      // Tech stack animation
      const scrolled = Math.min(AREAS.length - 1, Math.floor(along(stackBox) * AREAS.length));
      const area = now < jumpRef.current.until ? jumpRef.current.area : scrolled;
      if (activeRef.current !== area) {
        activeRef.current = area;
        setActive(area);
      }

      const q = modesRef.current[area] ?? AUTO[area]; // Auto follows the list
      const size = m ? Math.min(w * 0.92, h * 0.4) : Math.min(w * 0.36, h * 0.5);
      let u = size * (q === 0 ? 0.8 : 1);
      const cx = m ? 0 : w * 0.23;
      let cy = -h * 0.07;

      // phones: fit the cards between the list and the description
      if (phone) {
        const { pin, list, text } = phone;
        const from = list.bottom - pin.top + 8;
        const space = Math.max(150, text.top - pin.top - 8 - from);
        u = Math.min(w * 0.92, space * 0.95) * (q === 0 ? 0.85 : 1);
        cy = from + space / 2 - pin.height / 2;
      }
      const z = u / (m ? 420 : 500);

      // start from the first card whenever the list or motion changes
      const key = `${area}-${q}`;
      if (key !== shownKey || !stackOn) {
        // remember where the cards are and which animation they were playing
        prev = shownKey && stackOn
          ? { q: Number(shownKey.split('-')[1]), since, count, from: listCards.current.map((el) => state.get(el)?.slice(0, 6)) }
          : null;
        shownKey = key;
        since = t;
        changedAt = now;
      }
      count = AREAS[area].cards.length;

      // where a card belongs in one animation at this moment
      const place = (i, mode, start, n) => {
        const [x, y, ...rest] = SHAPES[mode % SHAPES.length](i, mode === 5 ? t - start : t, u, z, n);
        return [x + cx, y + cy, ...rest];
      };
      // rotations take the short way round, so cards never spin during a change
      const turn = (a, b) => ((((b - a) % 360) + 540) % 360) - 180;
      const blendPose = (a, b, k) => a.map((v, j) => (j === 2 || j === 3 ? v + turn(v, b[j]) * k : mix(v, b[j], k)));

      listCards.current.forEach((el, i) => {
        if (!stackOn) return;
        const to = place(i, q, since, count);
        const age = now - changedAt - i * 8;
        const from = prev?.from[i];
        if (from && age < 900) {
          // leave from the old animation, join the next one while it is already moving
          const leaving = blendPose(from, place(i, prev.q, prev.since, prev.count).slice(0, 6), ease(clamp(age / 250)));
          const out = blendPose(leaving, to.slice(0, 6), ease(clamp(age / 900)));
          out.push(to[6] ?? Math.round(out[4] * 10));
          put(el, out);
          return;
        }
        put(el, to);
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

  // value -1 means Auto
  const chooseMode = (value) => {
    if (value < 0) delete modesRef.current[activeRef.current];
    else modesRef.current[activeRef.current] = value;
    setModes({ ...modesRef.current });
  };

  const chooseArea = (i) => {
    const el = motion.current;
    jumpRef.current = { area: i, until: performance.now() + 900 };
    window.scrollTo({
      top: el.offsetTop + ((el.offsetHeight - innerHeight) * (i + 0.5)) / AREAS.length,
      behavior: 'smooth',
    });
  };

  const mode = modes[active] ?? -1;

  return { heroCards, listCards, home, title, know, behind, motion, active, mode, paused, togglePause, chooseMode, chooseArea };
}