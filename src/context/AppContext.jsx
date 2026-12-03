import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const AppContext = createContext(null);

// Simple hash router: #about, #gallery, #enquire … (empty or #home = home)
const readRoute = () => {
  const h = window.location.hash.replace(/^#/, '');
  return h === '' || h === 'home' ? 'home' : h;
};

export function AppProvider({ children }) {
  const [route, setRoute] = useState(readRoute);
  // The typed-logo intro only plays when the visitor lands on the home page
  const [introDone, setIntroDone] = useState(() => readRoute() !== 'home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', !introDone || menuOpen);
  }, [introDone, menuOpen]);

  const finishIntro = useCallback(() => setIntroDone(true), []);

  return (
    <AppContext.Provider value={{ route, introDone, finishIntro, menuOpen, setMenuOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
