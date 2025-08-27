import React, { useState } from 'react';
import './Header.css';
import Sidebar from './Sidebar';
import UserMenu from './UserMenu';
import LangMenu from './LangMenu';
import { useAppSelector, useAppDispatch } from '../../store/reduxHooks';
import { clearUser } from '../../store/slices/userSlice';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaUser } from 'react-icons/fa';

const Header: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const user = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || localStorage.getItem('lang') || 'he';

  let userRole: 'skipper' | 'manager' | null = null;
  if (user) {
    if (user.userType === 1) userRole = 'manager';
    if (user.userType === 2) userRole = 'skipper';
  }
  const isLoggedIn = !!user;
  const userName = user?.name || '';
  const currentPath = window.location.pathname;

  const goTo = (path: string) => {
    navigate(path);
  };

  const handleLangSelect = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
    setLangMenuOpen(false);
  };

  const handleEditProfile = () => {
    navigate('/profile');
  };

  return (
    <header className="main-header">
      {/* Hamburger + Sidebar */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <button
          className="nav-icon"
          aria-label={t('header.navigationMenu')}
          onClick={() => setSidebarOpen((v) => !v)}
        >
          <span className="hamburger-icon">☰</span>
        </button>
        {sidebarOpen && (
          <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 200 }}>
            <Sidebar
              open={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              role={userRole}
              currentPath={currentPath}
            />
          </div>
        )}
      </div>
      {/* Logo */}
      <div
        className="header-logo"
        tabIndex={0}
        role="button"
        onClick={() => {
          if (!userRole) goTo('/login');
          else if (userRole === 'manager') goTo('/dashboard-manager');
          else goTo('/dashboard-skipper');
        }}
      >
        {t('header.logo')}
      </div>
      {/* User Icon + UserMenu */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <div className="header-user-area" onClick={() => setUserMenuOpen((v) => !v)}>
          <span className="user-icon"><FaUser /></span>
          {isLoggedIn && <span style={{ marginRight: 6 }}>{`${t('header.greeting')}${userName ? `, ${userName}` : ''}`}</span>}
        </div>
        {userMenuOpen && (
          <div style={{ position: 'absolute', top: '100%', right: 0, zIndex: 200 }}>
            <UserMenu
              open={userMenuOpen}
              onClose={() => setUserMenuOpen(false)}
              isLoggedIn={isLoggedIn}
              userName={userName}
              onLogin={() => goTo('/login')}
              onRegister={() => goTo('/register')}
              onLogout={() => { 
                dispatch(clearUser()); 
                localStorage.removeItem('user'); 
                goTo('/login'); 
              }}
              onEditProfile={handleEditProfile}
            />
          </div>
        )}
      </div>
      {/* Language Switcher + LangMenu */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <div
          className="header-lang-switcher"
          onClick={() => setLangMenuOpen((v) => !v)}
          tabIndex={0}
          role="button"
        >
          {currentLang === 'he' && (<span><span role="img" aria-label="עברית">🇮🇱</span> עברית</span>)}
          {currentLang === 'en' && (<span><span role="img" aria-label="English">🇬🇧</span> English</span>)}
          {currentLang === 'ar' && (<span><span role="img" aria-label="العربية">🇦🇪</span> العربية</span>)}
        </div>
        {langMenuOpen && (
          <div style={{ position: 'absolute', top: '100%', right: 0, zIndex: 200 }}>
            <LangMenu
              open={langMenuOpen}
              onClose={() => setLangMenuOpen(false)}
              currentLang={currentLang}
              onSelect={handleLangSelect}
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
