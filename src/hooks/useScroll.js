import { useEffect, useRef, useState } from 'react';

/** Current window scroll position, updated once per animation frame. */
export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return y;
}

/** Returns [ref, shown] — shown flips to true once the element scrolls into view. */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
}

/** 0 → 1 progress of an element travelling through the viewport (for scroll-lit text). */
export function useScrollProgress(start = 0.88, end = 0.42) {
  const ref = useRef(null);
  const y = useScrollY();
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const from = vh * start;
    const to = vh * end - r.height * 0.6;
    const v = (from - r.top) / (from - to);
    setP(Math.min(1, Math.max(0, v)));
  }, [y, start, end]);
  return [ref, p];
}

/** Viewport width, for layouts computed in JS (gallery chains). */
export function useWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

/** Gently moves an element against the scroll (a soft parallax). Returns a ref to attach. */
export function useDrift(speed = 0.06, max = 36) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !speed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const offset = r.top + r.height / 2 - window.innerHeight / 2;
      const y = Math.max(-max, Math.min(max, -offset * speed));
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
  }, [speed, max]);
  return ref;
}
