import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Sun, Moon, LogOut, LayoutDashboard, Home, Zap, Info, HelpCircle, ClipboardCheck, LayoutGrid } from 'lucide-react';
import './Header.css';

export default function Header() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header glass-panel">
      <div className="header-inner container">
        <Link to="/" className="header-logo">
          <Zap size={24} className="logo-icon" />
          <span className="logo-text">AutoDev AI</span>
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link"><Home size={16} /> Home</Link>
          <Link to="/templates" className="nav-link"><LayoutGrid size={16} /> Templates</Link>
          <Link to="/requirements" className="nav-link"><ClipboardCheck size={16} /> Requirements</Link>
          <Link to="/about" className="nav-link"><Info size={16} /> About</Link>
          <Link to="/help" className="nav-link"><HelpCircle size={16} /> Help</Link>
          {user && (
            <Link to="/dashboard" className="nav-link"><LayoutDashboard size={16} /> Dashboard</Link>
          )}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.username}</span>
              <button className="btn-secondary" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/signup" className="btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
