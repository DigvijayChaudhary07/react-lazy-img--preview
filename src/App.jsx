import { lazy, Suspense } from 'react';

// Artificial startup delay so the Suspense fallback is visible for learning.
// In real apps, lazy-loaded chunks may already load very fast from local dev server.
const Img = lazy(
  () =>
    new Promise((resolve) => {
      setTimeout(() => resolve(import('./Img')), 2000);
    })
);

const App = () => {
  return (
    <div style={{ maxWidth: 540, margin: '32px auto', padding: 12, fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>React Lazy Image Preview</h1>

      <Suspense fallback={<p>Loading preview component...</p>}>
        <Img />
      </Suspense>
    </div>
  );
};

export default App;
