
import React from 'react';
import './LangMenu.css';
import { useTranslation } from 'react-i18next';

interface LangMenuProps {
  open: boolean;
  onClose: () => void;
  currentLang: string;
  onSelect: (lang: string) => void;
}

const LangMenu: React.FC<LangMenuProps> = ({ open, onClose, currentLang, onSelect }) => {
  const { t } = useTranslation();
  const languages = [
    { code: 'he', label: t('langMenu.hebrew'), flag: '🇮🇱' },
    { code: 'en', label: t('langMenu.english'), flag: '🇬🇧' },
    { code: 'ar', label: t('langMenu.arabic'), flag: '🇦🇪' },
  ];

  if (!open) return null;
  return (
    <div className="lang-menu-overlay" onClick={onClose}>
      <div className="lang-menu" onClick={e => e.stopPropagation()} dir="rtl">
        {languages.map(lang => (
          <button
            key={lang.code}
            className={`lang-menu-btn${currentLang === lang.code ? ' active' : ''}`}
            onClick={() => onSelect(lang.code)}
          >
            <span role="img" aria-label={lang.label}>{lang.flag}</span> {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LangMenu;
