import React, { useState } from 'react';
import './BoatCard.css'; 
import BoatStatus from './BoatStatus';
import BoatHeader from './BoatHeader';
import SailInfo from './SailInfo';
import ReservationsList from './ReservationsList';
import NextSailToggle from './NextSailToggle';
import { useTranslation } from 'react-i18next';
import { updateStatus } from '../../services/statusApi';

type Reservation = {
  name: string;
  sailers: number;
  activities: number;
  customer_arrived?: boolean;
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
  onUpdate: (response: any, isDeparting: boolean) => void;
  onShowToast: (message: string) => void;
  isLate?: boolean;
  isTransferred?: boolean;
  originalLateSailId?: number;
  onRevertLateSail?: (sailId: number) => void;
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
  language = 'he',
  onUpdate,
  onShowToast,
  isLate = false,
  isTransferred = false,
  originalLateSailId,
  onRevertLateSail,
}) => {
  const { t } = useTranslation();
  const [showNextSail, setShowNextSail] = useState(false);
  const statusClass = isAtSea ? 'at-sea' : 'waiting';

  const handleToggleStatus = async (newStatusIsDeparting: boolean) => {
    try {
      const statusText = newStatusIsDeparting ? 'started' : 'ended';
      const response = await updateStatus(sailId, statusText);

      if (response.success) {
        const message = newStatusIsDeparting
          ? t('SkipperDashboard.statusUpdatedDeparted')
          : t('SkipperDashboard.statusUpdatedReturned');
        onShowToast(message);
        onUpdate(response, newStatusIsDeparting);
      } else {
        onShowToast(t('SkipperDashboard.statusUpdateFailed'));
      }
    } catch (err: any) {
      onShowToast(err?.response?.data?.error || t('SkipperDashboard.statusUpdateFailedGeneric'));
    }
  };

  const handleRevertClick = () => {
    if (originalLateSailId && onRevertLateSail) {
      onRevertLateSail(originalLateSailId);
    }
  };

  return (
    <div className={`boat-card ${statusClass} ${isLate ? 'late-sail' : ''}`}>
      <BoatHeader
        boatName={boatName}
        gateNumber={gateNumber}
        isAtSea={isAtSea}
        requiresEscort={requiresEscort}
        language={language}
      />

      {/* הודעת אזהרה אם זהו שיוט טלפוני מאוחר שטרם טופל */}
      {isLate && (
        <div className="warning-box late-warning">
          <p>{t('SkipperDashboard.latePhoneBookingWarning')}</p>
        </div>
      )}

      {/* הודעה אם ההזמנות הועברו לשיוט הזה + כפתור החזרה */}
      {isTransferred && originalLateSailId && (
        <div className="warning-box transferred-warning">
          <p>{t('SkipperDashboard.bookingsTransferredWarning')}</p>
          {onRevertLateSail && (
            <button onClick={handleRevertClick} className="revert-button">
              {t('SkipperDashboard.revertButton')}
            </button>
          )}
        </div>
      )}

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
        isAtSea={isAtSea}
        onToggleStatus={handleToggleStatus}
        language={language}
      />
      {nextSail && (
        <NextSailToggle
          show={showNextSail}
          onToggle={() => setShowNextSail(prev => !prev)}
          nextSail={nextSail}
          language={language}
        />
      )}
    </div>
  );
};

export default BoatCard;