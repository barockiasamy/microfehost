import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Unauthorized</h2>
      <p>You do not have permission to access this page.</p>

      <Link to="/">Go back to Home</Link>
    </div>
  );
};

export default Unauthorized;
