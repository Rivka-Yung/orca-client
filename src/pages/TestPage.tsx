import React from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../components/LanguageSelector';
import { Link } from 'react-router-dom';


// קומפוננטה חדשה לדוגמה
const ExampleComponent: React.FC = () => {
  const { t } = useTranslation();
  return <div style={{ color: 'purple', margin: '20px' }}>{t('common.hello')}</div>;
};

const TestPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <LanguageSelector />
      <h2>{t('test.title')}</h2>
      <p>{t('test.description')}</p>
      <p>{t('common.language')}: <b>{i18n.language}</b></p>
      
      <ExampleComponent />
      <div style={{ marginTop: '20px' }}>
  <Link to="/test2">
    <button>לך לדף השני</button>
  </Link>
</div>
    </div>
    
  );
};

export default TestPage;