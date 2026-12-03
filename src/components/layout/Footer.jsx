import { navigation } from '../../data/navigation.js';
import Reveal from '../common/Reveal.jsx';
import logo from '../../assets/images/logo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Reveal className="footer-brand">
          <img src={logo} alt="FIKO Square" />
          <p>A destination for food and experiences. More than just a café.</p>
        </Reveal>
        <Reveal className="footer-nav" delay={120}>
          {navigation.map((n) => (
            <a key={n.id} href={n.href}>
              {n.label}
            </a>
          ))}
        </Reveal>
      </div>
      <p className="footer-base">© {new Date().getFullYear()} FIKO Square · Good food, filter coffee &amp; memorable experiences</p>
    </footer>
  );
}
