// import React from 'react';
// import SailDetailsComponent from '@modules/features/SailDetails/Details';
// import OrderTable from '@modules/features/SailDetails/OrderTable';
// import CapacitySummaryCard from '@modules/features/SailDetails/Capacity';
// import ButtonDetail from '@modules/features/SailDetails/ButtonDetail';
// import './SailDetails.css';

// const SailDetails2: React.FC = () => {
//   // נתונים לדוגמה, יגיעו מהשרת או state
//   const totalSailPassengers = 6;
//   const totalActivityPassengers = 3;
//   const boatMaxCapacity = 15;

//   const totalOccupancy = totalSailPassengers + totalActivityPassengers;

//   // חישוב מצב הכפתור "הוסף" - ננעל אם כל המקומות תפוסים
//   const isAddDisabled = totalOccupancy >= boatMaxCapacity;

//   // ניתן להוסיף תנאי הרשאות בעתיד
//   const isUpdateDisabled = false;
//   const isSettingsDisabled = false;

//   return (
//     <div className='sail-details-contain'>
//       <SailDetailsComponent />
//       <OrderTable />
      
//       <CapacitySummaryCard
//         maxCapacity={boatMaxCapacity}
//         occupancySail={totalSailPassengers}
//         occupancyActivity={totalActivityPassengers}
//       />

//       <ButtonDetail
//         isAddDisabled={isAddDisabled}
//         isUpdateDisabled={isUpdateDisabled}
//         isSettingsDisabled={isSettingsDisabled}
//       />
//     </div>
//   );
// };

// export default SailDetails2;
