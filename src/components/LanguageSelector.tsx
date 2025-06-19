// LanguageSelector.tsx
// This component renders language selection buttons for the app.
// It uses i18next to change the language and updates the document direction (RTL/LTR) accordingly.

import React from 'react';
import { useTranslation } from 'react-i18next';
import '../LanguageSelector.css';

// Language option type definition
interface LanguageOption {
  code: string;
  name: string;
  flag: string;
}

// List of supported languages
const languages: LanguageOption[] = [
  { code: 'he', name: 'עברית', flag: '🇮🇱' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

const LanguageSelector: React.FC = () => {
  const { i18n, t } = useTranslation();

  // Handle language change and update document direction
  const handleLanguageChange = (code: string) => {
    console.log('Changing language to:', code);
    i18n.changeLanguage(code);
    document.documentElement.dir = code === 'ar' || code === 'he' ? 'rtl' : 'ltr';
    localStorage.setItem('i18nextLng', code);
    console.log('Document direction set to:', document.documentElement.dir);
    console.log('localStorage i18nextLng:', localStorage.getItem('i18nextLng'));
  };

  return (
    <div className="flex items-center gap-2">
      {languages.map(lang => (
        <button
          key={lang.code}
          onClick={() => handleLanguageChange(lang.code)}
          className={`px-3 py-2 rounded-md text-sm font-medium transition-colors
          flex items-center gap-2 
          ${i18n.language === lang.code
              ? 'bg-blue-100 text-blue-700'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
        >
          <span>{lang.flag}</span>
          <span>{lang.name}</span>
        </button>

      ))}
    </div>
  );
};

export default LanguageSelector;

