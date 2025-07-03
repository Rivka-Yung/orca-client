import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// import './index.css'; // אם תוסיפי קובץ CSS גלובלי
import './i18n';

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <Suspense fallback={<div>Loading...</div>}>
        <App />
      </Suspense>
    </React.StrictMode>
  );
} else {
  console.error("Failed to find the root element. Ensure an element with id='root' exists in your HTML.");
}