import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: '#007bff', marginBottom: '1rem' }}>E-Commerce Platform</h1>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
        Welcome to the enterprise micro-frontend demo application. This is the host shell that manages
        the overall application layout and routing while individual features can be loaded as separate
        micro frontends.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '3rem'
      }}>
        <div style={{
          padding: '2rem',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3 style={{ color: '#007bff', marginBottom: '1rem' }}>🛍️ Browse Products</h3>
          <p style={{ marginBottom: '1.5rem' }}>Explore our wide range of products available in the store.</p>
          <Link to="/products" style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold'
          }}>
            View Products
          </Link>
        </div>

        <div style={{
          padding: '2rem',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3 style={{ color: '#28a745', marginBottom: '1rem' }}>🔐 Authentication</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            {typeof window !== 'undefined' && localStorage.getItem('userData')
              ? 'You are logged in. Access protected features below.'
              : 'Login to access protected features and personalized content.'}
          </p>
          <Link to="/login" style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: localStorage.getItem('userData') ? '#ffc107' : '#28a745',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold'
          }}>
            {localStorage.getItem('userData') ? 'Manage Account' : 'Login'}
          </Link>
        </div>

        <div style={{
          padding: '2rem',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#f8f9fa'
        }}>
          <h3 style={{ color: '#6f42c1', marginBottom: '1rem' }}>📱 Micro Frontends</h3>
          <p style={{ marginBottom: '1.5rem' }}>
            This application demonstrates micro frontend architecture where different features
            can be developed and deployed independently.
          </p>
          <div style={{ fontSize: '0.9rem', color: '#6c757d' }}>
            <p>• Product MFE (coming soon)</p>
            <p>• Cart MFE (coming soon)</p>
            <p>• User Profile MFE (coming soon)</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center', color: '#6c757d' }}>
        <p>Navigate using the menu above or explore the features using the cards above.</p>
      </div>
    </div>
  );
};

export default Home;
