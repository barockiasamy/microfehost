import React, { Suspense } from 'react';
import { MemoryRouter } from 'react-router-dom';

const RemoteProductApp = React.lazy(() => import('productApp/ProductApp'));

const ProductsApp = () => {
  return (
    <Suspense fallback={<div>Loading Products...</div>}>
      {/* <MemoryRouter>
        <RemoteProductApp />
      </MemoryRouter> */}
      <RemoteProductApp />
    </Suspense>
  );
};

export default ProductsApp;

