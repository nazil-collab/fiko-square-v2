import { useApp } from '../../context/AppContext.jsx';
import { useScrollY } from '../../hooks/useScroll.js';
import { navigation } from '../../data/navigation.js';
import { cx } from '../../utils/helpers.js';
import logo from '../../assets/images/logo.png';

export default function Navbar() {
  const { route, introDone, menuOpen, setMenuOpen } = useApp();
  const y = useScrollY();
  const overHero = route === 'home' && y < window.innerHeight * 0.8;

  return (
    <>
      <header className={cx('nav', introDone && 'is-ready', overHero ? 'is-clear' : 'is-ink', y > 12 && 'is-glass', menuOpen && 'is-open')}>
        <a className="nav-logo" href="#home" aria-label="FIKO Square home">
          <img src={logo} alt="FIKO Square" />
        </a>
        <nav className="nav-links" aria-label="Main">
          {navigation.map((item) => (
            <a key={item.id} href={item.href} className={cx('nav-link', route === item.id && 'is-active')}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="nav-burger"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={cx('menu', menuOpen && 'is-open')} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile">
          {navigation.map((item, i) => (
            <a
              key={item.id}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              style={{ transitionDelay: menuOpen ? `${120 + i * 70}ms` : '0ms' }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
