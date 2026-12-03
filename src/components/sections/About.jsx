import RevealImage from '../common/RevealImage.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { story } from '../../data/services.js';
import sign from '../../assets/images/about-image.jpg';

export default function About() {
  return (
    <section className="band about">
      <div className="about-grid">
        <div className="about-photo">
          <RevealImage className="about-frame" src={sign} alt="The FIKO Square sign on the curved yellow wall, framed by plants" />
          <Reveal as="p" className="about-note" delay={500}>from an old factory…</Reveal>
        </div>
        <div className="about-copy">
          <SectionHeading kicker="About" title={story.title} />
          <Reveal as="p" className="lead" delay={150}>
            {story.opening} {story.paragraphs[0]}
          </Reveal>
          <Reveal as="p" delay={240}>
            {story.paragraphs[1]}
          </Reveal>
          <Reveal delay={320}>
            <Button href="#about" variant="primary">Read the full story</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
