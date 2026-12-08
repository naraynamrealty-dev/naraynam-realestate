import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import InquiryModal from './InquiryModal';

const Navbar = () => {
  const location = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  return (
    <>
      <header className="glass-nav">
        <div className="navbar">
          <Link to="/" className="logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: 'var(--primary)' }}>
              <path d="M2 22H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 2L3 9V22H21V9L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 14H15V22H9V14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 7H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Narayanam<span>.</span>
          </Link>
          
          <nav className="nav-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/properties" className={`nav-link ${location.pathname === '/properties' ? 'active' : ''}`}>
              Properties
            </Link>
            {user && user.isAdmin && (
              <>
                <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>
                  Admin Portal
                </Link>
                <button 
                  onClick={logout} 
                  className="nav-link" 
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: '500' }}
                >
                  Logout
                </button>
              </>
            )}
            <button onClick={() => setModalOpen(true)} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', marginLeft: '1rem', fontSize: '0.75rem' }}>
              Inquire Now
            </button>
          </nav>
        </div>
      </header>

      <InquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Navbar;
