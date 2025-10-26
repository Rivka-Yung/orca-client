import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../../store/reduxHooks';

const Settings: React.FC = () => {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.user);
  
  const userRole = user?.userType === 1 ? 'manager' : user?.userType === 2 ? 'skipper' : 'unknown';

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '24px', fontSize: '28px', fontWeight: 'bold' }}>
        {t('sidebar.settings')}
      </h1>
      
      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '40px', 
        borderRadius: '8px',
        border: '2px dashed #ccc'
      }}>
        <h2 style={{ color: '#666', marginBottom: '16px' }}>
          הגדרות כלליות
        </h2>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <p style={{ color: '#999' }}>
            דף זה בפיתוח ויכיל הגדרות מערכת
          </p>
        </div>
        
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '20px', 
          borderRadius: '4px',
          marginTop: '20px' 
        }}>
          <h3 style={{ marginBottom: '12px', fontSize: '18px' }}>פרטי משתמש נוכחי:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '8px' }}>
              <strong>שם:</strong> {user?.name || 'לא זמין'}
            </li>
            <li style={{ marginBottom: '8px' }}>
              <strong>דוא&quot;ל:</strong> {user?.email || 'לא זמין'}
            </li>
            <li style={{ marginBottom: '8px' }}>
              <strong>תפקיד:</strong> {userRole === 'manager' ? 'מנהל' : userRole === 'skipper' ? 'סקיפר' : 'לא מוגדר'}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Settings;