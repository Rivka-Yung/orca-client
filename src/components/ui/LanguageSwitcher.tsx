// src/components/ui/LanguageSwitcher.tsx

import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
// import './LanguageSwitcher.css'; // ניצור קובץ CSS בסיסי לעיצוב

const LanguageSwitcher: React.FC = () => {
  // קבלת האובייקט i18n שמכיל את כל הפונקציונליות
  const { i18n } = useTranslation();

  // פונקציה שמטפלת בלחיצה על כפתור ומחליפה שפה
  const changeLanguage = (lng: 'he' | 'en') => {
    i18n.changeLanguage(lng);
  };

  // אפקט צד שרץ בכל פעם שהשפה (i18n.language) משתנה
  // הוא דואג לעדכן את תכונת ה-dir של תגית ה-<html> הראשית
  useEffect(() => {
    document.documentElement.dir = i18n.dir();
  }, [i18n, i18n.language]);

  return (
    <div className="language-switcher">
      <button 
        onClick={() => changeLanguage('he')} 
        disabled={i18n.language === 'he'}
        className={i18n.language === 'he' ? 'active' : ''}
      >
        עברית
      </button>
      <button 
        onClick={() => changeLanguage('en')} 
        disabled={i18n.language === 'en'}
        className={i18n.language === 'en' ? 'active' : ''}
      >
        English
      </button>
    </div>
  );
};

export default LanguageSwitcher;