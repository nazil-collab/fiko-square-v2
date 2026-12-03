import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import doorway from '../../assets/images/g-doorway.jpg';

export default function CTA() {
  return (
    <section className="cta">
      <img className="cta-bg" src={doorway} alt="" loading="lazy" />
      <div className="cta-inner">
        <Reveal as="h2">Host your function at FIKO</Reveal>
        <Reveal as="p" delay={120}>
          Birthdays, engagements, family get-togethers and corporate events — book our party hall and we'll take care of the rest.
        </Reveal>
        <Reveal delay={220}>
          <Button href="#enquire" variant="light">Enquire about the hall</Button>
        </Reveal>
      </div>
    </section>
  );
}
