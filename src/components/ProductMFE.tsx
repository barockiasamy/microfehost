import React, { useEffect, useState, lazy, Suspense } from 'react';
// import { ErrorBoundary } from 'react-error-boundary';

// // Lazy load the remote components
// const ProductList = lazy(() => import('productMfe/ProductList'));
// const ProductDetails = lazy(() => import('productMfe/ProductDetails'));
// const NotFound = lazy(() => import('productMfe/NotFound'));

// interface ProductMFEProps {
//   route?: 'list' | 'detail' | 'notfound';
//   productId?: string;
// }

// export function ProductMFE({ route = 'list', productId }: ProductMFEProps) {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   console.log('ProductMFE: Component rendering with route:', route);

//   useEffect(() => {
//     // Initialize the remote module
//     const initRemote = async () => {
//       try {
//         console.log('ProductMFE: Initializing remote module...');
//         // Wait for the remote to be ready
//         await new Promise((resolve) => {
//           const checkRemote = () => {
//             console.log('ProductMFE: Checking if remote is ready...');
//             if ((window as any).productMfe) {
//               console.log('ProductMFE: Remote is ready!');
//               resolve(true);
//             } else {
//               setTimeout(checkRemote, 100);
//             }
//           };
//           checkRemote();
//         });
//         setLoading(false);
//         console.log('ProductMFE: Remote initialization complete');
//       } catch (err) {
//         console.error('ProductMFE: Error initializing remote:', err);
//         setError('Failed to load Product MFE');
//         setLoading(false);
//       }
//     };

//     initRemote();
//   }, [route, productId]);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-red-600">{error}</div>
//       </div>
//     );
//   }

//   console.log('ProductMFE: Rendering component, loading:', loading, 'error:', error);

//   if (loading) {
//     console.log('ProductMFE: Showing loading spinner');
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (error) {
//     console.log('ProductMFE: Showing error message');
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-red-600">{error}</div>
//       </div>
//     );
//   }

//   console.log('ProductMFE: Rendering remote components');
//   return (
//     <ErrorBoundary
//       fallback={<div>Error loading Product MFE</div>}
//       onError={(error) => console.error('Product MFE Error:', error)}
//     >
//       <Suspense fallback={
//         <div className="flex items-center justify-center min-h-[400px]">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//         </div>
//       }>
//         {route === 'list' && <ProductList />}
//         {route === 'detail' && productId && <ProductDetails />}
//         {route === 'notfound' && <NotFound />}
//       </Suspense>

//     </ErrorBoundary>
//   );
// }


export function ProductMFE() {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Product MFE</h2>
      <p>This is a placeholder for the Product Micro Frontend.</p>
      <p>In a real implementation, this component would dynamically load and render the Product MFE based on the route.</p>
    </div>
  );
}