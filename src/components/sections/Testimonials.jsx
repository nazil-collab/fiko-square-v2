import RevealImage from '../common/RevealImage.jsx';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import corner from '../../assets/images/moment-corner.jpg';
import frames from '../../assets/images/moment-frames.jpg';

// Little moments at FIKO
const notes = [
  { img: corner, line: 'the filter coffee corner', alt: 'The green Fiko Emperia corner with brass lanterns and high stools' },
  { img: frames, line: 'cafe dates', alt: 'Yellow textured wall with framed prints, a rattan lamp and café tables' },
];

export default function Testimonials() {
  return (
    <section className="band journal">
      <SectionHeading kicker="From our journal" title="Little moments at FIKO" align="center" />
      <div className="journal-grid">
        {notes.map((n, i) => (
          <figure className="journal-card" key={n.line}>
            <RevealImage src={n.img} alt={n.alt} delay={i * 180} drift={i ? 0.1 : 0.04} />
            <Reveal as="figcaption" delay={400 + i * 180}>{n.line}</Reveal>
          </figure>
        ))}
      </div>
    </section>
  );
}
