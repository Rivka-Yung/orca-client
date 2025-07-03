import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';

(i18n as any)
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // ⭐️ הוספת 'ar' לרשימת השפות הנתמכות - מומלץ!
    supportedLngs: ['he', 'en', 'ar'],

    fallbackLng: 'he',
    lng: 'he',

    defaultNS: 'translation',
    ns: ['translation'],

    interpolation: {
      escapeValue: false,
    },

    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },

    detection: {
      order: ['queryString', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
      caches: ['cookie'],
    },

    react: {
      useSuspense: true,
    }
  });

export default i18n;