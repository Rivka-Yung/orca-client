import React, { useState } from 'react';
import './BoatCard.css';
import BoatStatus from './BoatStatus';
import BoatHeader from './BoatHeader';
import SailInfo from './SailInfo';
import ReservationsList from './ReservationsList';
import NextSailToggle from './NextSailToggle';
import { useTranslation } from 'react-i18next';
import SkipperDashboard from './SkipperDashboard';
import { updateStatus } from '../../services/statusApi';
import { fetchCurrentSails } from '../../services/sailApi';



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
  sailId: number;
  requiresEscort: boolean;
  departureTime: string;
  activityType: string;
  peopleInActivity: number;
  peopleInSail: number;
  customerType: string;
  reservations: Reservation[];
  nextSail?: NextSail | null;
  language?: 'he' | 'en' | 'ar';
  onUpdate: () => void;
  onShowToast: (message: string) => void; // שלב 2.1: הוספת ה-prop החדש

};
const BoatCard: React.FC<BoatCardProps> = ({
  boatName,
  gateNumber,
  isAtSea,
  sailId,
  requiresEscort,
  departureTime,
  activityType,
  peopleInActivity,
  peopleInSail,
  customerType,
  reservations = [],
  nextSail = null,
  language = 'he', // Default language is Hebrew
  onUpdate,
  onShowToast
}) => {
  const { t } = useTranslation();
  const [showNextSail, setShowNextSail] = useState(false);
  // const [showToast, setShowToast] = useState(false);
  // const [toastMessage, setToastMessage] = useState('');
  const [atSea, setAtSea] = useState(isAtSea);
  const statusClass = atSea ? 'at-sea' : 'waiting';

  const [nextSailState, setNextSailState] = useState<NextSail | null>(nextSail);

  const handleToggleStatus = async (newStatus: boolean) => {
    try {
      const statusText = newStatus ? 'started' : 'ended';
      const response = await updateStatus(sailId, statusText);
      console.log('Response from updateStatus:', response);

      if (response.success) {
        onUpdate();

        const message = newStatus
          ? t('SkipperDashboard.statusUpdatedDeparted') // "הסירה יצאה"
          : t('SkipperDashboard.statusUpdatedReturned'); // "הסירה חזרה"
        
        onShowToast(message); // מפעיל את ההודעה
        onUpdate(); // מרענן את הנתונים
      } else {
        onShowToast(t('SkipperDashboard.statusUpdateFailed'));
      }
    } catch (err: any) {
      onShowToast(err?.response?.data?.error || 'Error updating status');
    } 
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
        // showToast={showToast}
        // toastMessage={toastMessage}
        // onToastClose={() => setShowToast(false)}
        language={language}

      />
      <NextSailToggle
        show={showNextSail}
        onToggle={() => setShowNextSail(prev => !prev)}
        nextSail={nextSailState}
        language={language}
      />
    </div>
  );
};

export default BoatCard;
