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
}

const RefreshStatusBar: React.FC<RefreshStatusBarProps> = ({
  isLoading,
  isPaused,
  lastUpdated,
  onRefresh,
  className = '',
  style = {}
}) => {
  const { t } = useTranslation();

  const getStatusIcon = () => {
    if (isPaused) return '⏸️';
    if (isLoading) return '🔄';
    return '🔄';
  };

  const getStatusText = () => {
    if (isPaused) return t('autoRefresh.autoRefreshPaused');
    if (isLoading) return t('autoRefresh.refreshing');
    return t('autoRefresh.automaticRefresh');
  };

  const getButtonIcon = () => {
    return isLoading ? '🔄' : '🔄';
  };

  const getButtonText = () => {
    return isLoading 
      ? t('autoRefresh.refreshing')
      : t('autoRefresh.manualRefresh');
  };

  return (
    <div 
      className={`refresh-status-bar ${className}`}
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
        {lastUpdated && (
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
        <span className="refresh-button-text">
          {getButtonText()}
        </span>
      </button>
    </div>
  );
};

export default RefreshStatusBar;