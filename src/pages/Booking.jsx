import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { rooms } from '../services/mockData';
import { bookingService } from '../services/bookingService';
import { CalendarCheck, User, Mail, Phone, Users, Clock, Info, CheckCircle2 } from 'lucide-react';
import './Booking.css';

export default function Booking() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    roomId: rooms[0]?.id || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await bookingService.createBooking(formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 4000);
    } catch (error) {
      console.error('Erro ao criar reserva', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="booking-page-wrapper">
        <div className="booking-bg" style={{ backgroundImage: "url('/hotel01.jpg')" }}></div>
        <div className="booking-page container animate-fade-in">
          <div className="glass-card success-message">
            <CalendarCheck size={80} className="success-icon animate-bounce" />
            <h2>Reserva Solicitada!</h2>
            <p>Sua reserva foi enviada com sucesso e está pendente de aprovação. Nossa equipe entrará em contato em breve.</p>
            <div className="loading-bar"></div>
            <p className="redirect-text">Redirecionando para a página inicial...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page-wrapper">
      {/* Background Image specific to this page */}
      <div className="booking-bg" style={{ backgroundImage: "url('/hotel01.jpg')" }}></div>
      <div className="booking-overlay"></div>

      <div className="booking-page container animate-fade-in">
        <div className="booking-header">
          <h2>Garanta sua Estadia</h2>
          <p>O luxo e a serenidade do Belugi aguardam por você.</p>
        </div>

        <div className="glass-container">
          <div className="glass-form-section">
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label"><User size={16} className="inline-icon"/> Nome Completo</label>
                  <input 
                    type="text" 
                    name="guestName"
                    required 
                    className="glass-input" 
                    value={formData.guestName}
                    onChange={handleChange}
                    placeholder="Ex: João da Silva"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label"><Mail size={16} className="inline-icon"/> E-mail</label>
                  <input 
                    type="email" 
                    name="email"
                    required 
                    className="glass-input" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="joao@exemplo.com"
                  />
                </div>
                <div className="form-group flex-1">
                  <label className="form-label"><Phone size={16} className="inline-icon"/> Telefone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required 
                    className="glass-input" 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(62) 99999-9999"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label">Data de Check-in</label>
                  <input 
                    type="date" 
                    name="checkIn"
                    required 
                    className="glass-input" 
                    value={formData.checkIn}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group flex-1">
                  <label className="form-label">Data de Check-out</label>
                  <input 
                    type="date" 
                    name="checkOut"
                    required 
                    className="glass-input" 
                    value={formData.checkOut}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label"><Users size={16} className="inline-icon"/> Hóspedes</label>
                  <input 
                    type="number" 
                    name="guests"
                    min="1"
                    max="5"
                    required 
                    className="glass-input" 
                    value={formData.guests}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group flex-2">
                  <label className="form-label">Acomodação</label>
                  <select 
                    name="roomId"
                    required 
                    className="glass-select" 
                    value={formData.roomId}
                    onChange={handleChange}
                  >
                    {rooms.map(room => (
                      <option key={room.id} value={room.id} className="dark-option">
                        {room.name} - R$ {room.pricePerNight}/noite
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn glass-btn-primary submit-btn" disabled={loading}>
                {loading ? 'Processando...' : 'Confirmar Reserva'}
              </button>
            </form>
          </div>
          
          <div className="glass-info-section">
            <div className="info-content">
              <h3><Info size={20} className="inline-icon"/> Informações Importantes</h3>
              
              <div className="info-item">
                <Clock size={18} className="info-icon" />
                <div>
                  <strong>Horários</strong>
                  <p>Check-in a partir das 14:00<br/>Check-out até as 12:00</p>
                </div>
              </div>
              
              <div className="info-item">
                <CheckCircle2 size={18} className="info-icon" />
                <div>
                  <strong>Cancelamento</strong>
                  <p>Cancelamento 100% gratuito se realizado até 48h antes do check-in.</p>
                </div>
              </div>

              <div className="info-item">
                <CheckCircle2 size={18} className="info-icon" />
                <div>
                  <strong>Café da Manhã</strong>
                  <p>Incluso apenas em categorias Luxo e Premium. Consulte no balcão para avulso.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
