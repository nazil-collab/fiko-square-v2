import Reveal from '../components/common/Reveal.jsx';
import Button from '../components/common/Button.jsx';

export default function NotFound() {
  return (
    <section className="page-head notfound">
      <Reveal as="p" className="sh-kicker">Page not found</Reveal>
      <Reveal as="h1" delay={100}>This corner of FIKO doesn't exist — yet.</Reveal>
      <Reveal delay={200}>
        <Button href="#home">Back to home</Button>
      </Reveal>
    </section>
  );
}
