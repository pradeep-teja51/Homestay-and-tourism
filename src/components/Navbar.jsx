import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Search, User, Menu, X, Globe } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed-navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="logo">
          <Zap className="logo-icon" fill="var(--secondary)" />
          <span className="text-gradient">Wayfinder</span>
        </Link>

        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
          <Link to="/search" onClick={() => setIsMenuOpen(false)}>Discover</Link>
          <Link to="/host" onClick={() => setIsMenuOpen(false)}>Host</Link>
          <Link to="/admin" className="admin-pill" onClick={() => setIsMenuOpen(false)}>Admin Console</Link>
        </div>

        <div className="nav-actions">
          <Link to="/auth" className="profile-trigger">
            <User size={18} />
            <span>Account</span>
          </Link>
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <style jsx>{`
        .fixed-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 25px 0;
          transition: var(--transition);
        }

        .scrolled {
          padding: 15px 0;
          border-bottom: 1px solid var(--border);
        }

        .nav-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 1.6rem;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .logo-icon {
          color: var(--secondary);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 40px;
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-muted);
        }

        .nav-links a {
          transition: var(--transition);
        }

        .nav-links a:hover {
          color: var(--primary);
        }

        .admin-pill {
          background: var(--bg);
          color: var(--primary) !important;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border);
          font-size: 0.85rem;
        }

        .admin-pill:hover {
          background: var(--primary) !important;
          color: white !important;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .profile-trigger {
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--primary-dark);
          color: white !important;
          padding: 10px 20px;
          border-radius: var(--radius-md);
          font-weight: 700;
          font-size: 0.9rem;
          box-shadow: var(--shadow-md);
        }

        .profile-trigger:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          background: var(--primary);
        }

        .menu-toggle {
          display: none;
          color: var(--text);
          background: none;
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 20px;
            right: 20px;
            background: white;
            flex-direction: column;
            padding: 30px;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            border: 1px solid var(--border);
            gap: 20px;
            text-align: center;
          }

          .nav-links.open {
            display: flex;
          }

          .menu-toggle {
            display: flex;
          }
          
          .profile-trigger span { display: none; }
          .profile-trigger { padding: 10px; border-radius: 50%; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
