import React from 'react';
import { useContext } from 'react';
import { AuthContext, useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login({
      userId: 'u123',
      name: 'John Doe',
      token: 'fake-jwt-token',
    });

    navigate('/');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Login</h2>
      <p>This authentication is handled by the Host Shell.</p>

      <button onClick={handleLogin} style={{
        padding: '0.75rem 1.5rem',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}>
        Login
      </button>
    </div>
  );
};

export default Login;
