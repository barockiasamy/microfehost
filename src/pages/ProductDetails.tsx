import React from 'react';
import { Link, useParams } from 'react-router-dom';

const ProductDetails = () => {
  const params = useParams();
  const id = params.id;
  
  const products = [
    {
      id: '1',
      name: 'Laptop',
      price: '$999',
      description: 'High-performance laptop with latest processor and ample storage. Perfect for professionals and students.',
      features: ['Intel Core i7', '16GB RAM', '512GB SSD', '15.6" Display', '10-hour battery life']
    },
    {
      id: '2',
      name: 'Phone',
      price: '$699',
      description: 'Latest smartphone with advanced camera system and fast charging capabilities.',
      features: ['6.7" OLED Display', 'Triple Camera System', '5G Ready', '128GB Storage', 'Wireless Charging']
    },
    {
      id: '3',
      name: 'Tablet',
      price: '$499',
      description: 'Portable tablet device perfect for reading, entertainment, and light work.',
      features: ['10.5" Display', '8GB RAM', '256GB Storage', '10-hour battery', 'Stylus support']
    },
    {
      id: '4',
      name: 'Headphones',
      price: '$199',
      description: 'Premium wireless headphones with noise cancellation and superior sound quality.',
      features: ['Active Noise Cancellation', '30-hour battery', 'Bluetooth 5.0', 'Premium audio drivers']
    },
    {
      id: '5',
      name: 'Smartwatch',
      price: '$299',
      description: 'Advanced fitness tracking smartwatch with health monitoring features.',
      features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', '7-day battery', 'Health apps']
    },
  ];

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div style={{ padding: '2rem' }}>
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products">← Back to Products</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{product.name}</h1>
      <p style={{ fontSize: '1.5rem', color: '#007bff', fontWeight: 'bold' }}>{product.price}</p>
      <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>{product.description}</p>

      <div style={{ marginTop: '2rem' }}>
        <h3>Features:</h3>
        <ul style={{ marginTop: '0.5rem' }}>
          {product.features.map((feature, index) => (
            <li key={index} style={{ marginBottom: '0.5rem' }}>{feature}</li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <button style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Add to Cart
        </button>
        <Link to="/products" style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#6c757d',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px',
          display: 'inline-block'
        }}>
          ← Back to Products
        </Link>
      </div>
    </div>
  );
};

export default ProductDetails;