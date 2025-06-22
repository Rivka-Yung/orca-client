// LanguageSelector.tsx
// This component renders language selection dropdown for the app.
// It uses i18next to change the language and updates the document direction (RTL/LTR) accordingly.

import React, { useState, useRef, useEffect } from 'react';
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
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Get current language details
  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[1];

  // Handle language change and update document direction
  const handleLanguageChange = (code: string) => {
    console.log('Changing language to:', code);
    i18n.changeLanguage(code);
    document.documentElement.dir = code === 'ar' || code === 'he' ? 'rtl' : 'ltr';
    localStorage.setItem('i18nextLng', code);
    console.log('Document direction set to:', document.documentElement.dir);
    console.log('localStorage i18nextLng:', localStorage.getItem('i18nextLng'));
    setIsOpen(false); // Close dropdown after selection
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="language-dropdown" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="language-dropdown-trigger"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="language-current">
          <span className="language-flag">{currentLanguage.flag}</span>
          <span className="language-name">{currentLanguage.name}</span>
        </span>
        <span className={`language-arrow ${isOpen ? 'language-arrow-up' : ''}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="language-dropdown-menu" role="listbox">
          {languages.map(lang => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`language-dropdown-item ${
                i18n.language === lang.code ? 'language-dropdown-item-active' : ''
              }`}
              role="option"
              aria-selected={i18n.language === lang.code}
            >
              <span className="language-flag">{lang.flag}</span>
              <span className="language-name">{lang.name}</span>
              {i18n.language === lang.code && (
                <span className="language-checkmark">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;