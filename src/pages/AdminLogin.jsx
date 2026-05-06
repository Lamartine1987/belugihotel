import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, UserCircle } from 'lucide-react';
import './Admin.css';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulação de login - a senha é admin123
    if (password === 'admin123') {
      localStorage.setItem('belugi_admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Senha incorreta. Tente novamente.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-card animate-fade-in">
        <div className="login-header">
          <UserCircle size={48} className="login-icon" />
          <h2>Painel Administrativo</h2>
          <p>Belugi Hotel</p>
        </div>
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label">Senha de Acesso</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input 
                type="password" 
                className="form-control" 
                placeholder="Digite a senha (admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <span className="error-text">{error}</span>}
          </div>
          
          <button type="submit" className="btn btn-primary btn-block">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
