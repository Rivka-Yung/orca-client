
// import { useTranslation } from 'react-i18next';
// import { Sail, Booking } from './types';

// import './SailItem.css';

// interface SailItemProps {
//   sail?: Sail;
// }
// const SailItem = ({ sail }: SailItemProps) => {
//   const { t, i18n } = useTranslation();
//   const isRtl = i18n.dir() === 'rtl';

//   const getStatusClass = (sail: Sail): string => {
//     // אם אין שיוט או אין סטטוס, החזר סטטוס ברירת מחדל
//     if (!sail || !sail.status) {
//       return 'status-pending';
//     }

//     // מיפוי פשוט מהסטטוס שהתקבל מהשרת לשם הקלאס
//     switch (sail.status) {
//       case 'at-sea':
//         return 'status-at-sea';
//       case 'next':
//         return 'status-next';
//       case 'expired':
//         return 'status-expired';
//       case 'pending':
//       default:
//         return 'status-pending';
//     }
//   };

//   const handleAddBooking = () => {
//     console.log('+');
//   };
//   const handleAddNewBooking = () => {
//     console.log('צור שיוט חדש');
//   };

//   const handleCustomerClick = (customerName: string, customerPhone: string) => {
//     alert(`${customerName}\n${t('sail.phoneLabel')}: ${customerPhone}`);
//   };

//   const getTotalParticipants = () => {
//     if (!sail) return { breakdown: '', total: 0 };
//     const parts = [];
//     if (sail.total_people_on_activity > 0) {
//       parts.push(`${sail.total_people_on_activity} ${t('sail.inActivity', 'בפעילות')}`);
//     }
//     if (sail.total_people_on_sail > 0) {
//       parts.push(`${sail.total_people_on_sail} ${t('grid.columnBoat')}`);
//     }
//     return {
//       total: sail.total_people_on_sail + sail.total_people_on_activity,
//       breakdown: parts.join(', ')
//     };
//   };

//   // אם אין נתוני שיוט (תא ריק)
//   if (!sail) {
//     return (
//       <div className="sail-item empty">
//         <div className="top-row">
//           <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
//         </div>
//         <div className="create-new-sail" onClick={handleAddNewBooking}
//           onKeyDown={(e) => e.key === 'Enter' && handleAddNewBooking()}
//           role="button"
//           tabIndex={0}
//           aria-label={t('sail.createNew')}>
//           {t('sail.createNew')}
//         </div>
//       </div>
//     );
//   }
//   // קביעת הסטטוס והמשתנים האחרים
//   const hasPhoneBooking = sail.bookings?.some((booking: Booking) => booking.is_phone_booking);
//   const statusClass = getStatusClass(sail); // <--- שימוש בפונקציה המשודרגת
//   const participantsSummary = getTotalParticipants();

//   const displayTime = new Date(sail.planned_start_time).toLocaleTimeString('he-IL', {
//     hour: '2-digit',
//     minute: '2-digit'
//   });

//   return (
//     <div className={`sail-item ${statusClass}`} dir={isRtl ? 'rtl' : 'ltr'}>
//       <div className="top-row">
//         <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
//         {hasPhoneBooking && <div className="phone-text" aria-label={t('sail.phoneBooking')}>{t('sail.phoneBooking')}</div>}
//       </div>
//       <div className="departure-time">
//         {t('sail.departureTime', { time: displayTime })}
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
//               dir="auto" // מיקום 1
//               tabIndex={0}
//               aria-label={t('sail.customerNameAria', { name: booking.customer_name })}
//             >
//               {t('sail.customerName', { name: booking.customer_name })}
//             </div>


//             <div className="participant-count" dir="auto">
//               {t('sail.participantBreakdown', {
//                 activityCount: booking.num_people_activity || 0,
//                 sailCount: booking.num_people_sail || 0
//               })}
//             </div>

//             <hr className="divider" aria-hidden="true" />
//           </div>
//         ))}
//       </div>
//       {sail.sail_notes?.trim() && (
//         <div
//           className="sail-notes"
//           dir="auto" // מיקום 2
//           aria-label={t('sail.notes', { notes: sail.sail_notes })}
//         >
//           {t('sail.notes', { notes: sail.sail_notes })}
//         </div>
//       )}
//       <div className="footer-box">
//         <div className="participants-summary" dir="auto">
//           {t('sail.totalSummary', { summary: participantsSummary.breakdown })}
//         </div>
//         <div
//           className="population-summary"
//           dir="auto" // מיקום 3
//           aria-label={t('sail.populationType', { type: sail.population_type_name })}
//         >
//           {t('sail.populationType', { type: sail.population_type_name })}
//         </div>
//       </div>
//       <div className="orca-escort-placeholder">
//         {sail.require_orca_escort && (
//           <div className="orca-escort-text" aria-label={t('sail.numberTwo')}>{t('sail.numberTwo')}</div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SailItem;

import React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { dashboardService } from '../../../services/dashboard.services';
import CustomerPhonePopup from './CustomerPhonePopup';
import { Sail, Booking } from './types';
import './SailItem.css';

interface SailItemProps {
  sail?: Sail;
}

interface CustomerInfo {
  name: string;
  phone: string;
}

const SailItem = ({ sail }: SailItemProps) => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';


  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<{ name: string; phone: string } | null>(null);
  const [isLoadingPhone, setIsLoadingPhone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // --- פונקציות עזר פנימיות ---

  const getStatusClass = (currentSail?: Sail): string => {
    if (!currentSail || !currentSail.status) return 'status-pending';
    switch (currentSail.status) {
      case 'at-sea': return 'status-at-sea';
      case 'next': return 'status-next';
      case 'late': return 'status-expired';
      case 'pending':
      default: return 'status-pending';
    }
  };

  const handleAddBooking = () => {
    // TODO: Implement logic to open add booking modal/form for this sail
    console.log('Add booking to existing sail:', sail?.sail_id);
  };

  const handleAddNewBooking = () => {
    // TODO: Implement logic to open create new sail/booking modal/form for this time slot
    console.log('Create new sail');
  };

  // const handleCustomerClick = (customerName: string, customerPhone: string) => {
  //   // הערה: מומלץ להחליף את ה-alert במודאל (Popup) מעוצב
  //   alert(`${customerName}\n${t('sail.phoneLabel', 'טלפון')}: ${customerPhone}`);
  // };

  const handleCustomerClick = async (customerName: string, customerId: number) => {
    setIsPopupOpen(true); // פתח את הפופאפ מיד (יראה Loading)
    setIsLoadingPhone(true);
    setError(null);
    setCustomerInfo(null);

    try {
      const phoneNumber = await dashboardService.fetchCustomerPhone(customerId);
      setCustomerInfo({ name: customerName, phone: phoneNumber });
    } catch (err) {
      setError("שגיאה בהבאת מספר הטלפון");
      console.error("Failed to fetch phone number", err);
    } finally {
      setIsLoadingPhone(false);
    }
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  // const closeModal = () => {
  //   setSelectedCustomer(null);
  // };

  const getTotalParticipantsSummary = () => {
    if (!sail) return '';
    const activityTotals: { [key: string]: number } = {};

    sail.bookings.forEach(booking => {
      if (booking.num_people_activity > 0) {
        const activityName = booking.activity_name || t('sail.unknownActivity', 'פעילות');
        activityTotals[activityName] = (activityTotals[activityName] || 0) + booking.num_people_activity;
      }
    });

    const totalOnSailOnly = sail.bookings.reduce((sum, b) => sum + b.num_people_sail, 0);
    if (totalOnSailOnly > 0) {
      const boatLabel = t('sail.onBoat', 'סירה');
      activityTotals[boatLabel] = (activityTotals[boatLabel] || 0) + totalOnSailOnly;
    }

    return Object.entries(activityTotals)
      .map(([name, count]) => `${count} ${name}`)
      .join(', ');
  };

  // --- תצוגת תא ריק (אין שיוט) ---

  if (!sail) {
    return (
      <div className="sail-item empty">
        <div className="top-row">
          <button className="add-button" onClick={handleAddNewBooking} aria-label={t('sail.addBooking')}>+</button>
        </div>
        <div className="create-new-sail" onClick={handleAddNewBooking} role="button" tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleAddNewBooking()}>
          {t('sail.createNew', 'צור שיוט חדש')}
        </div>
      </div>
    );
  }

  // --- פירוק המשתנים והכנת הנתונים לתצוגה ---

  const {
    bookings,
    planned_start_time,
    status,
    require_orca_escort,
    population_type_name,
    sail_notes,
  } = sail;

  const hasPhoneBooking = bookings?.some(booking => booking.is_phone_booking);
  const statusClass = getStatusClass(sail);
  const participantsSummary = getTotalParticipantsSummary();


  // const displayTime = planned_start_time.substring(11, 16);
  const sailDate = new Date(planned_start_time);

  // 2. השתמש ב-Intl.DateTimeFormat כדי להציג את השעה לפי אזור הזמן של ישראל.
  //    זה יבטיח שהשעה תמיד תוצג נכון, לא משנה איפה המשתמש נמצא.
  const displayTime = new Intl.DateTimeFormat('he-IL', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jerusalem',
    hour12: false
  }).format(sailDate);



  // --- תצוגת תא מלא (יש שיוט) ---

  return (
    <div className={`sail-item ${statusClass}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="top-row">
        <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
        {hasPhoneBooking && <div className="phone-text">{t('sail.phoneBooking', 'הזמנה טלפונית')}</div>}
      </div>
      <div className="departure-time">
        {t('sail.departureTime', 'שעת יציאת סירה: {{time}}', { time: displayTime })}
      </div>


      <div className="bookings-list" role="region" aria-label={t('sail.bookingList', 'רשימת הזמנות')}>
        {bookings?.map((booking, index) => (
          <React.Fragment key={booking.booking_id}>
            {index > 0 && <hr className="divider" aria-hidden="true" />}
            <div className="booking-item">
              <div
                className="customer-name"
                onClick={() => handleCustomerClick(booking.customer_name, booking.customer_id)}
                onKeyDown={(e) => e.key === 'Enter' && handleCustomerClick(booking.customer_name, booking.customer_id)}
                role="button"
                tabIndex={0}
                aria-label={`${t('sail.customerName', 'לקוח')}: ${booking.customer_name}`}
              >
                {booking.customer_name}
                {require_orca_escort && <span className="orca-escort-asterisk"> *</span>}
              </div>

              <div className="participant-count" dir="auto">
                {booking.num_people_activity > 0 && `${booking.num_people_activity} ${booking.activity_name}`}
                {booking.num_people_activity > 0 && booking.num_people_sail > 0 && ', '}
                {booking.num_people_sail > 0 && `${booking.num_people_sail} ${t('sail.onBoat', 'סירה')}`}
              </div>
              {booking.booking_notes && (
                <div className="sail-notes" dir="auto">
                  📝 {booking.booking_notes}
                </div>
              )}
              {/* {booking.booking_notes && (
                <div className="booking-notes">
                  {booking.booking_notes}
                </div>
              )} */}
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="footer-box">
        <div className="participants-summary" dir="auto">
          <strong>{t('sail.totalSummary', 'סה"כ')}:</strong> {participantsSummary}
        </div>
        <div className="population-summary" dir="auto">
          {population_type_name}
        </div>
      </div>

      {isPopupOpen && (
        <CustomerPhonePopup
          isLoading={isLoadingPhone}
          error={error}
          customerName={customerInfo?.name || ''}
          customerPhone={customerInfo?.phone || ''}
          onClose={closePopup}
        />
      )}
    </div>
  );
};

export default SailItem;