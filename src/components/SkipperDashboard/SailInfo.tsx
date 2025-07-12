import React from 'react';
import './BoatCard.css'; 
import {useTranslation} from 'react-i18next';

type SailInfoProps = {
  departureTime: string;
  activityType: string;
  customerType: string;
  peopleInActivity: number;
  peopleInSail: number;
  language:'he' | 'en'| 'ar'; 
};

const SailInfo: React.FC<SailInfoProps> = ({
  departureTime,
  activityType,
  customerType,
  peopleInActivity,
  peopleInSail,
  language='he'
}) => {
  const { t } = useTranslation();
  return (
    <div className="sail-info-row">
      <div className="sail-info">
        <div><strong>{t('SkipperDashboard.hourExit')}: </strong> {departureTime}</div>
        <div><strong>{t('SkipperDashboard.typeClient')}: </strong> {customerType}</div>
        <div className={`activity-tag ${activityType}`}>
          <strong>{t('SkipperDashboard.sailType')}: </strong> {activityType}
        </div>
      </div>
      <div className="people-info">
        <div><strong>{t('SkipperDashboard.peopleInActivity')}:</strong> {peopleInActivity}</div>
        <div><strong>{t('SkipperDashboard.peopleInSail')}:</strong> {peopleInSail}</div>
      </div>
    </div>
  );
};

export default SailInfo;
