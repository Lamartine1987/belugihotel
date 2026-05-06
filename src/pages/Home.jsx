import { Link } from 'react-router-dom';
import { rooms } from '../services/mockData';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero animate-fade-up">
        {/* Usando uma imagem super luxuosa para o fundo */}
        <div className="hero-bg" style={{ backgroundImage: "url('/hero-bg.jpg')" }}></div>
        <div className="hero-overlay"></div>
        
        <div className="container hero-content">
          <span className="subtitle" style={{ color: 'white' }}>Goiânia, Brasil</span>
          <h1>Onde a elegância<br/>encontra a serenidade.</h1>
          <Link to="/reserva" className="btn btn-outline hero-btn mt-4">
            Descubra o Belugi
          </Link>
        </div>
        
        <div className="hero-scroll-indicator">
          <span>Rolar para baixo</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Intro Section - Ultra luxury style block */}
      <section className="intro-section">
        <div className="container intro-container">
          <div className="intro-text">
            <span className="subtitle">Nossa Filosofia</span>
            <h2>Um refúgio urbano de incomparável sofisticação.</h2>
            <p>
              Localizado no vibrante coração de Goiânia, o Hotel Belugi reescreve as regras da hospitalidade de luxo. 
              Inspirado pela beleza natural e focado em um serviço personalizado e discreto, oferecemos um santuário para viajantes exigentes.
            </p>
          </div>
          <div className="intro-image-wrapper">
            <div className="intro-image" style={{ backgroundImage: "url('/hotel01.jpg')" }}></div>
          </div>
        </div>
      </section>

      {/* Rooms Section - Capella asymmetric style */}
      <section id="quartos" className="rooms-section">
        <div className="container">
          <div className="section-header center">
            <span className="subtitle">Acomodações</span>
            <h2>Santuários de Descanso</h2>
          </div>

          <div className="rooms-list">
            {rooms.map((room, index) => (
              <div key={room.id} className={`room-row ${index % 2 !== 0 ? 'reverse' : ''}`}>
                <div className="room-image-col">
                  <div className="room-image" style={{ backgroundImage: `url(${room.image})` }}></div>
                </div>
                <div className="room-info-col">
                  <div className="room-info-content">
                    <span className="subtitle">Até {room.capacity} Hóspedes</span>
                    <h3>{room.name}</h3>
                    <p className="room-desc">{room.description}</p>
                    
                    <div className="room-price-info">
                      <span className="price">R$ {room.pricePerNight}</span>
                      <span className="price-label">Por noite</span>
                    </div>

                    <Link to="/reserva" className="btn btn-outline mt-4">
                      Reservar Agora
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
