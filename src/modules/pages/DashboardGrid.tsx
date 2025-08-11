import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react';
import './DashboardGrid.css';

import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { dashboardService } from '../../services/dashboard.services';
import SailItem from '@modules/features/dashboard/SailItem';
import { type DashboardData, type Sail } from '@modules/features/dashboard/types';


const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  let totalMinutes = hours * 60 + minutes;
  if (hours < 6) {
    totalMinutes += 24 * 60;
  }
  return totalMinutes;
};

const DashboardGrid: React.FC = () => {
  const { t } = useTranslation();


  // מצב לאחסון הנתונים מהשרת. מתחיל כ-null
  const [data, setData] = useState<DashboardData | null>(null);
  // מצב שיגיד לנו אם אנחנו כרגע בתהליך טעינה
  const [isLoading, setIsLoading] = useState<boolean>(true);
  // מצב לאחסון שגיאות אם הקריאה נכשלת
  const [error, setError] = useState<Error | null>(null);


  useEffect(() => {
    // פונקציה אסינכרונית פנימית לטעינת הנתונים
    const loadData = async () => {
      try {
        // קריאה לשירות שיצרנו
        const fetchedData = await dashboardService.fetchDashboardData();
        setData(fetchedData); // שמירת הנתונים ב-state
      } catch (err) {
        // אם יש שגיאה (מה-interceptor), נשמור אותה
        setError(err as Error);
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        // בכל מקרה (הצלחה או כישלון), נסיים את מצב הטעינה
        setIsLoading(false);
      }
    };

    loadData(); // קריאה לפונקציה כשהקומפוננטה נטענת
  }, []); // המערך הריק [] מבטיח שה-useEffect ירוץ פעם אחת בלבד



  // יצירת מערך של מפתחות הסירות מהנתונים שהתקבלו
  // אם אין נתונים, נחזיר מערך ריק
  const boatKeys = React.useMemo(
    () => Object.keys(data?.sails_data ?? {}),
    [data] // התלות היא ב-data מה-state
  );

  const columns = React.useMemo(() =>
    boatKeys.map((boatKey: string) => ({
      id: boatKey,
      header: () => t(`boats.${boatKey}`, boatKey),
      cell: () => null,
    })),
    [boatKeys, t]
  );

  const times = React.useMemo(() => {
    // אם אין נתונים עדיין, נחזיר מערך ריק
    if (!data?.sails_data) {
      return [];
    }
    const timeSet = new Set<string>();
    Object.values(data.sails_data).forEach(boatData => {
      if (typeof boatData === 'object' && boatData !== null) {
        Object.keys(boatData).forEach(time => timeSet.add(time));
      }
    });
    return Array.from(timeSet).sort((a, b) => timeToMinutes(a) - timeToMinutes(b));
  }, [data]); // התלות היא ב-data מה-state




  const table = useReactTable({
    // הנתונים לטבלה הם מערך עם אובייקט ריק, זה בסדר
    data: [{}],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });


  if (isLoading) {
    return <div>{t('grid.loading')}...</div>;
  }

  if (error) {
    return <div className="error-message">{t('grid.error')}: {error.message}</div>;
  }

  if (!data) {
    return <div>{t('grid.noData')}</div>;
  }

  // Check if there are no boats to display
  if (boatKeys.length === 0) {
    return (
      <div className="dashboard-grid-wrapper">
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          padding: '40px',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '64px', marginBottom: '20px' }}>⛵</span>
          <h2 style={{ fontSize: '24px', marginBottom: '16px', color: '#333' }}>
            אין נתוני שיוטים להצגה
          </h2>
          <p style={{ fontSize: '16px', color: '#666', maxWidth: '500px' }}>
            לא נמצאו סירות פעילות במערכת. יש להוסיף סירות ושיוטים כדי לראות נתונים בדשבורד.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-grid-wrapper">
      <div
        className="dashboard-grid-table"
        role="table"
        aria-label={t('grid.tableLabel')} >
        <div className="dashboard-grid-row grid-cols dashboard-grid-header" role="row">
          {table.getHeaderGroups()[0].headers.map((header) => (
            <div
              key={header.id}
              className="header-cell"
              role="columnheader"

              aria-label={`${t('grid.columnBoat')}: ${flexRender(header.column.columnDef.header, header.getContext())}`}
            >
              <span role="img" aria-label={t('grid.columnBoat')} aria-hidden="true">⛵</span>{' '}
              {flexRender(header.column.columnDef.header, header.getContext())}
            </div>
          ))}
        </div>

        {times.map((time) => (
          <div key={time} className="dashboard-grid-row grid-cols" role="row" aria-label={`${t('grid.rowTime')} ${time}`}>
            {boatKeys.map((boatKey) => {
              // הלוגיקה כאן יכולה להניח ש-data קיים, כי בדקנו זאת למעלה
              const boatData = data.sails_data[boatKey];

              if (typeof boatData === 'string') {
                return <div className="sail-item inactive" key={boatKey}>{t('boats.inactiveBoat')}</div>;
              }

              const sail: Sail | null | undefined = boatData[time];

              return <SailItem sail={sail ?? undefined} key={`${boatKey}-${time}`} />;
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardGrid;