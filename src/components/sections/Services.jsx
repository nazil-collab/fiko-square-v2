import RevealImage from '../common/RevealImage.jsx';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { venues } from '../../data/services.js';
import { useDrift } from '../../hooks/useScroll.js';

/** One place card: photo and text drift together, so the text never runs into the photo. */
function VenueCard({ v, i }) {
  const drift = useDrift(i ? 0.1 : 0.04);
  return (
    <a href={v.href} className="venue-card is-in">
      <div ref={drift} className="venue-card-move">
        <RevealImage className="venue-card-img" src={v.cover} delay={i * 180} drift={0} />
        <Reveal as="span" className="venue-card-body" delay={400 + i * 180}>
          <h3>{v.name}</h3>
          <span className="venue-card-text">{v.short}</span>
          <span className="venue-card-link">
            See what's served
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Reveal>
      </div>
    </a>
  );
}

export default function Services({ heading = true }) {
  return (
    <section className="band services">
      {heading && (
        <SectionHeading
          kicker="What we do"
          title="Food, coffee and the moments in between"
          text="Two places under one roof — step into either to see what's served."
        />
      )}

      <div className="venue-grid">
        {venues.map((v, i) => (
          <VenueCard key={v.id} v={v} i={i} />
        ))}
      </div>

    </section>
  );
}
