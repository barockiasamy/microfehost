import React from 'react';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const products = [
    { id: 1, name: 'Laptop', price: '$999', description: 'High-performance laptop' },
    { id: 2, name: 'Phone', price: '$699', description: 'Latest smartphone' },
    { id: 3, name: 'Tablet', price: '$499', description: 'Portable tablet device' },
    { id: 4, name: 'Headphones', price: '$199', description: 'Wireless headphones' },
    { id: 5, name: 'Smartwatch', price: '$299', description: 'Fitness tracking watch' },
  ];

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Products</h1>
      <p>Available products in our e-commerce platform.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
            <h3>{product.name}</h3>
            <p><strong>Price:</strong> {product.price}</p>
            <p>{product.description}</p>
            <Link to={`/products/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Link to="/">← Back to Home</Link>
      </div>
    </div>
  );
};

export default ProductList;