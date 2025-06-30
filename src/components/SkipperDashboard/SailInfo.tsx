import React from 'react';
import './BoatCard.css'; 
import languageData from '../../../public/locales/language.json';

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
  const translations=languageData[language].SkipperDashboard;
  return (
    <div className="sail-info-row">
      <div className="sail-info">
        <div><strong>{translations.hourExit}: </strong> {departureTime}</div>
        <div><strong>{translations.typeClient}: </strong> {customerType}</div>
        <div className={`activity-tag ${activityType}`}>
          <strong>{translations.sailType}: </strong> {activityType}
        </div>
      </div>
      <div className="people-info">
        <div><strong>{translations.peopleInActivity}:</strong> {peopleInActivity}</div>
        <div><strong>{translations.peopleInSail}:</strong> {peopleInSail}</div>
      </div>
    </div>
  );
};

export default SailInfo;
