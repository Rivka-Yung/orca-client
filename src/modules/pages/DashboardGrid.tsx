// import { useTranslation } from 'react-i18next';
// import React from 'react';
// import './DashboardGrid.css';

// import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
// import { dashboardService } from '../../services/dashboard.services';
// import SailItem from '@modules/features/dashboard/SailItem';
// import { type DashboardData, type Sail } from '@modules/features/dashboard/types';
// import { usePolling } from '../../hooks/usePolling';

// import { getPollingConfig, getEnvironmentInterval } from '../../config/pollingConfig';
// import RefreshStatusBar from '../../components/RefreshStatusBar';


// const timeToMinutes = (time: string) => {
//   const [hours, minutes] = time.split(':').map(Number);
//   let totalMinutes = hours * 60 + minutes;
//   if (hours < 6) {
//     totalMinutes += 24 * 60;
//   }
//   return totalMinutes;
// };

// const DashboardGrid: React.FC = () => {
//   const { t } = useTranslation();

//   // Use polling hook for real-time updates
//   const pollingConfig = getPollingConfig('DASHBOARD_GRID');
//   const { 
//     data, 
//     isLoading, 
//     error, 
//     refresh, 
//     lastUpdated, 
//     isPaused 
//   } = usePolling<DashboardData>(
//     dashboardService.fetchDashboardData,
//     {
//       ...pollingConfig,
//       interval: getEnvironmentInterval(pollingConfig.interval)
//     }
//   );



//   // יצירת מערך של מפתחות הסירות מהנתונים שהתקבלו
//   // אם אין נתונים, נחזיר מערך ריק
//   const boatKeys = React.useMemo(
//     () => Object.keys(data?.sails_data ?? {}),
//     [data] // התלות היא ב-data מה-state
//   );

//   const columns = React.useMemo(() =>
//     boatKeys.map((boatKey: string) => ({
//       id: boatKey,
//       header: () => t(`boats.${boatKey}`, boatKey),
//       cell: () => null,
//     })),
//     [boatKeys, t]
//   );

//   const times = React.useMemo(() => {
//     // אם אין נתונים עדיין, נחזיר מערך ריק
//     if (!data?.sails_data) {
//       return [];
//     }
//     const timeSet = new Set<string>();
//     Object.values(data.sails_data).forEach(boatData => {
//       if (typeof boatData === 'object' && boatData !== null) {
//         Object.keys(boatData).forEach(time => timeSet.add(time));
//       }
//     });
//     return Array.from(timeSet).sort((a, b) => timeToMinutes(a) - timeToMinutes(b));
//   }, [data]); // התלות היא ב-data מה-state




//   const table = useReactTable({
//     // הנתונים לטבלה הם מערך עם אובייקט ריק, זה בסדר
//     data: [{}],
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//   });


//   // Handle error state first
//   if (error && !data) {
//     return <div className="error-message">{t('grid.error')}: {error.message}</div>;
//   }


//   // Show loading only for initial fetch when no data and no last update (truly first time)
//   if (!data && !lastUpdated) {
//     return <div>{t('grid.loading')}...</div>;
//   }

//   // If no data but we've had updates before, show no data message
//   if (!data) {
//     return <div>{t('grid.noData')}</div>;
//   }

//   // Check if there are no boats to display
//   if (boatKeys.length === 0) {
//     return (
//       <div className="dashboard-grid-wrapper">
//         <div style={{
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           justifyContent: 'center',
//           minHeight: '400px',
//           padding: '40px',
//           backgroundColor: '#f5f5f5',
//           borderRadius: '8px',
//           textAlign: 'center'
//         }}>
//           <span style={{ fontSize: '64px', marginBottom: '20px' }}>⛵</span>
//           <h2 style={{ fontSize: '24px', marginBottom: '16px', color: '#333' }}>
//             {t('grid.noData')}
//           </h2>
//           <p style={{ fontSize: '16px', color: '#666', maxWidth: '500px' }}>
//             {t('grid.noBoatsMessage', 'No active boats found in the system. Please add boats and sails to see data in the dashboard.')}
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="dashboard-grid-wrapper">
//       {/* Real-time status bar */}
//       <RefreshStatusBar
//         isLoading={isLoading}
//         isPaused={isPaused}
//         lastUpdated={lastUpdated}
//         onRefresh={refresh}
//         style={{ marginBottom: '10px' }}
//       />

//       <div
//         className="dashboard-grid-table"
//         role="table"
//         aria-label={t('grid.tableLabel')} >
//         <div className="dashboard-grid-row grid-cols dashboard-grid-header" role="row">
//           {table.getHeaderGroups()[0].headers.map((header) => (
//             <div
//               key={header.id}
//               className="header-cell"
//               role="columnheader"

//               aria-label={`${t('grid.columnBoat')}: ${flexRender(header.column.columnDef.header, header.getContext())}`}
//             >
//               <span role="img" aria-label={t('grid.columnBoat')} aria-hidden="true">⛵</span>{' '}
//               {flexRender(header.column.columnDef.header, header.getContext())}
//             </div>
//           ))}
//         </div>

//         {times.map((time) => (
//           <div key={time} className="dashboard-grid-row grid-cols" role="row" aria-label={`${t('grid.rowTime')} ${time}`}>
//             {boatKeys.map((boatKey) => {
//               // הלוגיקה כאן יכולה להניח ש-data קיים, כי בדקנו זאת למעלה
//               const boatData = data.sails_data[boatKey];

//               if (typeof boatData === 'string') {
//                 return <div className="sail-item inactive" key={boatKey}>{t('boats.inactiveBoat')}</div>;
//               }

//               const sail: Sail | null | undefined = boatData[time];

//               return <SailItem sail={sail ?? undefined} key={`${boatKey}-${time}`} />;
//             })}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DashboardGrid;

import { useTranslation } from 'react-i18next';
import React from 'react';
import './DashboardGrid.css';

import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { dashboardService } from '../../services/dashboard.services';
import SailItem from '@modules/features/dashboard/SailItem';
import { type DashboardData, type Sail, type Boat } from '@modules/features/dashboard/types';
import { usePolling } from '../../hooks/usePolling';

import { getPollingConfig, getEnvironmentInterval } from '../../config/pollingConfig';
import RefreshStatusBar from '../../components/RefreshStatusBar';


const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  let totalMinutes = hours * 60 + minutes;
  // Handle times past midnight for sorting (e.g., 00:30 should be after 23:30)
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

  // Memoize active boats list based on the new `data.boats` array
  const activeBoats = React.useMemo(
    () => data?.boats?.filter(boat => boat.is_active) ?? [],
    [data]
  );

  // Memoize columns based on the stable `activeBoats` array
  const columns = React.useMemo(() =>
    activeBoats.map((boat: Boat) => ({
      id: String(boat.id),
      // Header function now builds the title from boat object properties
      header: () => (
        <>
          {boat.name}
          {boat.gate_number && ` (${t('grid.gate', 'שער')} ${boat.gate_number})`}
        </>
      ),
      cell: () => null, // Cell is rendered manually below
    })),
    [activeBoats, t]
  );

  // Memoize the list of time cycles
  const times = React.useMemo(() => {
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
  }, [data]);

  const table = useReactTable({
    data: [{}], // We only need one row of data as we manually map over times
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // Handle error state
  if (error && !data) {
    return <div className="error-message">{t('grid.error')}: {error.message}</div>;
  }

  // Handle initial loading state
  if (!data && !lastUpdated) {
    return <div>{t('grid.loading')}...</div>;
  }

  // Handle case where data becomes null after initial load
  if (!data) {
    return <div>{t('grid.noData')}</div>;
  }

  // Handle case with no active boats
  if (activeBoats.length === 0) {
    return (
      <div className="dashboard-grid-wrapper">
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          minHeight: '400px', padding: '40px', backgroundColor: '#f5f5f5', borderRadius: '8px', textAlign: 'center'
        }}>
          <span style={{ fontSize: '64px', marginBottom: '20px' }}>⛵</span>
          <h2 style={{ fontSize: '24px', marginBottom: '16px', color: '#333' }}>
            {t('grid.noActiveBoats')}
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
              aria-label={`${t('grid.columnBoat')}: ${header.column.id}`}
            >
              <span role="img" aria-label={t('grid.columnBoat')} aria-hidden="true">⛵</span>{' '}
              {flexRender(header.column.columnDef.header, header.getContext())}
            </div>
          ))}
        </div>

        {times.map((time) => (
          <div key={time} className="dashboard-grid-row grid-cols" role="row" aria-label={`${t('grid.rowTime')} ${time}`}>
            {/* Iterate over the stable activeBoats array to ensure correct column order */}
            {activeBoats.map((boat) => {
              const boatId = String(boat.id);
              const boatData = data.sails_data[boatId];

              // Should not happen if data is consistent, but a good safeguard
              if (typeof boatData === 'string' || !boatData) {
                return <div className="sail-item inactive" key={boatId}>{t('boats.dataError')}</div>;
              }

              const sail: Sail | null | undefined = boatData[time];

              return <SailItem sail={sail ?? undefined} key={`${boatId}-${time}`} />;
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardGrid;