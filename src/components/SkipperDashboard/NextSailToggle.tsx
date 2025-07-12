import React from 'react';
import NextSailCard from './NextSailCard';
import './BoatCard.css';
import {useTranslation} from 'react-i18next';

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
const { t } = useTranslation();
  return (
    <div className="toggle-next-sail-wrapper">
      <button className="toggle-next-sail-btn" onClick={onToggle}>
        {show ? t('SkipperDashboard.closeNextSail') : t('SkipperDashboard.viewNextSail')}
      </button>

      {show && <NextSailCard sail={nextSail} language={language} />}
    </div>
  );
};

export default NextSailToggle;
