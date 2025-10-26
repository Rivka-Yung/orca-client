import React from 'react';
import { useTranslation } from 'react-i18next';

const Skippers: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '24px', fontSize: '28px', fontWeight: 'bold' }}>
        {t('sidebar.skippers')}
      </h1>
      
      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '40px', 
        borderRadius: '8px',
        textAlign: 'center',
        border: '2px dashed #ccc'
      }}>
        <h2 style={{ color: '#666', marginBottom: '16px' }}>
          דף ניהול סקיפרים
        </h2>
        <p style={{ color: '#999' }}>
          דף זה בפיתוח ויכיל את כל פונקציות ניהול הסקיפרים
        </p>
      </div>
    </div>
  );
};

export default Skippers;