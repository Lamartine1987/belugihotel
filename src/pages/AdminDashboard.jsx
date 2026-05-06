import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingService } from '../services/bookingService';
import { LogOut, Check, X, Clock, LayoutDashboard, Calendar as CalIcon } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import './Admin.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check auth
    if (!localStorage.getItem('belugi_admin_auth')) {
      navigate('/admin');
      return;
    }
    loadBookings();
  }, [navigate]);

  const loadBookings = async () => {
    setLoading(true);
    const data = await bookingService.getBookings();
    setBookings(data);
    setLoading(false);
  };

  const handleStatusChange = async (id, newStatus) => {
    await bookingService.updateBookingStatus(id, newStatus);
    loadBookings();
  };

  const handleLogout = () => {
    localStorage.removeItem('belugi_admin_auth');
    navigate('/admin');
  };

  const formatDate = (dateString) => {
    try {
      return format(parseISO(dateString), "dd 'de' MMM, yyyy", { locale: ptBR });
    } catch {
      return dateString;
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'Confirmada') return <span className="badge badge-success">Confirmada</span>;
    if (status === 'Cancelada') return <span className="badge badge-error">Cancelada</span>;
    return <span className="badge badge-warning">Pendente</span>;
  };

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Admin Belugi</h2>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <LayoutDashboard size={20} /> Dashboard
          </a>
          <a href="#" className="nav-item">
            <CalIcon size={20} /> Reservas
          </a>
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="btn-logout">
            <LogOut size={18} /> Sair
          </button>
        </div>
      </aside>

      <main className="admin-content">
        <header className="content-header">
          <h1>Gestão de Reservas</h1>
          <p>Acompanhe e gerencie as solicitações dos clientes.</p>
        </header>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total de Reservas</h3>
            <div className="stat-value">{bookings.length}</div>
          </div>
          <div className="stat-card">
            <h3>Pendentes</h3>
            <div className="stat-value pending">{bookings.filter(b => b.status === 'Pendente').length}</div>
          </div>
        </div>

        <div className="bookings-table-container">
          {loading ? (
            <div className="loading-state">Carregando reservas...</div>
          ) : bookings.length === 0 ? (
            <div className="empty-state">Nenhuma reserva encontrada.</div>
          ) : (
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>Hóspede</th>
                  <th>Contato</th>
                  <th>Período</th>
                  <th>Quarto</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td>
                      <div className="guest-name">{booking.guestName}</div>
                      <div className="guest-pax">{booking.guests} pessoa(s)</div>
                    </td>
                    <td>
                      <div className="contact-info">{booking.email}</div>
                      <div className="contact-info">{booking.phone}</div>
                    </td>
                    <td>
                      <div className="date-info">In: {formatDate(booking.checkIn)}</div>
                      <div className="date-info">Out: {formatDate(booking.checkOut)}</div>
                    </td>
                    <td>Quarto ID: {booking.roomId}</td>
                    <td>{getStatusBadge(booking.status)}</td>
                    <td className="actions-cell">
                      {booking.status === 'Pendente' && (
                        <>
                          <button 
                            className="action-btn approve" 
                            title="Confirmar Reserva"
                            onClick={() => handleStatusChange(booking.id, 'Confirmada')}
                          >
                            <Check size={16} />
                          </button>
                          <button 
                            className="action-btn reject" 
                            title="Cancelar Reserva"
                            onClick={() => handleStatusChange(booking.id, 'Cancelada')}
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
