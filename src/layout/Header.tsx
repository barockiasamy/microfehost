import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={{
      padding: '1rem 2rem',
      borderBottom: "1px solid #ccc",
      backgroundColor: '#f8f9fa',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <h2 style={{ margin: 0 }}>🛒 My E-Commerce</h2>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>Home</Link>
          <Link to="/products" style={{ textDecoration: 'none', color: '#007bff' }}>Products</Link>
          {isAuthenticated && (
            <>
              <Link to="/cart" style={{ textDecoration: 'none', color: '#007bff' }}>Cart</Link>
              <Link to="/profile" style={{ textDecoration: 'none', color: '#007bff' }}>Profile</Link>
            </>
          )}
        </nav>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {isAuthenticated ? (
          <>
            <span style={{ color: '#6c757d' }}>Welcome, {user?.name}</span>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <button
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                textDecoration: 'none'
              }}
            >
              Login
            </button>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
