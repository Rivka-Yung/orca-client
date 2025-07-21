
import { useTranslation } from 'react-i18next';
import { Sail, Booking } from './types';

import './SailItem.css';

interface SailItemProps {
  sail?: Sail;
}
const SailItem = ({ sail }: SailItemProps) => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  const getStatusClass = (sail: Sail): string => {
    // אם אין שיוט או אין סטטוס, החזר סטטוס ברירת מחדל
    if (!sail || !sail.status) {
      return 'status-pending';
    }

    // מיפוי פשוט מהסטטוס שהתקבל מהשרת לשם הקלאס
    switch (sail.status) {
      case 'at-sea':
        return 'status-at-sea';
      case 'next':
        return 'status-next';
      case 'expired':
        return 'status-expired';
      case 'pending':
      default:
        return 'status-pending';
    }
  };
  // const getStatusClass = (sail: Sail): string => {
  //   // קבוע לדקות איחור
  //   const LATE_THRESHOLD_MINUTES = 15;

  //   // 1. אם יש זמן יציאה בפועל -> הסירה בים (כחול)
  //   if (sail.actual_start_time) {
  //     return 'status-at-sea';
  //   }

  //   // 2. אם יש שיוט הבא (ורוד)
  //       if (sail.is_next_sail) {
  //       return 'status-next';
  //   }
  //   // 3. בדוק אם יש איחור בהזמנה טלפונית (אדום)
  //   const hasPhoneBooking = sail.bookings?.some((booking: Booking) => booking.is_phone_booking);
  //   if (hasPhoneBooking) {
  //       const plannedTime = new Date(sail.planned_start_time).getTime();
  //       const now = new Date().getTime();
  //       // מחשבים את הפרש הזמן בדקות
  //       const diffMinutes = (now - plannedTime) / (1000 * 60);

  //       if (diffMinutes >= LATE_THRESHOLD_MINUTES) {
  //           return 'status-expired';
  //       }
  //   }

  //   // 4. ברירת מחדל: השיוט עדיין ממתין (לבן)
  //   // בעתיד אפשר להוסיף פה את הסטטוס ה"ורוד" (status-next) אם תרצי
  //   return 'status-pending'; 
  // };


  const handleAddBooking = () => {
    console.log('+');
  };
  const handleAddNewBooking = () => {
    console.log('צור שיוט חדש');
  };

  const handleCustomerClick = (customerName: string, customerPhone: string) => {
    alert(`${customerName}\n${t('sail.phoneLabel')}: ${customerPhone}`);
  };

  const getTotalParticipants = () => {
    if (!sail) return { breakdown: '', total: 0 };
    const parts = [];
    if (sail.total_people_on_activity > 0) {
      parts.push(`${sail.total_people_on_activity} ${t('sail.inActivity', 'בפעילות')}`);
    }
    if (sail.total_people_on_sail > 0) {
      parts.push(`${sail.total_people_on_sail} ${t('grid.columnBoat')}`);
    }
    return {
      total: sail.total_people_on_sail + sail.total_people_on_activity,
      breakdown: parts.join(', ')
    };
  };

  // אם אין נתוני שיוט (תא ריק)
  if (!sail) {
    return (
      <div className="sail-item empty">
        <div className="top-row">
          <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
        </div>
        <div className="create-new-sail" onClick={handleAddNewBooking}
          onKeyDown={(e) => e.key === 'Enter' && handleAddNewBooking()}
          role="button"
          tabIndex={0}
          aria-label={t('sail.createNew')}>
          {t('sail.createNew')}
        </div>
      </div>
    );
  }

  // קביעת הסטטוס והמשתנים האחרים
  const hasPhoneBooking = sail.bookings?.some((booking: Booking) => booking.is_phone_booking);
  const statusClass = getStatusClass(sail); // <--- שימוש בפונקציה המשודרגת
  const participantsSummary = getTotalParticipants();

  const displayTime = new Date(sail.planned_start_time).toLocaleTimeString('he-IL', {
    hour: '2-digit',
    minute: '2-digit'
  });

//   return (
//     // כאן אנחנו משתמשים ב-statusClass שהתקבל
//     <div className={`sail-item ${statusClass}`} dir={isRtl ? 'rtl' : 'ltr'}>
//       <div className="top-row">
//         <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
//         {hasPhoneBooking && <div className="phone-text" aria-label={t('sail.phoneBooking')}>{t('sail.phoneBooking')}</div>}
//       </div>
//       <div className="departure-time">
//         {/* {t('sail.departureTime')}: {displayTime} */}
// {t('sail.departureTime', { time: displayTime })}
//       </div>
//       <hr className="divider" aria-hidden="true" />
//       <div className="bookings-list" role="region" aria-label={t('sail.bookingList')}>
//         {sail.bookings?.map((booking: Booking) => (
//           <div key={booking.booking_id} className="booking-item">
//             <div
//               className="customer-name"
//               onClick={() => handleCustomerClick(booking.customer_name, booking.customer_phone_number)}
//               onKeyDown={(e) => e.key === 'Enter' && handleCustomerClick(booking.customer_name, booking.customer_phone_number)}
//               role="button"
//               dir="auto"
//               tabIndex={0}
//               // aria-label={`${t('sail.customerName')}: ${booking.customer_name}, ${t('sail.clickForDetails')}`}
//               aria-label={`$t('sail.customerName', { name: booking.customer_name }), ${t('sail.clickForDetails')}`}
//             >
//               {/* {t('sail.customerName')}: {booking.customer_name} */}
//               {t('sail.customerName', { name: booking.customer_name })}
//             </div>
//             <div className="participant-count">
//               {t('sail.total')}: {booking.num_people_activity || 0} {t('sail.inActivity', 'בפעילות')}, {booking.num_people_sail || 0} {t('grid.columnBoat')}
//             </div>
//             <hr className="divider" aria-hidden="true" />
//           </div>
//         ))}
//       </div>
//       {sail.sail_notes?.trim() && (
//         <div className="sail-notes"
// dir="auto"
//          aria-label={`${t('sail.notes', { notes: sail.sail_notes })}`}
//         //  aria-label={`${t('sail.notes')}: ${sail.sail_notes}`}
//          >
//           {/* {t('sail.notes')}: {sail.sail_notes} */}
//           {t('sail.notes', { notes: sail.sail_notes })}
//         </div>
//       )}
//       <div className="footer-box">
//         <div className="participants-summary"
//         dir="auto">
//           {/* {t('sail.total')}: {participantsSummary.breakdown} */}
//           {t('sail.totalSummary', { summary: participantsSummary.breakdown })}
//         </div>
//         <div className="population-summary" 
//         aria-label={`${t('sail.populationType', { type: sail.population_type_name })}`}
//         //  aria-label={`${t('sail.populationType')}: ${sail.population_type_name}`}
//         >
//           {t('sail.populationType', { type: sail.population_type_name })}
//           {/* {t('sail.populationType')}: {sail.population_type_name} */}
//         </div>
//       </div>
//       <div className="orca-escort-placeholder">
//         {sail.require_orca_escort && (
//           <div className="orca-escort-text" aria-label={t('sail.numberTwo')}>{t('sail.numberTwo')}</div>
//         )}
//       </div>
//     </div>
//   );
return (
    <div className={`sail-item ${statusClass}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="top-row">
        <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
        {hasPhoneBooking && <div className="phone-text" aria-label={t('sail.phoneBooking')}>{t('sail.phoneBooking')}</div>}
      </div>
      <div className="departure-time">
        {t('sail.departureTime', { time: displayTime })}
      </div>
      <hr className="divider" aria-hidden="true" />
      <div className="bookings-list" role="region" aria-label={t('sail.bookingList')}>
        {sail.bookings?.map((booking: Booking) => (
          <div key={booking.booking_id} className="booking-item">
            <div
              className="customer-name"
              onClick={() => handleCustomerClick(booking.customer_name, booking.customer_phone_number)}
              onKeyDown={(e) => e.key === 'Enter' && handleCustomerClick(booking.customer_name, booking.customer_phone_number)}
              role="button"
              dir="auto" // מיקום 1
              tabIndex={0}
              aria-label={t('sail.customerNameAria', { name: booking.customer_name })} // מומלץ ליצור מפתח נפרד ל-aria-label
            >
              {t('sail.customerName', { name: booking.customer_name })}
            </div>
            {/* <div className="participant-count">
              {t('sail.total')}: {booking.num_people_activity || 0} {t('sail.inActivity')}, {booking.num_people_sail || 0} {t('grid.columnBoat')}
            </div> */}

            <div className="participant-count" dir="auto">
  {t('sail.participantBreakdown', {
    activityCount: booking.num_people_activity || 0,
    sailCount: booking.num_people_sail || 0
  })}
</div>

            <hr className="divider" aria-hidden="true" />
          </div>
        ))}
      </div>
      {sail.sail_notes?.trim() && (
        <div 
          className="sail-notes"
          dir="auto" // מיקום 2
          aria-label={t('sail.notes', { notes: sail.sail_notes })}
        >
          {t('sail.notes', { notes: sail.sail_notes })}
        </div>
      )}
      <div className="footer-box">
        <div className="participants-summary" dir="auto">
           {t('sail.totalSummary', { summary: participantsSummary.breakdown })}
        </div>
        <div 
          className="population-summary" 
          dir="auto" // מיקום 3
          aria-label={t('sail.populationType', { type: sail.population_type_name })}
        >
          {t('sail.populationType', { type: sail.population_type_name })}
        </div>
      </div>
      <div className="orca-escort-placeholder">
        {sail.require_orca_escort && (
          <div className="orca-escort-text" aria-label={t('sail.numberTwo')}>{t('sail.numberTwo')}</div>
        )}
      </div>
    </div>
  );
};

export default SailItem;