import React, { useState } from 'react';
import './BoatCard.css';
import BoatStatus from './BoatStatus';
import BoatHeader from './BoatHeader';
import SailInfo from './SailInfo';
import ReservationsList from './ReservationsList';
import NextSailToggle from './NextSailToggle'; 

type Reservation = {
  name: string;
  sailers: number;
  activities: number;
};
type NextSail = {
  departureTime: string;
  activityType: string;
  requiresEscort: boolean;
  peopleCount: number;
};
type BoatCardProps = {
  boatName: string;
  gateNumber: string | number;
  isAtSea: boolean;
  requiresEscort: boolean;
  departureTime: string;
  activityType: string;
  peopleInActivity: number;
  peopleInSail: number;
  customerType: string;
  reservations: Reservation[];
  nextSail?: NextSail | null;
};
const BoatCard: React.FC<BoatCardProps> = ({
  boatName,
  gateNumber,
  isAtSea,
  requiresEscort,
  departureTime,
  activityType,
  peopleInActivity,
  peopleInSail,
  customerType,
  reservations = [],
  nextSail = null

}) => {
  const [showNextSail, setShowNextSail] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [atSea, setAtSea] = useState(isAtSea); // זה ישתנה בלחיצה
  const statusClass = atSea ? 'at-sea' : 'waiting';

  const handleToggleStatus = (newStatus: boolean) => {
    setAtSea(newStatus);
    const msg = newStatus ? 'הסטטוס עודכן: הסירה יצאה' : 'הסטטוס עודכן: הסירה חזרה';
    setToastMessage(msg);
    setShowToast(true);
  };
  return (
    <div className={`boat-card ${statusClass}`}>
      <BoatHeader
        boatName={boatName}
        gateNumber={gateNumber}
        isAtSea={atSea}
        requiresEscort={requiresEscort}
      />
      <SailInfo
        departureTime={departureTime}
        activityType={activityType}
        customerType={customerType}
        peopleInActivity={peopleInActivity}
        peopleInSail={peopleInSail}
      />
      <ReservationsList
        reservations={reservations}
        activityType={activityType}
      />
      <BoatStatus
        isAtSea={atSea}
        onToggleStatus={handleToggleStatus}
        showToast={showToast}
        toastMessage={toastMessage}
        onToastClose={() => setShowToast(false)}
      />
      <NextSailToggle
        show={showNextSail}
        onToggle={() => setShowNextSail(prev => !prev)}
        nextSail={nextSail}
      />
    </div>
  );
};

export default BoatCard;
