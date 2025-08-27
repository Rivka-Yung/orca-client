
import React from 'react';
import './UserMenu.css';
import { useTranslation } from 'react-i18next';
import { FaUser, FaCog, FaSignOutAlt } from 'react-icons/fa';

interface UserMenuProps {
  open: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  userName?: string;
  onLogin: () => void;
  onRegister: () => void;
  onLogout: () => void;
  onEditProfile: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ open, onClose, isLoggedIn, userName, onLogin, onRegister, onLogout, onEditProfile }) => {
  const { t } = useTranslation();
  if (!open) return null;
  return (
    <div className="user-menu-overlay" onClick={onClose}>
      <div className="user-menu" onClick={e => e.stopPropagation()} dir="rtl">
        {isLoggedIn ? (
          <>
            <div className="user-menu-greet">
              <div className="user-avatar"><FaUser /></div>
              <div className="user-info">
                <div className="user-name">{userName}</div>
                <div className="user-greeting">{t('userMenu.hello')}</div>
              </div>
            </div>
            <div className="user-menu-divider"></div>
            <button className="user-menu-btn edit-profile-btn" onClick={() => { onEditProfile(); onClose(); }}>
              <FaCog className="btn-icon" />
              {t('userMenu.editProfile')}
            </button>
            <button className="user-menu-btn logout-btn" onClick={() => { onLogout(); onClose(); }}>
              <FaSignOutAlt className="btn-icon" />
              {t('userMenu.logout')}
            </button>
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
