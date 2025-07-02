import { useTranslation } from 'react-i18next';

import './SailItem.css';

const SailItem = ({ sail }: any) => {
  const { t } = useTranslation();

  // console.log('sail', sail);

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'יצאה': return 'status-at-sea';         // תכלת
      case 'הסירה הבאה בתור': return 'status-next';     // ורוד
      case 'הזמנה באיחור': return 'status-expired';  // אדום
      case 'טרם יצאה': return 'status-pending';          // לבן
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

    sail.bookings.forEach((booking: any) => {
      totalSail += booking.num_people_sail || 0;
      totalActivity += booking.num_people_activity || 0;
    });

    const parts = [];
    if (totalActivity > 0) parts.push(`${totalActivity} ${sail.main_activity}`);
    if (totalSail > 0) parts.push(`${totalSail} סירה`);

    return {
      total: totalSail + totalActivity,
      breakdown: parts.join(', ')
    };
  };


  const hasPhoneBooking = sail?.bookings?.some((booking: any) => booking.is_phone_booking);
  const statusClass = getStatusClass(sail?.status);


  // console.log('sail.status:', sail?.status);

  const participantsSummary = getTotalParticipants();

  if (!sail) {


    return (
      <div className="sail-item empty">
        <div className="top-row">
          <button className="add-button" onClick={handleAddBooking} aria-label="הוספת הזמנה לשיוט">+</button>
        </div>
        <div className="create-new-sail" onClick={handleAddNewBooking}
          onKeyDown={(e) => e.key === 'Enter' && handleAddNewBooking()}
          role="button"
          tabIndex={0}
          aria-label="צור שיוט חדש">
          צור שיוט חדש
        </div>
      </div>
    );
  }



   return (
    <div className={`sail-item ${statusClass}`}>
      <div className="top-row">
        <button className="add-button" onClick={handleAddBooking} aria-label={t('sail.addBooking')}>+</button>
        {hasPhoneBooking && <div className="phone-text" aria-label={t('sail.phoneBooking')}>{t('sail.phoneBooking')}</div>}
      </div>
      <div className="departure-time">{t('sail.departureTime')}: {sail.planned_start_time}</div>
      <hr className="divider" aria-hidden="true" />
      <div className="bookings-list" role="region" aria-label={t('sail.bookingList')}>
        {sail.bookings?.map((booking: any) => (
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
              שיט: {booking.num_people_activity || 0} {sail.main_activity}, {booking.num_people_sail || 0} סירה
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
          {t('sail.populationType')}: {sail.population_type}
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


//   return (
//     <div className={`sail-item ${statusClass}`}>
//       <div className="top-row">
//         <button className="add-button" onClick={handleAddBooking} aria-label="הוספת הזמנה לשיוט">+</button>
//         {hasPhoneBooking && <div className="phone-text" aria-label="הזמנה טלפונית">*הזמנה טלפונית</div>}
//       </div>

//       <div className="departure-time">
//         שעת יציאת סירה: {sail.planned_start_time}
//       </div>

//       <hr className="divider" aria-hidden="true" />

//       <div className="bookings-list"  role="region" aria-label="רשימת הזמנות">
//         {sail.bookings?.map((booking) => (



//           <div key={booking.booking_id} className="booking-item">

//             <div
//               className="customer-name"
//               onClick={() => handleCustomerClick(booking.customer_name, booking.customer_phone)}
//               onKeyDown={(e) => e.key === 'Enter' && handleCustomerClick(booking.customer_name, booking.customer_phone)}
//               role="button"
//               tabIndex={0}
//               aria-label={`פרטי לקוח: ${booking.customer_name}, לחץ לפרטים`}
//             >
//               שם: {booking.customer_name}
//             </div>
//             <div className="participant-count">
//               שיט: {booking.num_people_activity || 0} {sail.main_activity}, {booking.num_people_sail || 0} סירה
//             </div>


//             {/* {booking.notes && (
//               <div className="booking-notes">{booking.notes}</div>
//             )} */}
//             <hr className="divider" aria-hidden="true" />
//           </div>
//         ))}
//       </div>


//       {sail.notes?.trim() && (
//         <div className="sail-notes" aria-label={`הערות לשיוט: ${sail.notes}`}>
//           הערות: {sail.notes}
//         </div>
//       )}




//       <div className="footer-box">
//         <div className="participants-summary">
//           סה"כ: {participantsSummary.breakdown}
//         </div>
//         <div className="population-summary" aria-label={`סוג לקוח: ${sail.population_type}`}>
//           סוג לקוח: {sail.population_type}
//         </div>
//       </div>

//       <div className="orca-escort-placeholder">
//         {sail.requires_orca_escort_2 && (
//           <div className="orca-escort-text" aria-label="*מספר 2 ">*מספר 2</div>
//         )}
//       </div>
//     </div>




//   );
// };

// export default SailItem;


