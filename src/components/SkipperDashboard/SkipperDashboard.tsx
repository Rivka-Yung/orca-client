import React, { useEffect, useState, useCallback } from 'react';
import BoatCard from './BoatCard';
import NoSailCard from './NoSailCard';
import { useTranslation } from 'react-i18next';
import { fetchCurrentSails, Sail } from '../../services/sailApi';
import { fetchNextSailsForToday } from '../../services/nextSailApi';
import Toast from './Toast';
import './SkipperDashboard.css';
import { fetchNextSailsForBoat } from '../../services/sailApi';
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

  const [currentSails, setCurrentSails] = useState<CurrentSail[]>([]);
  const [nextSails, setNextSails] = useState<NextSailResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isEmptyObject = (obj: any) =>
    obj && typeof obj === 'object' && Object.keys(obj).length === 0;

  const [toastInfo, setToastInfo] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });
  const showToast = useCallback((message: string) => {
    setToastInfo({ message, visible: true });
  }, []);

  // עדכון סטטוס של הפלגה
  const updateSingleBoat = useCallback((boatId: number, responseFromUpdate: any, actionIsDepart: boolean) => {
    //קבלה מהשרת אובייקט עם סטטוס מעודכן
    const updatedSail = responseFromUpdate.sail;
    if (updatedSail && updatedSail.id && !updatedSail.sail_id) {
      updatedSail.sail_id = updatedSail.id;
    }

    if (actionIsDepart) {
      // תרחיש 1: הסירה יצאה לים (actionIsDepart is true) 
      setCurrentSails(prevSails =>
        prevSails.map(current => {
          if (current.boat_id === boatId) {
            return { ...current, sail: updatedSail };
          }
          return current;
        })
      );
    } else {
      // תרחיש 2: הסירה חזרה למרינה (actionIsDepart is false) 
      const nextSailFromServer = responseFromUpdate.next_sail;

      setCurrentSails(prevSails =>
        prevSails.map(current => {
          if (current.boat_id === boatId) {
            if (nextSailFromServer) {
              // אם ה-ID של ההפלגה הבאה נקרא 'id', נשנה את שמו ל'sail_id'
              if (nextSailFromServer.id && !nextSailFromServer.sail_id) {
                nextSailFromServer.sail_id = nextSailFromServer.id;
              }
              // החלפת ההפלגה שהסתיימה בהפלגה הבאה בתור
              return { ...current, sail: nextSailFromServer };
            }
            // אם אין הפלגה הבאה, נחזיר אובייקט ריק.
            return { ...current, sail: {} };
          }
          return current;
        })
      );
    }

    // הלוגיקה של עדכון nextSails (מערך ההפלגות העתידיות)
    if (updatedSail) {  
      setNextSails(prevNextSails =>
        prevNextSails.map(boatSails => {
          if (boatSails.boat_id === boatId) {
            const updatedUpcoming = boatSails.upcoming_sails.filter(
              s => s.sail_id !== updatedSail.sail_id
            );
            return { ...boatSails, upcoming_sails: updatedUpcoming };
          }
          return boatSails;
        })
      );
    }
  }, []); 

  const refreshData = useCallback(async () => {
    try {
      setLoading(true); 
      const [current, next] = await Promise.all([
        fetchCurrentSails(),
        fetchNextSailsForToday(),
      ]);
      setCurrentSails(current);
      setNextSails(next);
      setError(null); // נקה שגיאות קודמות
    } catch (e) {
      setError(t('SkipperDashboard.fetchError'));
    } finally {
      setLoading(false);
    }
  }, [t]);
  useEffect(() => {
    refreshData();
  }, [refreshData]); 
  if (loading) return <div>{t('SkipperDashboard.loading')}</div>;
  if (error) return <div>{error}</div>;
 
  // בונים מפה מה-nextSails לפי boat_id, כדי לחלץ את ההפלגה הבאה בקלות
  const nextSailMap = new Map<number, Sail>();

  nextSails.forEach(boatNextSail => {
    if (boatNextSail.upcoming_sails.length > 0) {
      const currentSail = currentSails.find(cs => cs.boat_id === boatNextSail.boat_id)?.sail;
      const currentSailId = currentSail && 'sail_id' in currentSail ? currentSail.sail_id : undefined;

      // מסננים שיוטים שהסטטוס שלהם הוא לא 'completed' וגם לא השיוט הנוכחי
      const upcomingSailsFiltered = boatNextSail.upcoming_sails.filter(s =>
        s.status !== 'completed' && s.sail_id !== currentSailId
      );

      // בוחרים את השיוט הבא שסטטוסו pending או delayed
      const upcoming = upcomingSailsFiltered.find(s =>
        s.status === 'pending' || s.status === 'delayed'
      );

      if (upcoming) {
        nextSailMap.set(boatNextSail.boat_id, upcoming);
      }
    }
  });


  return (
    <div className="skipper-dashboard">
      {toastInfo.visible && (
        <Toast
          message={toastInfo.message}
          onClose={() => setToastInfo({ message: '', visible: false })}
        />
      )}

 
      {currentSails.map(({ boat_id, boat_name, sail }) => {
        if (isEmptyObject(sail)) {
          return (
            <NoSailCard
              key={`nosail-${boat_id}`}
              boatName={boat_name}
              gateNumber={boat_id}
            />
          );
        }

        const typedSail = sail as Sail; 
        const nextSail = nextSailMap.get(boat_id);
        console.log('Creating BoatCard for boat', boat_name, 'with sailId:', typedSail.sail_id);
        return (
          <BoatCard
            onUpdate={(response, status) => updateSingleBoat(boat_id, response, status)}
            onShowToast={showToast}
            key={typedSail.sail_id || `boat-${boat_id}`}
            boatName={boat_name}
            gateNumber={boat_id}
            isAtSea={typedSail.status === 'in_progress'}
            sailId={typedSail.sail_id}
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