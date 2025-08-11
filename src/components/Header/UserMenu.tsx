
import React from 'react';
import './UserMenu.css';
import { useTranslation } from 'react-i18next';

interface UserMenuProps {
  open: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  userName?: string;
  onLogin: () => void;
  onRegister: () => void;
  onLogout: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ open, onClose, isLoggedIn, userName, onLogin, onRegister, onLogout }) => {
  const { t } = useTranslation();
  if (!open) return null;
  return (
    <div className="user-menu-overlay" onClick={onClose}>
      <div className="user-menu" onClick={e => e.stopPropagation()} dir="rtl">
        {isLoggedIn ? (
          <>
            <div className="user-menu-greet">{t('userMenu.hello')}, {userName}</div>
            <button className="user-menu-btn" onClick={onLogout}>{t('userMenu.logout')}</button>
          </>
        ) : (
          <>
            <button className="user-menu-btn" onClick={onLogin}>{t('userMenu.login')}</button>
            <button className="user-menu-btn" onClick={onRegister}>{t('userMenu.register')}</button>
          </>
        )}
      </div>
    </div>
  );
};

export default UserMenu;
