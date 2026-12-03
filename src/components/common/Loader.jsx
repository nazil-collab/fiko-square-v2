import { useEffect, useState } from 'react';
import word from '../../assets/images/logo-word.png';
import square from '../../assets/images/logo-square.png';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Opening sequence: the FIKO wordmark is drawn on smoothly from left to right,
 * then SQUARE, then the whole panel lifts away to reveal the hero photograph.
 */
export default function Loader({ onDone }) {
  const [phase, setPhase] = useState('start'); // start → word → square → lift

  useEffect(() => {
    let alive = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    (async () => {
      if (reduce) {
        setPhase('square');
        await wait(700);
        if (alive) onDone();
        return;
      }
      await wait(250);
      if (!alive) return;
      setPhase('square'); // FIKO and SQUARE draw on together
      await wait(1900);
      if (!alive) return;
      setPhase('lift');
      await wait(1100);
      if (alive) onDone();
    })();

    return () => {
      alive = false;
    };
  }, [onDone]);

  return (
    <div className={`intro is-${phase}`} aria-label="FIKO Square" role="img">
      <div className="intro-zoom">
        <div className="intro-logo">
          <div className="intro-row intro-word">
            <img src={word} alt="" />
          </div>
          <div className="intro-row intro-square">
            <img src={square} alt="" />
          </div>
        </div>
      </div>
      <button className="intro-skip" type="button" onClick={onDone}>
        Skip intro
      </button>
    </div>
  );
}
