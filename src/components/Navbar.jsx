import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();

  // Se não estiver na home, a navbar deve ser sempre "sticky" (fundo branco)
  // pois outras páginas não têm um banner escuro grande no topo.
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    if (isHomePage) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isHomePage]);

  const navbarClass = `navbar ${isSticky || !isHomePage ? 'sticky' : ''}`;

  return (
    <nav className={navbarClass}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          Belugi<span>Hotel</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">O Hotel</Link>
          <a href="#quartos" className="nav-link">Acomodações</a>
          <Link to="/reserva" className="nav-reserve-btn">
            Reservar
          </Link>
          <Link to="/admin" className="admin-link" title="Painel Admin">
            <User size={18} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
