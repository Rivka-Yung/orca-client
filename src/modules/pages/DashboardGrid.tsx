import { useTranslation } from 'react-i18next';
import React from 'react';

import jsonData from '../../services/dashboradService.json';
import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import './DashboardGrid.css';
import SailItem from '@modules/features/dashboard/SailItem';
import { type Sail, type Boat, type DashboardData } from '@modules/features/dashboard/types';

// =================== תחילת התיקון (1) ===================
// העברנו את הפונקציה אל מחוץ לקומפוננטה.
// היא לא תלויה בשום דבר מתוך הקומפוננטה, ולכן אין סיבה שתווצר מחדש בכל רינדור.
const getUniqueTimes = (): string[] => {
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
// ==================== סוף התיקון (1) ====================

// =================== תחילת התיקון (2) ===================
// השתמשנו ב-Type Assertion ('as') כדי להגיד ל-TS שאנחנו בטוחים במבנה של ה-JSON.
const data: DashboardData = jsonData as DashboardData;
// ==================== סוף התיקון (2) ====================


const DashboardGrid: React.FC = () => {
  const { t } = useTranslation();

  // מומלץ לעטוף חישובים כאלה ב-useMemo כדי למנוע יצירה מחדש של המערך בכל רינדור.
  const columns = React.useMemo(() => 
    data.boats.map((boat: Boat) => ({
      id: String(boat.boat_id),
      // header: () => boat.boat_name,
      header: () => t(`boats.${boat.boat_id}`),
      cell: () => null, 
    })), 
    [data.boats] // התלות היא במערך הסירות
  );

  const table = useReactTable({
    data: [{}], // הנתונים כאן לא באמת בשימוש, הטבלה משמשת רק לכותרות
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // הפונקציה נקראת פעם אחת, והערך נשמר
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
              {/* ==================== שינוי כאן ==================== */}
              <span role="img" aria-label={t('grid.columnBoat')} aria-hidden="true">⛵</span>{' '}
              {flexRender(header.column.columnDef.header, header.getContext())}
            </div>
          ))}
        </div>

        {/* שורת השגיאה הזו אמורה להיות תקינה עכשיו */}
        {times.map((time) => (
          <div key={time} className="dashboard-grid-row grid-cols" role="row" aria-label={`${t('grid.rowTime')} ${time}`}>
            {data.boats.map((boat: Boat) => {
              const sails = boat.sails.filter((s: Sail) => s.planned_start_time === time);
              
              if (sails.length === 0) {
                return <SailItem sail={undefined} key={boat.boat_id} />;
              }
              if (sails.length === 1) {
                return <SailItem sail={sails[0]} key={boat.boat_id} />;
              }

              const combinedSail: Sail = {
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