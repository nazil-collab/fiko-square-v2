import SplitText from '../components/common/SplitText.jsx';
import Reveal from '../components/common/Reveal.jsx';
import ServicesSection from '../components/sections/Services.jsx';

export default function Services() {
  return (
    <>
      <section className="page-head">
        <Reveal as="p" className="sh-kicker">Experiences</Reveal>
        <SplitText as="h1" text="More than just a café" delay={100} />
        <Reveal as="p" className="page-head-text" delay={200}>
          Built around warmth, creativity and a love for bringing people together — here's what a visit to FIKO can look like.
        </Reveal>
      </section>
      <ServicesSection heading={false} />
    </>
  );
}
