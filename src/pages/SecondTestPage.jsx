// pages/SecondTestPage.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const SecondTestPage = () => {
  const { t, i18n } = useTranslation();
  
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0' }}>
      <h1>📄 דף שני לבדיקה</h1>
      <p>שפה נוכחית: <strong>{i18n.language}</strong></p>
      <p>{t('test.title')}</p>
      <p>{t('common.hello')}</p>
      
      <div style={{ marginTop: '20px' }}>
        <Link to="/test" style={{ marginRight: '10px' }}>
          חזור לדף הראשון
        </Link>
        <button onClick={() => i18n.changeLanguage(i18n.language === 'he' ? 'en' : 'he')}>
          שנה שפה
        </button>
      </div>
    </div>
  );
};

export default SecondTestPage;