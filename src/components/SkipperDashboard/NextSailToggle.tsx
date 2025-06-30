import React from 'react';
import NextSailCard from './NextSailCard';
import './BoatCard.css';
import languageData from '../../../public/locales/language.json';

type NextSail = {
  departureTime: string;
  activityType: string;
  requiresEscort: boolean;
  peopleCount: number;
};

type NextSailToggleProps = {
  show: boolean;
  onToggle: () => void;
  nextSail?: NextSail | null;
  language?: 'he' | 'en'|'ar';
};

const NextSailToggle: React.FC<NextSailToggleProps> = ({ show, onToggle, nextSail, language = 'he' }) => {
  const translations = languageData[language].SkipperDashboard;
  return (
    <div className="toggle-next-sail-wrapper">
      <button className="toggle-next-sail-btn" onClick={onToggle}>
        {show ? translations.closeNextSail : translations.viewNextSail}
      </button>

      {show && <NextSailCard sail={nextSail} language={language} />}
    </div>
  );
};

export default NextSailToggle;
