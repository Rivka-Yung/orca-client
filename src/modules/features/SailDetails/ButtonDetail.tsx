import React from 'react';
import './ButtonDetail.css';
import { useTranslation } from 'react-i18next';

interface SailActionBarProps {
  isAddDisabled?: boolean;
  isUpdateDisabled?: boolean;
  isSettingsDisabled?: boolean;
}

const SailActionBar: React.FC<SailActionBarProps> = ({
  isAddDisabled = false,
  isUpdateDisabled = false,
  isSettingsDisabled = false,
}) => {
  const { t } = useTranslation();

  return (
    <div className="sail-action-bar">
      <button
        className="action-button secondary-action"
        disabled={isSettingsDisabled}
      >
        {t('sailActionBar.backToList')}
      </button>

      <button
        className="action-button secondary-action"
        disabled={isUpdateDisabled}
      >
        {t('sailActionBar.editSail')}
      </button>

      <button
        className="action-button primary-action"
        disabled={isAddDisabled}
      >
        {t('sailActionBar.addOrder')}
      </button>
    </div>
  );
};

export default SailActionBar;
