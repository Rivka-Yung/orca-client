import React from 'react';
import './BoatCard.css';
import './Revervation.css';
import languageData from '../../../public/locales/language.json';

type Reservation = {
  name: string;
  sailers: number;
  activities: number;
};

type ReservationsListProps = {
  reservations: Reservation[];
  activityType: string;
  language?: 'he' | 'en'|'ar';
};

const ReservationsList: React.FC<ReservationsListProps> = ({ reservations, activityType, language }) => {
 const translations = languageData[language || 'he'].SkipperDashboard;
  return (
    <div className="reservations">
      {reservations.map((res, idx) => (
        <div key={idx} className="reservation-row">
          <div className="res-name">{res.name}</div>
          <div className="res-info">
            {translations.sail}: {res.sailers} | {activityType}: {res.activities}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReservationsList;
