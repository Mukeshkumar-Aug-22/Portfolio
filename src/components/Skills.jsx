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