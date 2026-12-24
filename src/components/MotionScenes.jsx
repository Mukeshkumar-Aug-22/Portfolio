import { AREAS, slotsFor } from '../data/areas';
import useMotion from '../hooks/useMotion';
import CardSet from './CardSet';
import MotionSelect from './MotionSelect';

export default function MotionScenes() {
  const {
    heroCards, listCards, home, title, behind, motion,
    active, mode, paused, togglePause, chooseMode, chooseArea,
  } = useMotion();

  const pauseLabel = paused ? '▶️ Play' : '⏸️ Pause';

  return (
    <>
      <section className="scene" id="home" ref={home} style={{ height: '320vh' }}>
        <div className="pin" id="p1">
          <h1 id="title" ref={title}>Frontend and MERN stack developer</h1>
          <div className="behind" id="behind" ref={behind}>
            <h2>Behind the build.</h2>
            <p>The tools I use to take an idea from a component to a finished web app.</p>
            <a className="btn" href="#motion">Explore motion</a>
          </div>
          <CardSet cardsRef={heroCards} />
          <button className="ctl hero-pause" onClick={togglePause}>{pauseLabel}</button>
        </div>
      </section>

      <section className="scene" id="motion" ref={motion} style={{ height: '400vh' }}>
        <div className="pin">
          <ul className="devs">
            {AREAS.map(({ name }, i) => (
              <li key={name} className={i === active ? 'on' : ''}>
                <button onClick={() => chooseArea(i)}>{name}</button>
              </li>
            ))}
          </ul>

          <CardSet cardsRef={listCards} cards={slotsFor(active)} />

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