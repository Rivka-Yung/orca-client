// src/i18next.d.ts

// ⭐️ מייבאים ישירות את קובץ ה-JSON כדי ללמוד את המבנה שלו
import type translation from '../public/locales/he/translation.json';

declare module 'react-i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    // מגדירים את הטיפוס של המשאבים שלנו על בסיס קובץ ה-JSON שיובא
    resources: {
      translation: typeof translation;
    };
  }
}