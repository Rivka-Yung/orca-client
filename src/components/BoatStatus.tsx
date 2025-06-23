import React from 'react';
import Toast from './Toast';

type BoatStatusProps = {
  isAtSea: boolean;
  onToggleStatus: (newStatus: boolean) => void;
  showToast: boolean;
  toastMessage: string;
  onToastClose: () => void;
};

const BoatStatus: React.FC<BoatStatusProps> = ({
  isAtSea,
  onToggleStatus,
  showToast,
  toastMessage,
  onToastClose
}) => {
  const statusText = isAtSea ? 'הסירה בים' : 'הסירה ממתינה לצאת';
  const statusClass = isAtSea ? 'at-sea' : 'waiting';

  return (
    <div className={`status-section ${statusClass}`}>
      <span className="boat-card-status">{statusText}</span>

      <div className="status-btn-wrapper">
        <button
          className={`status-button ${isAtSea ? 'return' : 'depart'}`}
          onClick={() => onToggleStatus(!isAtSea)}
        >
          {isAtSea ? 'עדכן חזרת סירה' : 'עדכן יציאה'}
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
