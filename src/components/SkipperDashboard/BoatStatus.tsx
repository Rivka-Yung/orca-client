import React from 'react';
import Toast from './Toast';
import languageData from '../../../public/locales/language.json';

type BoatStatusProps = {
  isAtSea: boolean;
  onToggleStatus: (newStatus: boolean) => void;
  showToast: boolean;
  toastMessage: string;
  onToastClose: () => void;
  language?: 'he' | 'en'|'ar'; 
};

const BoatStatus: React.FC<BoatStatusProps> = ({
  isAtSea,
  onToggleStatus,
  showToast,
  toastMessage,
  onToastClose,
  language = 'he'
}) => {
  const translations = languageData[language].SkipperDashboard;
  const statusText = isAtSea ? translations.boatInSea : translations.boatWaiting;
  const statusClass = isAtSea ? 'at-sea' : 'waiting';

  return (
    <div className={`status-section ${statusClass}`}>
      <div className="status-btn-wrapper">
        <button
          className={`status-button ${isAtSea ? 'return' : 'depart'}`}
          onClick={() => onToggleStatus(!isAtSea)}
        >
          {isAtSea ? translations.updateBackBout: translations.updateExit}
        </button>
      </div>

      {showToast && (
        <Toast
          message={toastMessage}
          onClose={onToastClose}
        />
      )}
    </div>
  );
};

export default BoatStatus;
