import SplitText from '../components/common/SplitText.jsx';
import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '../components/common/Reveal.jsx';
import { useReveal, useWidth } from '../hooks/useScroll.js';
import { gallery } from '../data/gallery.js';
import { chunk, cx } from '../utils/helpers.js';

const TILTS = [-4, 3, -2, 5, -3, 2, -5, 4, -1, 3];
const TOP = 6; // where the chain meets the edges (px)
const LOW = 80; // control point of the curve (px) — sets how deep it sags

/** One sagging bead chain with polaroids pegged along it. */
function Chain({ items, offset, onOpen }) {
  const [ref, shown] = useReveal(0.2);
  const [w, setW] = useState(1000);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  const n = items.length;
  const d = `M0 ${TOP} Q${w / 2} ${LOW} ${w} ${TOP}`;
  return (
    <div ref={ref} className={cx('chain', shown && 'is-in')} style={{ '--n': n }}>
      <svg className="chain-wire" viewBox={`0 0 ${w} 70`} aria-hidden="true">
        <path className="wire-line" d={d} />
        <path className="wire-beads" d={d} />
      </svg>
      <ul className="chain-row">
        {items.map((p, i) => {
          const t = (i + 0.5) / n;
          const sag = TOP + 2 * t * (1 - t) * (LOW - TOP); // sits exactly on the curve
          const k = offset + i;
          return (
            <li
              key={p.caption}
              style={{
                '--drop': `${sag}px`,
                '--tilt': `${TILTS[k % TILTS.length]}deg`,
                '--d': `${i * 140}ms`,
                '--sway': `${4.2 + (k % 3) * 0.9}s`,
              }}
            >
              <span className="peg" aria-hidden="true" />
              <div className="swing">
                <button type="button" className="polaroid" onClick={() => onOpen(k)} aria-label={`Open photo: ${p.caption}`}>
                  <span className="polaroid-img">
                    <img src={p.src} alt="" loading="lazy" />
                  </span>
                  <span className="polaroid-cap">{p.caption}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Lightbox({ index, onClose, onStep }) {
  const closeRef = useRef(null);
  const photo = gallery[index];

  useEffect(() => {
    const last = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('is-locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
      last?.focus?.();
    };
  }, [onClose, onStep]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.caption} onClick={onClose}>
      <figure className="lightbox-card" key={index} onClick={(e) => e.stopPropagation()}>
        <img src={photo.src} alt={photo.caption} />
        <figcaption>{photo.caption}</figcaption>
      </figure>
      <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); onStep(-1); }} aria-label="Previous photo">
        ‹
      </button>
      <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); onStep(1); }} aria-label="Next photo">
        ›
      </button>
      <p className="lb-count">{index + 1} / {gallery.length}</p>
    </div>
  );
}

export default function Gallery() {
  const width = useWidth();
  const perRow = width < 560 ? 2 : width < 980 ? 3 : 4;
  const rows = chunk(gallery, perRow);
  const [open, setOpen] = useState(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + gallery.length) % gallery.length), []);

  return (
    <>
      <section className="page-head">
        <Reveal as="p" className="sh-kicker">Gallery</Reveal>
        <SplitText as="h1" text="Moments, pegged up" delay={100} />
        <Reveal as="p" className="page-head-text" delay={200}>
          Snapshots of FIKO — the curves, the corners and the tables we love. Tap a polaroid to take a closer look.
        </Reveal>
      </section>

      <section className="band chains">
        {rows.map((row, r) => (
          <Chain key={`${perRow}-${r}`} items={row} offset={r * perRow} onOpen={setOpen} />
        ))}
      </section>

      {open !== null && <Lightbox index={open} onClose={close} onStep={step} />}
    </>
  );
}
