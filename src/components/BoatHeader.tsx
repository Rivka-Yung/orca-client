import React from 'react';
import './BoatCard.css'; // תוכל ליצור קובץ CSS נפרד או לשלב עם BoatCard.css

type BoatHeaderProps = {
  boatName: string;
  gateNumber: string | number;
  isAtSea: boolean;
  requiresEscort: boolean;
};

const BoatHeader: React.FC<BoatHeaderProps> = ({
  boatName,
  gateNumber,
  isAtSea,
  requiresEscort
}) => {
  const statusText = isAtSea ? 'הסירה בים' : 'הסירה ממתינה לצאת';
  const statusClass = isAtSea ? 'at-sea' : 'waiting';
  const escortText = requiresEscort ? 'נדרש מלווה' : 'לא נדרש מלווה';
  const escortClass = requiresEscort ? 'escort-required' : 'escort-not-required';

  return (
    <div className="boat-card-header">
      <div className="header-title-section">
        <span className="boat-card-title">
          {boatName} (שער {gateNumber})
        </span>
        <span className={`boat-card-status ${statusClass}`}>{statusText}</span>
      </div>
      <span className={`boat-card-escort ${escortClass}`}>{escortText}</span>
    </div>
  );
};

export default BoatHeader;
