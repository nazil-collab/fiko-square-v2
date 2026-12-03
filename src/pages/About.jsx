import RevealImage from '../components/common/RevealImage.jsx';
import { story } from '../data/services.js';
import Reveal from '../components/common/Reveal.jsx';
import front from '../assets/images/hero-image.jpg';

export default function About() {
  return (
    <>
      <section className="story">
        <header className="story-head">
          <Reveal as="p" className="sh-kicker">About</Reveal>
          <h1 className="story-title">
            {story.title.split(' ').map((w, i) => (
              <span className="word" key={i}>
                <span style={{ animationDelay: `${200 + i * 110}ms` }}>{w}</span>
              </span>
            ))}
          </h1>
        </header>

        <RevealImage className="story-photo" src={front} alt="The FIKO café front — once part of an old factory" delay={300} loading="eager" />

        <div className="story-copy">
          <Reveal as="p" className="story-opening">
            {story.opening}
          </Reveal>
          {story.paragraphs.map((t, i) => (
            <Reveal as="p" key={i} delay={i * 80}>
              {t}
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
