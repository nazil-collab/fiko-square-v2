import { useApp } from '../../context/AppContext.jsx';
import { useScrollY } from '../../hooks/useScroll.js';
import { cx } from '../../utils/helpers.js';
import hero from '../../assets/images/hero-image.jpg';

const CAPTION = 'A destination for food and experiences';

export default function Hero() {
  const { introDone } = useApp();
  const y = useScrollY();

  return (
    <section className={cx('hero', introDone && 'is-live')}>
      <div className="hero-media" style={{ transform: `translate3d(0, ${y * 0.32}px, 0)` }}>
        <img src={hero} alt="The FIKO café front with its curved wall, thatched awning and tropical plants" />
      </div>
      <div className="hero-shade" />

      <div className="hero-copy" style={{ opacity: Math.max(0, 1 - y / 520) }}>
        <h1 className="hero-title">
          {CAPTION.split(' ').map((w, i) => (
            <span className="word" key={i}>
              <span style={{ transitionDelay: `${350 + i * 90}ms` }}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="hero-sub">Good food, authentic filter coffee and memorable experiences — in an old factory reborn.</p>
      </div>

      <a className="hero-cue" href="#about" aria-label="Read our story">
        <span />
      </a>
    </section>
  );
}
