// src/components/NoSailsCard/NoSailsCard.tsx
import React from 'react';
import './NoSailCard.css';
import languageData from '../../../public/locales/language.json';

type NoSailCardProps = {
  boatName: string;
  gateNumber: string | number;
  language?: 'he' | 'en'|'ar'; 
};

const NoSailCard: React.FC<NoSailCardProps> = ({ boatName, gateNumber,language='he' }) => {
  const translations=languageData[language].SkipperDashboard; 
  return (
    <div className="no-sails-card">
      <div className="boat-card-header">
        <span className="boat-card-title">
          {boatName} ({translations.gate} {gateNumber})
        </span>
      </div>
      <div className="no-sails-message">{translations.noUpcomingSails}</div>
    </div>
  );
};

export default NoSailCard;
