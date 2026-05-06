import './Footer.css';
import { MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-info">
          <div className="footer-logo">BELUGI <span>HOTEL</span></div>
          <p className="footer-tagline">Onde a elegância encontra a serenidade.</p>
        </div>
        <div className="footer-contact">
          <div className="contact-item">
            <MapPin size={20} />
            <p>Av. Goiás, 3594 - Setor Norte Ferroviário<br/>Goiânia - GO, 74063-485</p>
          </div>
          <div className="contact-item">
            <Phone size={20} />
            <a 
              href="https://wa.me/556239910450" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="whatsapp-link"
              title="Chamar no WhatsApp"
            >
              (62) 3991-0450
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Belugi Hotel. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
