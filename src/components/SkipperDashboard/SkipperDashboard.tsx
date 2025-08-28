import React from 'react';
import './SkipperDashboard.css';
import BoatCard from './BoatCard';
import NoSailCard from './NoSailCard';
import { useTranslation } from 'react-i18next';
import { fetchCurrentSails, Sail } from '../../services/sailApi';
import { fetchNextSailsForToday } from '../../services/nextSailApi';
import { usePolling } from '../../hooks/usePolling';
import { getPollingConfig, getEnvironmentInterval } from '../../config/pollingConfig';
import RefreshStatusBar from '../RefreshStatusBar';

type CurrentSail = {
  boat_id: number;
  boat_name: string;
  sail: Sail | {}; // הטיפוס יכול להיות הפלגה או אובייקט ריק
};

type NextSailResponse = {
  boat_id: number;
  boat_name: string;
  status: string;
  upcoming_sails: Sail[];
};

type SkipperDashboardData = {
  currentSails: CurrentSail[];
  nextSails: NextSailResponse[];
};

const SkipperDashboard: React.FC = () => {
  const { t } = useTranslation();

  // פונקציית עזר לבדיקת אובייקט ריק
  const isEmptyObject = (obj: any) =>
    obj && typeof obj === 'object' && Object.keys(obj).length === 0;

  // Combined fetch function for polling
  const fetchSkipperData = async (): Promise<SkipperDashboardData> => {
    const [current, next] = await Promise.all([
      fetchCurrentSails(),
      fetchNextSailsForToday(),
    ]);
    return {
      currentSails: current,
      nextSails: next
    };
  };

  // Use polling hook for real-time updates
  const pollingConfig = getPollingConfig('SKIPPER_DASHBOARD');
  const { 
    data, 
    isLoading: loading, 
    error, 
    refresh, 
    lastUpdated, 
    isPaused 
  } = usePolling<SkipperDashboardData>(
    fetchSkipperData,
    {
      ...pollingConfig,
      interval: getEnvironmentInterval(pollingConfig.interval)
    }
  );

  // Extract data for easier access
  const currentSails = data?.currentSails || [];
  const nextSails = data?.nextSails || [];

  // Handle error state first when no data is available
  if (error && !data) {
    return (
      <div className="skipper-dashboard" style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
        <h2>{error.message || t('SkipperDashboard.fetchError')}</h2>
        <button
          onClick={refresh}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            background: 'white',
            cursor: 'pointer'
          }}
        >
          {t('autoRefresh.retrying')}
        </button>
      </div>
    );
  }

  // Show loading only for initial fetch when no data exists yet
  if (loading && !data) {
    return (
      <div className="skipper-dashboard" style={{ textAlign: 'center', padding: '50px' }}>
        <h2>{t('SkipperDashboard.loading')}</h2>
      </div>
    );
  }

  // בונים מפה מה-nextSails לפי boat_id, כדי לחלץ את ההפלגה הבאה בקלות
  const nextSailMap = new Map<number, Sail>();
  nextSails.forEach(boatNextSail => {
    if (boatNextSail.upcoming_sails.length > 0) {
      // כאן כדאי לוודא שלוקחים את ההפלגה הבאה האמיתית, ולא רק הראשונה
      const upcoming = boatNextSail.upcoming_sails.find(s => s.status === 'pending' || s.status === 'delayed');
      if (upcoming) {
        nextSailMap.set(boatNextSail.boat_id, upcoming);
      }
    }
  });


  // Check if we have any data to display
  if (currentSails.length === 0) {
    return (
      <div className="skipper-dashboard">
        <h1 className="dashboard-title">{t('SkipperDashboard.title', 'Skipper Dashboard')}</h1>
        
        {/* Always show status bar */}
        <RefreshStatusBar
          isLoading={loading}
          isPaused={isPaused}
          lastUpdated={lastUpdated}
          onRefresh={refresh}
        />
        
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>{t('SkipperDashboard.noSail')}</h2>
          <p>{t('SkipperDashboard.noSail')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="skipper-dashboard">
      <h1 className="dashboard-title">{t('SkipperDashboard.title', 'Skipper Dashboard')}</h1>
      
      {/* Real-time status bar */}
      <RefreshStatusBar
        isLoading={loading}
        isPaused={isPaused}
        lastUpdated={lastUpdated}
        onRefresh={refresh}
      />
      
      {currentSails.map(({ boat_id, boat_name, sail }) => {
        
        // **הלוגיקה המרכזית**
        // אם אובייקט ה-sail ריק, זה אומר שאין לסירה הפלגה פעילה/ממתינה היום
        if (isEmptyObject(sail)) {
          return (
            <NoSailCard
              key={`nosail-${boat_id}`}
              boatName={boat_name}
              gateNumber={boat_id} // 'gateNumber' הוא למעשה boat_id
            />
          );
        }

        // אם הגענו לכאן, יש אובייקט sail תקין
        const typedSail = sail as Sail; // Type assertion for easier access
        const nextSail = nextSailMap.get(boat_id);

        return (
          <BoatCard
            key={typedSail.sail_id}
            boatName={boat_name}
            gateNumber={boat_id}
            isAtSea={typedSail.status === 'in_progress'} // הגדרה דינמית
            requiresEscort={!!typedSail.requires_orca_escort}
            departureTime={typedSail.planned_start_time}
            activityType={typedSail.activity_name}
            peopleInActivity={parseInt(typedSail.total_people_on_activity, 10) || 0}
            peopleInSail={parseInt(typedSail.total_people_on_sail, 10) || 0}
            customerType={typedSail.population_type_name}
            reservations={Array.isArray(typedSail.bookings) ? typedSail.bookings.map(b => ({
              name: b.booker_name,
              sailers: b.num_people_sail,
              activities: b.num_people_activity,
            })) : []}
            nextSail={nextSail ? {
              departureTime: nextSail.planned_start_time,
              activityType: nextSail.activity_name,
              requiresEscort: !!nextSail.requires_orca_escort,
              peopleCount: parseInt(nextSail.total_people_on_sail, 10) || 0,
            } : undefined}
            language="he"
          />
        );
      })}
    </div>
  );
}

export default SkipperDashboard;