// import React, { Suspense } from 'react';
// import { MemoryRouter } from 'react-router-dom';

// const RemoteProductApp = React.lazy(() => import('productApp/ProductApp'));

// const ProductsApp = () => {
//   return (
//     <Suspense fallback={<div>Loading Products...</div>}>
//       <MemoryRouter>
//         <RemoteProductApp />
//       </MemoryRouter>
//     </Suspense>
//   );
// };

// export default ProductsApp;


import { useEffect, useRef } from 'react';

const ProductsApp = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    import('productApp/mount').then(({ mount }) => {
      if (mounted && ref.current) {
        mount({
          el: ref.current,
          initialPath: '/products',
        });
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return <div ref={ref} />;
};

export default ProductsApp;
