// src/index.tsx

import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // שלב 1: ייבוא ה-Provider
import { store } from './store/store';   // שלב 2: ייבוא ה-store שיצרת
import App from './App';
import './i18n';

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      {/* שלב 3: עטיפת כל האפליקציה ב-Provider */}
      <Provider store={store}>
        <Suspense fallback={<div>Loading...</div>}>
          <App />
        </Suspense>
      </Provider>
    </React.StrictMode>
  );
} else {
  console.error("Failed to find the root element. Ensure an element with id='root' exists in your HTML.");
}