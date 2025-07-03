import { useTranslation } from 'react-i18next';


import './SailItem.css';
import { Sail, Booking } from './types'; 

import {populationMap,activityMap} from './translationMaps';


// הגדרנו את ה-props של הקומפוננטה
interface SailItemProps {
  sail?: Sail; // ה-prop הוא אופציונלי, בדיוק כמו בקוד המקורי
}

// ==================== סוף התיקון ====================


// 2. החלפת 'any' בטיפוס שהגדרנו
const SailItem = ({ sail }: SailItemProps) => {
  // const { t } = useTranslation();

  const { t, i18n } = useTranslation();
const isRtl = i18n.dir() === 'rtl';

  // הלוגיקה כאן נשארת זהה לחלוטין
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'יצאה': return 'status-at-sea';
      case 'הסירה הבאה בתור': return 'status-next';
      case 'הזמנה באיחור': return 'status-expired';
      case 'טרם יצאה': return 'status-pending';
      default: return 'status-pending';
    }
  };

  const handleAddBooking = () => {
    console.log('+');
  };
  const handleAddNewBooking = () => {
    console.log('צור שיוט חדש');
  };

  const handleCustomerClick = (customerName: string, customerPhone: string) => {
    alert(`${customerName}\nטלפון: ${customerPhone}`);
  };




  const getTotalParticipants = () => {
  if (!sail?.bookings) return { breakdown: '', total: 0 };

  let totalSail = 0;
  let totalActivity = 0;

  sail.bookings.forEach((booking: Booking) => {
    totalSail += booking.num_people_sail || 0;
    totalActivity += booking.num_people_activity || 0;
  });

  const parts = [];
  const activityKey = activityMap[sail.main_activity]; // ממפה את הפעילות
  if (totalActivity > 0 && activityKey) {
    parts.push(`${totalActivity} ${t(`enums.activityTypes.${activityKey}`)}`);
  }
  if (totalSail > 0) {
    parts.push(`${totalSail} ${t('grid.columnBoat')}`); // במקום לכתוב "סירה"
  }

  return {
    total: totalSail + totalActivity,
    breakdown: parts.join(', ')
  };
};
 

  const hasPhoneBooking = sail?.bookings?.some((booking: Booking) => booking.is_phone_booking);
  const statusClass = getStatusClass(sail?.status || ''); // הוספנו fallback למקרה ש-sail.status לא קיים
  const participantsSummary = getTotalParticipants();

  if (!sail) {
    return (
      <div className="sail-item empty">
        <div className="top-row">
          {/* ==================== שינוי כאן ==================== */}
          <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
        </div>
        <div className="create-new-sail" onClick={handleAddNewBooking}
          onKeyDown={(e) => e.key === 'Enter' && handleAddNewBooking()}
          role="button"
          tabIndex={0}
          // ==================== שינוי כאן ====================
          aria-label={t('sail.createNew')}>
          {/* ==================== שינוי כאן ==================== */}
          {t('sail.createNew')}
        </div>
      </div>
    );
  }

   return (
    <div className={`sail-item ${statusClass}`} dir={isRtl ? 'rtl' : 'ltr'}>

    {/* <div className={`sail-item ${statusClass}`}> */}
      <div className="top-row">
        <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
        {hasPhoneBooking && <div className="phone-text" aria-label={t('sail.phoneBooking')}>{t('sail.phoneBooking')}</div>}
      </div>
      <div className="departure-time">{t('sail.departureTime')}: {sail.planned_start_time}</div>
      <hr className="divider" aria-hidden="true" />
      <div className="bookings-list" role="region" aria-label={t('sail.bookingList')}>
        {/* 4. החלפת 'any' בטיפוס Booking גם כאן */}
        {sail.bookings?.map((booking: Booking) => (
          <div key={booking.booking_id} className="booking-item">
            <div
              className="customer-name"
              onClick={() => handleCustomerClick(booking.customer_name, booking.customer_phone)}
              onKeyDown={(e) => e.key === 'Enter' && handleCustomerClick(booking.customer_name, booking.customer_phone)}
              role="button"
              tabIndex={0}
              aria-label={`${t('sail.customerName')}: ${booking.customer_name}, ${t('sail.clickForDetails')}`}
            >
              {t('sail.customerName')}: {booking.customer_name}
            </div>
            <div className="participant-count">
              {/* שיט: {booking.num_people_activity || 0} {sail.main_activity}, {booking.num_people_sail || 0} סירה */}
              {t('sail.total')}: {booking.num_people_activity || 0} {t(`enums.activityTypes.${activityMap[sail.main_activity]}`)}, {booking.num_people_sail || 0} {t('grid.columnBoat')}

            </div>
            <hr className="divider" aria-hidden="true" />
          </div>
        ))}
      </div>
      {sail.notes?.trim() && (
        <div className="sail-notes" aria-label={`${t('sail.notes')}: ${sail.notes}`}>
          {t('sail.notes')}: {sail.notes}
        </div>
      )}
      <div className="footer-box">
        <div className="participants-summary">
          {t('sail.total')}: {participantsSummary.breakdown}
        </div>
        <div className="population-summary" aria-label={`${t('sail.populationType')}: ${sail.population_type}`}>
          {/* {t('sail.populationType')}: {sail.population_type} */}
          {t('sail.populationType')}: {t(`enums.populationTypes.${populationMap[sail.population_type]}`)}

        </div>
      </div>
      <div className="orca-escort-placeholder">
        {sail.requires_orca_escort_2 && (
          <div className="orca-escort-text" aria-label={t('sail.numberTwo')}>{t('sail.numberTwo')}</div>
        )}
      </div>
    </div>
  );
};

export default SailItem;