import SplitText from '../common/SplitText.jsx';
import RevealImage from '../common/RevealImage.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import { venues } from '../../data/services.js';

/** Page for one of the two FIKO places: Filter Kafe or the café. */
export default function Venue({ venue }) {
  const other = venues.find((v) => v.id !== venue.id);

  return (
    <>
      <section className="page-head">
        <Reveal as="p" className="sh-kicker">{venue.tagline}</Reveal>
        <SplitText as="h1" text={venue.name} delay={100} />
        <Reveal as="p" className="page-head-text" delay={200}>
          {venue.intro}
        </Reveal>
      </section>

      <section className="band venue-photos">
        <div className={`venue-photo-grid n-${venue.photos.length}`}>
          {venue.photos.map((p, i) => (
            <RevealImage className="venue-photo" key={p.src} src={p.src} alt={p.alt} delay={i * 180} drift={i ? 0.1 : 0.04} loading="eager" />
          ))}
        </div>
      </section>

      <section className="band venue-menu">
        <header className="sh sh-center">
          <Reveal as="p" className="sh-kicker">On the menu</Reveal>
          <SplitText as="h2" className="sh-title" text="What we serve" delay={90} />
        </header>
        <ul className="menu-list">
          {venue.menu.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 90}>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="venue-next" delay={200}>
          <Button href="#experiences" variant="ghost" arrow={false}>Back to what we do</Button>
          <Button href={other.href} variant="primary">Visit {other.name}</Button>
        </Reveal>
      </section>
    </>
  );
}
