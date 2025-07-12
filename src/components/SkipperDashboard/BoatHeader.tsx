import React from 'react';
import './BoatCard.css'; // תוכל ליצור קובץ CSS נפרד או לשלב עם BoatCard.css
import {useTranslation} from 'react-i18next';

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
  const {t} = useTranslation();
  const statusText = isAtSea ? t('SkipperDashboard.boatInSea') : t('SkipperDashboard.boatWaiting');
  const statusClass = isAtSea ? 'at-sea' : 'waiting';
  const escortText = requiresEscort ? t('SkipperDashboard.escortRequired'): t('SkipperDashboard.escortNotRequired');
  const escortClass = requiresEscort ? 'escort-required' : 'escort-not-required';

  return (
    <div className="boat-card-header">
      <div className="header-title-section">
        <span className="boat-card-title">
          {boatName} ({t('SkipperDashboard.gate')} {gateNumber})
        </span>
        <span className={`boat-card-status ${statusClass}`}>{statusText}</span>
      </div>
      <span className={`boat-card-escort ${escortClass}`}>{escortText}</span>
    </div>
  );
};

export default BoatHeader;
