import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import orderService from '../services/orderService';
import '../styles/Navbar.css';

/**
 * Main navigation bar with authentication state, cart badge, and admin notifications
 */
const Navbar = ({ cartCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  // Track scroll for navbar background change
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch admin notification count
  useEffect(() => {
    if (user?.role === 'admin') {
      const fetchNotifications = async () => {
        try {
          const data = await orderService.getNotifications();
          setNotifications(data.count);
        } catch (err) {
          // Silently fail
        }
      };
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user?.role]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">UF</span>
          United<span className="logo-accent">Fabricators</span>
        </Link>

        <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <div className="navbar-links">
            <Link to="/" className={isActive('/')} onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/products" className={isActive('/products')} onClick={() => setMenuOpen(false)}>Products</Link>

            {user && (
              <Link to="/cart" className={`cart-link ${isActive('/cart')}`} onClick={() => setMenuOpen(false)}>
                🛒 Cart
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </Link>
            )}

            {user && user.role === 'user' && (
              <Link to="/dashboard" className={isActive('/dashboard')} onClick={() => setMenuOpen(false)}>
                Dashboard
              </Link>
            )}

            {user?.role === 'admin' && (
              <Link to="/admin" className={`notification-badge ${isActive('/admin')}`} onClick={() => setMenuOpen(false)}>
                ⚙️ Admin
                {notifications > 0 && <span className="notification-count">{notifications}</span>}
              </Link>
            )}
          </div>

          <div className="navbar-actions">
            {user ? (
              <div className="navbar-user">
                <span className="navbar-user-avatar">{user.name?.charAt(0).toUpperCase()}</span>
                <span className="navbar-user-name">{user.name}</span>
                <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
