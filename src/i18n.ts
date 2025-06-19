// i18n.ts
// This file configures i18next for React internationalization support.
// It sets up language detection, backend loading for translation files, and interpolation options.
// Supported languages: Hebrew, English, Arabic.

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
    .use(Backend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        fallbackLng: 'he',
        supportedLngs: ['he', 'en', 'ar'],
        interpolation: {
            escapeValue: false, 
            formatSeparator: ',',
        },
        backend: {
            loadPath: '/locales/{{lng}}/translation.json', // טעינה דינאמית של קובצי JSON
        },
        detection: {
            order: ['querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
            lookupLocalStorage: 'i18nextLng',
            caches: ['cookie', 'localStorage'],
        }
    });

export default i18n;


