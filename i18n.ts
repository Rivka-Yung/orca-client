// i18n.ts
// This file configures i18next for React internationalization support.
// It sets up language detection, backend loading for translation files, and interpolation options.
// Supported languages: Hebrew, English, Arabic.

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { use } from "react";

i18n
    .use(Backend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        fallbackLng: 'he',
        supportedLngs: ['he', 'en', 'ar'],
        debug: typeof import.meta !== "undefined" && import.meta.env && import.meta.env.DEV,
        // interpolation: {
        //     escapeValue: false, 
        //     formatSeparator: ',',
        // },
        backend: {
           loadPath: '/locales/{{lng}}-translation.json'
        },
        detection: {
            order: ['querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
            lookupLocalStorage: 'i18nextLng',
            caches: ['cookie', 'localStorage'],

        },
        interpolation: {
            escapeValue: false,


        },
        react: {
            bindI18n: 'languageChanged loaded',
            bindI18nStore: 'added removed',
            useSuspense: true,
        },
    });
export default i18n;


