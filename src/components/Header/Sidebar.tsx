
import React from 'react';
import './Sidebar.css';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  role: 'skipper' | 'manager' | null;
  currentPath: string;
}

const sidebarLinks = (t: any, isLoggedIn: boolean, role: 'skipper' | 'manager' | null) => {
  if (!isLoggedIn) {
    return [
      { label: t('sidebar.login'), path: '/login' },
      { label: t('sidebar.register'), path: '/register' },
    ];
  }
  if (role === 'skipper') {
    return [
      { label: t('sidebar.settings'), path: '/settings' },
    ];
  }
  if (role === 'manager') {
    return [
      { label: t('sidebar.dashboard'), path: '/dashboard-manager' },
      { label: t('sidebar.sailings'), path: '/dashboard-skipper' },
      { label: t('sidebar.skippers'), path: '/skippers' },
      { label: t('sidebar.newOrder'), path: '/new-order' },
      { label: t('sidebar.settings'), path: '/settings' },
    ];
  }
  return [];
};

import { useAppSelector } from '../../store/reduxHooks';

const Sidebar: React.FC<SidebarProps> = ({ open, onClose, role, currentPath }) => {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.user);
  const isLoggedIn = !!user;
  const links: any[] = sidebarLinks(t, isLoggedIn, role);
  if (!open) return null;
  return (
    <>
      <div className="sidebar-overlay" onClick={onClose} />
      <aside className="sidebar slide-in" dir="rtl">
        <button className="sidebar-close" onClick={onClose} aria-label={t('sidebar.closeMenu')}>×</button>
        <nav>
          <ul>
            {links.map(link => (
              <li key={link.path} className={currentPath === link.path ? 'active' : ''}>
                <Link to={link.path} onClick={onClose}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
