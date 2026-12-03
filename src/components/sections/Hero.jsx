import { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { cx } from '../../utils/helpers.js';
import hero from '../../assets/images/hero-image.jpg';

const CAPTION = 'A destination for food and experiences';
const DEPTH = 0.3; // how much slower the photo moves than the page

export default function Hero() {
  const { introDone } = useApp();
  const section = useRef(null);
  const media = useRef(null);
  const copy = useRef(null);

  // Parallax written straight to the elements once per frame (no React re-render),
  // so it stays smooth on phones. The photo has extra room above it, so no gap can open.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = section.current?.offsetHeight || window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), h);
      if (media.current) media.current.style.transform = `translate3d(0, ${(y * DEPTH).toFixed(1)}px, 0)`;
      if (copy.current) copy.current.style.opacity = String(Math.max(0, 1 - y / (h * 0.6)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={section} className={cx('hero', introDone && 'is-live')}>
      <div ref={media} className="hero-media">
        <img src={hero} alt="The FIKO café front with its curved wall, thatched awning and tropical plants" fetchpriority="high" />
      </div>
      <div className="hero-shade" />

      <div ref={copy} className="hero-copy">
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
