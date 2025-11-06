import React, { useState } from 'react';
import './BoatCard.css';
import BoatStatus from './BoatStatus';
import BoatHeader from './BoatHeader';
import SailInfo from './SailInfo';
import ReservationsList from './ReservationsList';
import NextSailToggle from './NextSailToggle';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
// שימו לב: הסרנו את הייבוא של updateStatus, הוא לא שייך לכאן יותר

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
  // החתימה של onUpdate נכונה - מקבלת ID ומצב בוליאני
  onUpdate: (sailId: number, isDeparting: boolean) => void;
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
  onUpdate, // זה מגיע מ-SkipperDashboard
  onShowToast, // נשאר למקרה הצורך
  isLate = false,
  isTransferred = false,
  originalLateSailId,
  onRevertLateSail,
}) => {
  const { t } = useTranslation();
  const [showNextSail, setShowNextSail] = React.useState(false);
  const statusClass = isAtSea ? 'at-sea' : 'waiting';

  const navigate = useNavigate();

  const handleNavigateToDetails = () => {
    const path = `/sailDetails/${sailId}`;

    // הדפסה לקונסול כדי לוודא שהפונקציה נקראה עם ה-ID הנכון
    console.log(`Navigating to: ${path}`);

    // 3. קרא לפונקציית הניווט עם הנתיב שבנית
    navigate(path);
  }
  // --- התיקון המרכזי כאן ---
  // הפונקציה הזו לא מבצעת קריאת API.
  // היא פשוט מדווחת לרכיב האב (SkipperDashboard) על הלחיצה,
  // ושולחת לו את ה-ID של השיוט ואת הפעולה הנדרשת (isDeparting).
  const handleToggleStatus = (isDeparting: boolean) => {
    onUpdate(sailId, isDeparting);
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

      {isLate && (
        <div className="warning-box late-warning">
          <p>{t('SkipperDashboard.latePhoneBookingWarning')}</p>
        </div>
      )}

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

      {/* הרכיב BoatStatus קורא ל-handleToggleStatus עם true/false */}
      <BoatStatus
        isAtSea={isAtSea}
        onToggleStatus={handleToggleStatus}
        language={language}
        onNavigateToDetails={handleNavigateToDetails}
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