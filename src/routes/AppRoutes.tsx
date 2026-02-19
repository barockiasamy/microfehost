import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home';
import { ProductMFE } from '../components/ProductMFE';
import Login from '../pages/Login';
import Unauthorized from '../pages/Unauthorized';
import ProductsApp from '../mfe/ProductsApp';

const AppRoutes = () => {
  console.log('AppRoutes: Component rendering...');

  return (<>
    <Routes>
      {/* Default route */}
      <Route path="/" element={<Home />} />

      {/* Authentication routes */}
      <Route path="/login" element={<Login />} />

      {/* Product MFE */}
      <Route path="/products/*" element={<ProductsApp />} />

      
      {/* <Route path="/products" element={
        <div>
          <h2>Debug: About to render ProductMFE with route="list"</h2>
          <ProductMFE route="list" />
        </div>
      } />
      <Route path="/products/:id" element={
        <div>
          <h2>Debug: About to render ProductMFE with route="detail"</h2>
          <ProductMFE route="detail" />
        </div>
      } /> */}

      {/* Protected route example */}
      <Route path="/cart" element={
        <div style={{ padding: '2rem' }}>
          <h2>Shopping Cart</h2>
          <p>This would be a protected route requiring authentication.</p>
          <p>Cart functionality would be implemented in a separate MFE.</p>
        </div>
      } />

      {/* Protected route example */}
      <Route path="/profile" element={
        <div style={{ padding: '2rem' }}>
          <h2>User Profile</h2>
          <p>This would be a protected route requiring authentication.</p>
          <p>Profile functionality would be implemented in a separate MFE.</p>
        </div>
      } />

      {/* Redirect example */}
      <Route path="/home" element={<Navigate to="/" replace />} />

      {/* 404 - using Micro Frontend */}
      <Route path="*" element={<ProductMFE route="notfound" />} />
    </Routes>
    </>
  );
};

export default AppRoutes;
