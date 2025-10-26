import React from 'react';
import './BoatCard.css';
import './Revervation.css';
import {useTranslation} from 'react-i18next';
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
  const {t}=useTranslation();
  return (
    <div className="reservations">
      {reservations.map((res, idx) => (
        <div key={idx} className="reservation-row">
          <div className="res-name">{res.name}</div>
          <div className="res-info">
            {t('SkipperDashboard.sail')}: {res.sailers} | {activityType}: {res.activities}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReservationsList;
