import { useTranslation } from 'react-i18next';


import React from 'react';
import data from '../../services/dashboradService.json';
import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import '../styles/DashboardGrid.css';
import SailItem from '@components/SailItem';

// const DashboardGrid: React.FC = () => {
//   const { t } = useTranslation();

//   const columns = data.boats.map((boat: any) => ({
//     id: String(boat.boat_id),
//     header: () => boat.boat_name,
//     cell: () => null,
//   }));
  
//   const table = useReactTable({
//     data: [{}],
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//   });
  
 
  
// const getUniqueTimes = () => {
//   const result: string[] = [];
//   const now = new Date();

//   let hours = now.getHours();
//   let minutes = now.getMinutes();

//   // עיגול קדימה לחצי שעה הקרובה
//   if (minutes >= 30) {
//     hours += 1;
//     minutes = 0;
//   } else {
//     minutes = 30;
//   }

//   for (let i = 0; i < 4; i++) {
//     const h = String(hours).padStart(2, '0');
//     const m = String(minutes).padStart(2, '0');
//     result.push(`${h}:${m}`);

//     minutes += 30;
//     if (minutes >= 60) {
//       minutes = 0;
//       hours += 1;
//     }
//   }

//   return result;
// };


//   const times = getUniqueTimes();
  
//   return (
//     <div className="dashboard-grid-wrapper">
//       <div className="dashboard-grid-table"   role="table"
//   aria-label="טבלת מצב שיוטים לפי שעות וסירות">
//         {/* שורת כותרות */}
//         <div className="dashboard-grid-row grid-cols dashboard-grid-header"  role="row">
//           {table.getHeaderGroups()[0].headers.map((header) => (
//             <div key={header.id} className="header-cell"
//                   role="columnheader"
//       aria-label={`סירה: ${flexRender(header.column.columnDef.header, header.getContext())}`}>
//               <span role="img" aria-label="סירה" aria-hidden="true">⛵</span>{' '}
//               {flexRender(header.column.columnDef.header, header.getContext())}
//             </div>
//           ))}
//         </div>
        
//         {/* שורות תוכן לפי שעות */}
//         {times.map((time) => (
//           <div key={time} className="dashboard-grid-row grid-cols"
//            role="row"
//     aria-label={`שיוטים בשעה ${time}`}>
//             {data.boats.map((boat) => {
//               // שינוי עיקרי: החלפת find ב-filter כדי לקבל כל השיוטים
//               const sails = boat.sails.filter((s: any) => s.planned_start_time === time);
              
//               // אם אין שיוטים באותה שעה, הצג תא רק
//               if (sails.length === 0) {
//                 return <SailItem sail={null} key={boat.boat_id} />;
//               }
              
//               // אם יש שיוט אחד, הצג אותו כרגיל
//               if (sails.length === 1) {
//                 return <SailItem sail={sails[0]} key={boat.boat_id} />;
//               }
              
//               // אם יש יותר משיוט אחד, צור שיוט מאוחד עם כל ההזמנות
//               const combinedSail = {
//                 ...sails[0], // קח את הבסיס מהשיוט הראשון
//                 bookings: sails.flatMap(sail => sail.bookings) // אחד את כל ההזמנות
//               };
              
//               return <SailItem sail={combinedSail} key={boat.boat_id} />;
//             })}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DashboardGrid;

const DashboardGrid: React.FC = () => {
  const { t } = useTranslation();

  const columns = data.boats.map((boat: any) => ({
    id: String(boat.boat_id),
    header: () => boat.boat_name,
    cell: () => null,
  }));

  const table = useReactTable({
    data: [{}],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const getUniqueTimes = () => {
    const result: string[] = [];
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    if (minutes >= 30) {
      hours += 1;
      minutes = 0;
    } else {
      minutes = 30;
    }
    for (let i = 0; i < 4; i++) {
      const h = String(hours).padStart(2, '0');
      const m = String(minutes).padStart(2, '0');
      result.push(`${h}:${m}`);
      minutes += 30;
      if (minutes >= 60) {
        minutes = 0;
        hours += 1;
      }
    }
    return result;
  };

  const times = getUniqueTimes();

  return (
    <div className="dashboard-grid-wrapper">
      <div
        className="dashboard-grid-table"
        role="table"
        aria-label={t('grid.tableLabel')}
      >
        <div className="dashboard-grid-row grid-cols dashboard-grid-header" role="row">
          {table.getHeaderGroups()[0].headers.map((header) => (
            <div
              key={header.id}
              className="header-cell"
              role="columnheader"
              aria-label={`${t('grid.columnBoat')}: ${flexRender(header.column.columnDef.header, header.getContext())}`}
            >
              <span role="img" aria-label="סירה" aria-hidden="true">⛵</span>{' '}
              {flexRender(header.column.columnDef.header, header.getContext())}
            </div>
          ))}
        </div>

        {times.map((time) => (
          <div key={time} className="dashboard-grid-row grid-cols" role="row" aria-label={`${t('grid.rowTime')} ${time}`}>
            {data.boats.map((boat) => {
              const sails = boat.sails.filter((s: any) => s.planned_start_time === time);
              if (sails.length === 0) {
                return <SailItem sail={null} key={boat.boat_id} />;
              }
              if (sails.length === 1) {
                return <SailItem sail={sails[0]} key={boat.boat_id} />;
              }
              const combinedSail = {
                ...sails[0],
                bookings: sails.flatMap(sail => sail.bookings)
              };
              return <SailItem sail={combinedSail} key={boat.boat_id} />;
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardGrid;