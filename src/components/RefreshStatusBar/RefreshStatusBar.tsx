import React from 'react';
import { useTranslation } from 'react-i18next';
import './RefreshStatusBar.css';

interface RefreshStatusBarProps {
  isLoading: boolean;
  isPaused: boolean;
  lastUpdated: Date | null;
  onRefresh: () => void;
  className?: string;
  style?: React.CSSProperties;
  variant?: 'default' | 'minimal';
  compact?: boolean;
}

const RefreshStatusBar: React.FC<RefreshStatusBarProps> = ({
  isLoading,
  isPaused,
  lastUpdated,
  onRefresh,
  className = '',
  style = {},
  variant = 'default',
  compact = false
}) => {
  const { t } = useTranslation();

  const PauseIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
    </svg>
  );

  const RefreshIcon = ({ spinning = false }: { spinning?: boolean }) => (
    <svg 
      width="14" 
      height="14" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      className={spinning ? 'refresh-icon--spinning' : ''}
    >
      <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
    </svg>
  );

  const getStatusIcon = () => {
    if (isPaused) return <PauseIcon />;
    if (isLoading) return <RefreshIcon spinning />;
    return <RefreshIcon />;
  };

  const getStatusText = () => {
    if (isPaused) return t('autoRefresh.autoRefreshPaused');
    if (isLoading) return t('autoRefresh.refreshing');
    return t('autoRefresh.automaticRefresh');
  };

  const getButtonIcon = () => {
    return <RefreshIcon spinning={isLoading} />;
  };

  const getButtonText = () => {
    return isLoading 
      ? t('autoRefresh.refreshing')
      : t('autoRefresh.manualRefresh');
  };

  const getClassNames = () => {
    const classes = ['refresh-status-bar'];
    if (variant === 'minimal') classes.push('refresh-status-bar--minimal');
    if (compact) classes.push('refresh-status-bar--compact');
    if (className) classes.push(className);
    return classes.join(' ');
  };

  return (
    <div 
      className={getClassNames()}
      style={style}
      role="region"
      aria-label={t('autoRefresh.statusBarLabel', 'Auto-refresh status')}
    >
      <div className="refresh-status-info">
        <div className="refresh-status-main">
          <span className="refresh-status-icon" aria-hidden="true">
            {getStatusIcon()}
          </span>
          <span className="refresh-status-text" role="status" aria-live="polite">
            {getStatusText()}
          </span>
        </div>
        {lastUpdated && variant !== 'minimal' && (
          <span className="refresh-last-updated">
            <span className="refresh-last-updated-label">
              {t('autoRefresh.lastUpdated')}:
            </span>
            <span className="refresh-last-updated-time">
              {lastUpdated.toLocaleTimeString('he-IL')}
            </span>
          </span>
        )}
      </div>
      <button
        onClick={onRefresh}
        disabled={isLoading}
        className={`refresh-button ${isLoading ? 'refresh-button--loading' : ''}`}
        aria-label={isLoading ? t('autoRefresh.refreshing') : t('autoRefresh.manualRefresh')}
        type="button"
      >
        <span className="refresh-button-icon" aria-hidden="true">
          {getButtonIcon()}
        </span>
        {variant !== 'minimal' && (
          <span className="refresh-button-text">
            {getButtonText()}
          </span>
        )}
      </button>
    </div>
  );
};

export default RefreshStatusBar;