// const LINKS = [
//   ['motion', 'Tech stack'], ['skills', 'Skills'], ['projects', 'Projects'],
//   ['certs', 'Certifications'], ['contact', 'Contact'],
// ];

// export default function Nav() {
//   return (
//     <nav>
//       <a href="#home" className="brand">
//         <b className="logo" aria-hidden="true">MK</b>
//         <strong>Mukeshkumar P</strong>
//       </a>
//       <span>
//         {LINKS.map(([id, label]) => (
//           <a key={id} href={`#${id}`} className="roll">
//             <em data-text={label}>{label}</em>
//           </a>
//         ))}
//       </span>
//       <a href="/Mukeshkumar_Resume.pdf" download className="resume">
//         Download Resume
//         <svg viewBox="0 0 24 24" aria-hidden="true">
//           <path d="M12 3v12m-5-5 5 5 5-5M5 21h14" />
//           {/* <path d="M12 4v16m-6-6 6 6 6-6" /> */}
//         </svg>
//       </a>
//     </nav>
//   );
// }


import { useState } from 'react';

const LINKS = [
  ['motion', 'Tech stack'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['certs', 'Certifications'], ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav>
      <a href="#home" className="brand" onClick={() => setOpen(false)}>
        <b className="logo" aria-hidden="true">MK</b>
        <strong>Mukeshkumar P</strong>
      </a>
      <span className={open ? 'links open' : 'links'}>
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="roll" onClick={() => setOpen(false)}>
            <em data-text={label}>{label}</em>
          </a>
        ))}
      </span>
      <a href="/Mukeshkumar_Resume.pdf" download className="resume">
        <i className="dl">Download</i> Resume
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M5 21h14" />
        </svg>
      </a>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? '✕' : '☰'}
      </button>
    </nav>
  );
}