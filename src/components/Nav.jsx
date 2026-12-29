import { useEffect, useRef, useState } from 'react';

const LINKS = [
  ['motion', 'Tech stack'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['certs', 'Certifications'], ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== last) setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e) => {
      if (!navRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  return (
    <nav ref={navRef} className={hidden && !open ? 'hide' : ''}>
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
      <a href="/Mukeshkumar-P-Resume.pdf" download className="resume">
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