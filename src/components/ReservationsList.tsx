import React from 'react';
import './BoatCard.css'; 

type Reservation = {
  name: string;
  sailers: number;
  activities: number;
};

type ReservationsListProps = {
  reservations: Reservation[];
  activityType: string;
};

const ReservationsList: React.FC<ReservationsListProps> = ({ reservations, activityType }) => {
  return (
    <div className="reservations">
      {reservations.map((res, idx) => (
        <div key={idx} className="reservation-row">
          <span className="res-name">{res.name}</span>
          <span className="res-info">
            שיט: {res.sailers} | {activityType}: {res.activities}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ReservationsList;
