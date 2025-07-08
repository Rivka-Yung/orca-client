import React, { useState } from 'react';
import './BoatCard.css';
import BoatStatus from './BoatStatus';
import BoatHeader from './BoatHeader';
import SailInfo from './SailInfo';
import ReservationsList from './ReservationsList';
import NextSailToggle from './NextSailToggle';
import { useTranslation } from 'react-i18next';
import SkipperDashboard from './SkipperDashboard';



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
  language?: 'he' | 'en' | 'ar';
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
  nextSail = null,
  language = 'he' // Default language is Hebrew


}) => {
  const { t } = useTranslation();
  const [showNextSail, setShowNextSail] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [atSea, setAtSea] = useState(isAtSea);
  const statusClass = atSea ? 'at-sea' : 'waiting';

  const handleToggleStatus = (newStatus: boolean) => {
    setAtSea(newStatus);
    const msg = newStatus ? t('SkipperDashboard.statusUpdatedDeparted') : t('SkipperDashboard.statusUpdatedReturned');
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
        language={language}
      />
      <SailInfo
        departureTime={departureTime}
        activityType={activityType}
        customerType={customerType}
        peopleInActivity={peopleInActivity}
        peopleInSail={peopleInSail}
        language={language}
      />
      <ReservationsList
        reservations={reservations}
        activityType={activityType}
        language={language}

      />
      <BoatStatus
        isAtSea={atSea}
        onToggleStatus={handleToggleStatus}
        showToast={showToast}
        toastMessage={toastMessage}
        onToastClose={() => setShowToast(false)}
        language={language}

      />
      <NextSailToggle
        show={showNextSail}
        onToggle={() => setShowNextSail(prev => !prev)}
        nextSail={nextSail}
        language={language}
      />
    </div>
  );
};

export default BoatCard;
