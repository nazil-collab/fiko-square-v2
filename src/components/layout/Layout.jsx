import { useApp } from '../../context/AppContext.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ children }) {
  const { route } = useApp();
  return (
    <>
      <Navbar />
      {/* keyed on the route so every page plays its entrance */}
      <main key={route} className="page">
        {children}
      </main>
      <Footer />
    </>
  );
}
