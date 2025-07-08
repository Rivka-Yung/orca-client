import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend'; // 1. מייבאים את הפלאגין החדש


(i18n as any)
  .use(HttpApi) // 2. מוסיפים את הפלאגין לשרשרת
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // ⭐️ שימו לב: אין יותר אובייקט 'resources' כאן!

    fallbackLng: 'he',
    lng: 'he',

    // מגדיר את ה-namespace הראשי
    defaultNS: 'translation',
    ns: ['translation'],

    interpolation: {
      escapeValue: false,
    },

    // 3. הגדרות עבור ה-http-backend
    backend: {
      // הנתיב לקבצי התרגום בתוך תיקיית 'public'
      // {{lng}} -> יוחלף בקוד השפה (he, en)
      // {{ns}} -> יוחלף בשם ה-namespace (translation)
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },

    detection: {
      order: ['queryString', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
      caches: ['cookie'],
    },

    // מפעילים את Suspense כדי להציג fallback UI בזמן טעינת התרגומים
    react: {
      useSuspense: true,
    }
  });

export default i18n;