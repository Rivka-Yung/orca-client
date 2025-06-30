import React from 'react';
import './NextSailCard.css';
import languageData from '../../../public/locales/language.json';

type NextSail = {
  departureTime: string;
  activityType: string;
  requiresEscort: boolean;
  peopleCount: number;
};

type NextSailCardProps = {
  sail?: NextSail | null;
  language?: 'he' | 'en'|'ar';
};

const NextSailCard: React.FC<NextSailCardProps> = ({ sail, language = 'he' }) => {
  const translations = languageData[language].SkipperDashboard;
  if (!sail) {
    return <div className="no-next-sail">{translations.noUpcomingSail}</div>;
  }

  return (
    <div className="next-sail-info">
      <div><strong>{translations.hourExit}:</strong> {sail.departureTime}</div>
      <div><strong>{translations.activityType}:</strong> {sail.activityType}</div>
      <div><strong>{translations.escortRequired}:</strong> {sail.requiresEscort ? translations.yes : translations.no}</div>
      <div><strong>{translations.peopleCount}:</strong> {sail.peopleCount}</div>
    </div>
  );
};

export default NextSailCard;
