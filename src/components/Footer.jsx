import { useEffect, useRef, useState } from 'react';

const NAME = 'Mukeshkumar';

export default function Footer() {
  const [visible, setVisible] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(nameRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer id="footer">
      <div className="foot-top">
        <div>
          <h3>Frontend and MERN Stack Developer building for the web.</h3>
          <p className="status">Available immediately · India</p>
        </div>
        <div>
          <small>Explore</small>
          <a href="#motion">Tech stack</a>
          <a href="#skills">Skills</a>
          <a href="#certs">Certifications</a>
        </div>
        <div>
          <small>Projects</small>
          <a href="#projects">FlashDeal</a>
          <a href="#projects">Real-time chat app</a>
          <a href="#projects">E-commerce web app</a>
        </div>
        <div>
          <small>Connect</small>
          <a href="https://www.linkedin.com/in/mukesh-kumar-143815368" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="mailto:mukeshkumarmk2208@gmail.com">Email ↗</a>
          <a href="/Mukeshkumar-P-Resume.pdf" download>Resume ↓</a>
        </div>
      </div>

      <h2 ref={nameRef} className={visible ? 'big in' : 'big'} aria-label={NAME}>
        {[...NAME].map((letter, i) => (
          <span key={i} style={{ '--i': i, '--h': (i * 33) % 360 }} aria-hidden="true">
            <b>{letter}</b>
          </span>
        ))}
      </h2>

      <div className="foot-bottom">
        <span>© 2026 Mukeshkumar P</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}