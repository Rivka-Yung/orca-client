// src/components/NoSailsCard/NoSailsCard.tsx
import React from 'react';
import './NoSailCard.css';
import { useTranslation } from 'react-i18next';

type NoSailCardProps = {
  boatName: string;
  gateNumber: string | number;
  language?: 'he' | 'en' | 'ar';
};

const NoSailCard: React.FC<NoSailCardProps> = ({ boatName, gateNumber, language = 'he' }) => {
const { t } = useTranslation();
  return (
    <div className="no-sails-card">
      <div className="boat-card-header">
        <span className="boat-card-title">
          {boatName} ({t('SkipperDashboard.gate')} {gateNumber})
        </span>
      </div>
      <div className="no-sails-message">{t('SkipperDashboard.noUpcomingSails')}</div>
    </div>
  );
};

export default NoSailCard;
