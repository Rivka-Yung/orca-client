import React from 'react';
import './NextSailCard.css';
import {useTranslation} from 'react-i18next';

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
const {t}= useTranslation();
  if (!sail) {
    return <div className="no-next-sail">{t('SkipperDashboard.noUpcomingSail')}</div>;
  }

  return (
    <div className="next-sail-info">
      <div><strong>{t('SkipperDashboard.hourExit')}:</strong> {sail.departureTime}</div>
      <div><strong>{t('SkipperDashboard.activityType')}:</strong> {sail.activityType}</div>
      <div><strong>{t('SkipperDashboard.escortRequired')}:</strong> {sail.requiresEscort ? t('SkipperDashboard.yes') : t('SkipperDashboard.no')}</div>
      <div><strong>{t('SkipperDashboard.peopleCount')}:</strong> {sail.peopleCount}</div>
    </div>
  );
};

export default NextSailCard;
