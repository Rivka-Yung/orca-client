import { useTranslation } from 'react-i18next';
import React from 'react';
import './DashboardGrid.css';

import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { dashboardService } from '../../services/dashboard.services';
import SailItem from '@modules/features/dashboard/SailItem';
import { type DashboardData, type Sail } from '@modules/features/dashboard/types';
import { usePolling } from '../../hooks/usePolling';

import { getPollingConfig, getEnvironmentInterval } from '../../config/pollingConfig';
import RefreshStatusBar from '../../components/RefreshStatusBar';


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

  // Use polling hook for real-time updates
  const pollingConfig = getPollingConfig('DASHBOARD_GRID');
  const { 
    data, 
    isLoading, 
    error, 
    refresh, 
    lastUpdated, 
    isPaused 
  } = usePolling<DashboardData>(
    dashboardService.fetchDashboardData,
    {
      ...pollingConfig,
      interval: getEnvironmentInterval(pollingConfig.interval)
    }
  );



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


  // Handle error state first
  if (error && !data) {
    return <div className="error-message">{t('grid.error')}: {error.message}</div>;
  }


  // Show loading only for initial fetch when no data and no last update (truly first time)
  if (!data && !lastUpdated) {
    return <div>{t('grid.loading')}...</div>;
  }

  // If no data but we've had updates before, show no data message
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
            {t('grid.noData')}
          </h2>
          <p style={{ fontSize: '16px', color: '#666', maxWidth: '500px' }}>
            {t('grid.noBoatsMessage', 'No active boats found in the system. Please add boats and sails to see data in the dashboard.')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-grid-wrapper">
      {/* Real-time status bar */}
      <RefreshStatusBar
        isLoading={isLoading}
        isPaused={isPaused}
        lastUpdated={lastUpdated}
        onRefresh={refresh}
        style={{ marginBottom: '10px' }}
      />
      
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