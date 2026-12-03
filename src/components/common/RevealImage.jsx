import { useEffect, useRef } from 'react';
import { useReveal } from '../../hooks/useScroll.js';
import { cx } from '../../utils/helpers.js';

/**
 * A photo that unveils from the bottom as it scrolls into view, settles into place,
 * then drifts gently against the scroll. The photo always ends at its true size — never cropped.
 */
export default function RevealImage({ src, alt = '', className, delay = 0, drift = 0.06, loading = 'eager' }) {
  const [ref, shown] = useReveal(0.05);
  const move = useRef(null);

  useEffect(() => {
    const outer = ref.current;
    const el = move.current;
    if (!drift || !outer || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = outer.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const offset = r.top + r.height / 2 - window.innerHeight / 2;
      const y = Math.max(-36, Math.min(36, -offset * drift));
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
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
  }, [ref, drift]);

  return (
    <div ref={ref} className={cx('rimg', shown && 'is-in', className)} style={{ '--d': `${delay}ms` }}>
      <div ref={move} className="rimg-move">
        <div className="rimg-mask">
          <img src={src} alt={alt} loading={loading} decoding="async" />
        </div>
      </div>
    </div>
  );
}
