import React, { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LanguageSelector from './components/LanguageSelector';
//import TestPage from './pages/TestPage';
//import SecondTestPage from './pages/SecondTestPage';
import './i18n';
import './App.css';

// App Component
// Main React application component with internationalization support using i18next.
const App: React.FC = () => {

  const { t, i18n } = useTranslation();

  // Set document direction and language attribute on language change
  useEffect(() => {
    const isRTL = i18n.language === 'ar' || i18n.language === 'he';
    document.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    // Suspense for loading translations
    <Suspense fallback={<div>{t('common.loading')}</div>}>
      <Router>
        <div className="app">
          <header className="app-header">
            {/* Main translated title */}
            <h1>{t('home.title')}</h1>
            {/* Language selector component */}
            <LanguageSelector />
          </header>
          <main className="app-main">
            {/* Navigation with translated links */}
            <nav className="navigation">
              <h3>{t('navigation.home')}</h3>
              <ul>
                <li><Link to="/">{t('navigation.home')}</Link></li>
                <li><Link to="/test">Test Page</Link></li>
                <li><Link to="/test2">Second Test Page</Link></li>
                <li><a href="#">{t('navigation.about')}</a></li>
                <li><a href="#">{t('navigation.contact')}</a></li>
                <li><a href="#">{t('navigation.settings')}</a></li>
              </ul>
            </nav>
            <Routes>
              <Route path="/" element={
                <>
                  {/* Welcome section with translated texts */}
                  <section className="welcome-section">
                    <h2>{t('home.welcome')}</h2>
                    <p>{t('home.description')}</p>
                  </section>

                  {/* Demo form with translated fields */}
                  <section className="demo-section">
                    <h3>{t('forms.name')}</h3>
                    <form>
                      <div className="form-group">
                        <label>{t('forms.name')}:</label>
                        <input type="text" placeholder={t('forms.name')} />
                      </div>
                      <div className="form-group">
                        <label>{t('forms.email')}:</label>
                        <input type="email" placeholder={t('forms.email')} />
                      </div>
                      <div className="form-group">
                        <label>{t('forms.message')}:</label>
                        <textarea placeholder={t('forms.message')}></textarea>
                      </div>
                      <button type="submit">{t('forms.submit')}</button>
                      <button type="button">{t('common.cancel')}</button>
                    </form>
                  </section>

                  {/* Demo messages section */}
                  <section className="messages-demo">
                    <h3>{t('messages.success')}</h3>
                    <div className="message success">{t('messages.saved')}</div>
                    <div className="message error">{t('messages.error')}</div>
                  </section>
                </>
              } />
              {/*<Route path="/test" element={<TestPage />} />
              <Route path="/test2" element={<SecondTestPage />} />*/}
            </Routes>
          </main>
          <footer className="app-footer">
            {/* Footer with translated texts */}
            <p>{t('common.welcome')} | {t('language.select')}</p>
          </footer>
        </div>
      </Router>
    </Suspense>
  );
};

export default App;
