import React from 'react';
import './BoatCard.css'; // תוכל ליצור קובץ CSS נפרד או לשלב עם BoatCard.css
import languageData from '../../../public/locales/language.json';

type BoatHeaderProps = {
  boatName: string;
  gateNumber: string | number;
  isAtSea: boolean;
  requiresEscort: boolean;
  language:'he'|'en'|'ar';
};

const BoatHeader: React.FC<BoatHeaderProps> = ({
  boatName,
  gateNumber,
  isAtSea,
  requiresEscort,
  language
}) => {
  const translations = languageData[language].SkipperDashboard;
  const statusText = isAtSea ? translations.boatInSea : translations.boatWaiting;
  const statusClass = isAtSea ? 'at-sea' : 'waiting';
  const escortText = requiresEscort ? translations.escortRequired : translations.escortNotRequired;
  const escortClass = requiresEscort ? 'escort-required' : 'escort-not-required';

  return (
    <div className="boat-card-header">
      <div className="header-title-section">
        <span className="boat-card-title">
          {boatName} ({translations.gate} {gateNumber})
        </span>
        <span className={`boat-card-status ${statusClass}`}>{statusText}</span>
      </div>
      <span className={`boat-card-escort ${escortClass}`}>{escortText}</span>
    </div>
  );
};

export default BoatHeader;
