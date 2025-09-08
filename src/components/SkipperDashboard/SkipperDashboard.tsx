import React, { useEffect, useState, useCallback } from 'react';
import BoatCard from './BoatCard';
import NoSailCard from './NoSailCard';
import { useTranslation } from 'react-i18next';
import { fetchNextSailsForToday } from '../../services/nextSailApi'; // וודא שזה מגיע משם או מ-sailApi
import Toast from './Toast';
import './SkipperDashboard.css';
import { usePolling } from '../../hooks/usePolling';
import { getPollingConfig } from '../../config/pollingConfig';
import RefreshStatusBar from '../RefreshStatusBar';
import { fetchCurrentSails, Sail, fetchLatePhoneReservations, LatePhoneReservation, revertLateSail, processLateSails } from '../../services/sailApi';

type CurrentSail = {
  boat_id: number;
  boat_name: string;
  sail: Sail | {}; // הטיפוס יכול להיות הפלגה או אובייקט ריק
  originalLateSailId?: number; 
};

type NextSailResponse = {
  boat_id: number;
  boat_name: string;
  status: string;
  upcoming_sails: Sail[];
};

const SkipperDashboard: React.FC = () => {
  const { t } = useTranslation();
  const [currentSails, setCurrentSails] = useState<CurrentSail[]>([]);
  const [nextSails, setNextSails] = useState<NextSailResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [transferredSails, setTransferredSails] = useState<Sail[]>([]);
  const [showTransferredList, setShowTransferredList] = useState(false);
  const [lateSailIds, setLateSailIds] = useState<Set<number>>(new Set()); // שיוטים טלפוניים מאוחרים שטרם טופלו
  const [transferredSailsInfo, setTransferredSailsInfo] = useState<Map<number, number>>(new Map()); // Map: sailId (של השיוט שהועבר אליו) -> originalLateSailId
  const isEmptyObject = (obj: any) =>
    obj && typeof obj === 'object' && Object.keys(obj).length === 0;

  const [toastInfo, setToastInfo] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });
  const showToast = useCallback((message: string) => {
    setToastInfo({ message, visible: true });
  }, []);

  const LATE_SAIL_POLLING_CONFIG = getPollingConfig('SKIPPER_DASHBOARD');
  const MAIN_DASHBOARD_POLLING_CONFIG = getPollingConfig('SKIPPER_DASHBOARD'); // אם יש קונפיגורציה שונה, עדכן כאן

  // עדכון סטטוס של הפלגה
  const updateSingleBoat = useCallback((boatId: number, responseFromUpdate: any, actionIsDepart: boolean) => {
    const updatedSail = responseFromUpdate.sail;
    if (updatedSail && updatedSail.id && !updatedSail.sail_id) {
      updatedSail.sail_id = updatedSail.id;
    }

    if (actionIsDepart) {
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

  useEffect(() => {
    console.log("Client: currentSails state updated:", JSON.stringify(currentSails, null, 2));
  }, [currentSails]);

  useEffect(() => {
    console.log("Client: nextSails state updated:", JSON.stringify(nextSails, null, 2));
  }, [nextSails]);


  const refreshMainData = useCallback(async () => {
    try {
      // Don't set loading to true here to avoid UI flicker during polling
      const [current, next] = await Promise.all([
        fetchCurrentSails(),
        fetchNextSailsForToday(),
      ]);

      // זיהוי שיוטים שהועברו אליהם הזמנות
      const allSails: (Sail | {})[] = [...current.map(c => c.sail), ...next.flatMap((n: NextSailResponse) => n.upcoming_sails)];
      const newTransferredSails: Sail[] = [];
      const newTransferredSailsInfo = new Map<number, number>();

      allSails.forEach(sail => {
        if (sail && 'status' in sail && sail.status === 'transferred_late' && sail.transferred_to_sail_id) {
          newTransferredSails.push(sail);
          newTransferredSailsInfo.set(sail.transferred_to_sail_id, sail.sail_id);
        }
      });
      setTransferredSails(newTransferredSails); // עדכן את ה-state החדש
      setTransferredSailsInfo(newTransferredSailsInfo);

      setCurrentSails(current);
      setNextSails(next);
      setError(null);
      return { currentSails: current, nextSails: next };
    } catch (e) {
      setError(t('SkipperDashboard.fetchError'));
      console.error("Error refreshing main data:", e);
      throw e;
    } finally {
      setLoading(false); // Set loading to false only after the first fetch completes
    }
  }, [t]);

  const fetchAndHandleLateSails = useCallback(async () => {
    try {
      const lateRes = await fetchLatePhoneReservations();
      const newLateSailIds = new Set<number>();
      lateRes.forEach(lr => {
        if (lr.status === 'pending' || lr.status === 'delayed') {
          newLateSailIds.add(lr.sail_id);
        }
      });
      setLateSailIds(newLateSailIds);
      return lateRes;
    } catch (e) {
      console.error("Error fetching late phone reservations:", e);
      throw e;
    }
  }, []);

  const handleRevertLateSail = useCallback(async (originalLateSailId: number) => {
    try {
      await revertLateSail(originalLateSailId);
      showToast(t('SkipperDashboard.revertSailSuccess'));
      await refreshMainData();
      await fetchAndHandleLateSails();
    } catch (e: any) {
      console.error(`Error reverting sail ${originalLateSailId}:`, e);
      showToast(e.message || t('SkipperDashboard.revertSailFailed'));
    }
  }, [showToast, t, refreshMainData, fetchAndHandleLateSails]);

  usePolling(fetchAndHandleLateSails, {
    interval: LATE_SAIL_POLLING_CONFIG.interval,
    immediate: true,
    pauseOnBlur: LATE_SAIL_POLLING_CONFIG.pauseOnBlur,
    retryOnError: LATE_SAIL_POLLING_CONFIG.retryOnError,
    maxRetries: LATE_SAIL_POLLING_CONFIG.maxRetries,
  });

  usePolling(refreshMainData, {
    interval: MAIN_DASHBOARD_POLLING_CONFIG.interval,
    immediate: true,
    pauseOnBlur: MAIN_DASHBOARD_POLLING_CONFIG.pauseOnBlur,
    retryOnError: MAIN_DASHBOARD_POLLING_CONFIG.retryOnError,
    maxRetries: MAIN_DASHBOARD_POLLING_CONFIG.maxRetries,
  });
  // נריץ אותו כל 60 שניות כדי לא להעמיס על השרת
  usePolling(processLateSails, {
    interval: 60000, // כל 60 שניות
    immediate: true, // הרץ מיד בפעם הראשונה
    pauseOnBlur: true,
  });

  if (loading) return <div>{t('SkipperDashboard.loading')}</div>;
  if (error) return <div>{error}</div>;

  const nextSailMap = new Map<number, Sail>();
  nextSails.forEach(boatNextSail => {
    const currentSailForBoat = currentSails.find(cs => cs.boat_id === boatNextSail.boat_id);
    const currentSailId = currentSailForBoat && currentSailForBoat.sail && 'sail_id' in currentSailForBoat.sail
      ? (currentSailForBoat.sail as Sail).sail_id
      : undefined;

    if (boatNextSail.upcoming_sails.length > 0) {
      const potentialNextSails = boatNextSail.upcoming_sails.filter(s =>
        s.sail_id !== currentSailId && s.status !== 'completed' && s.status !== 'cancelled' && s.status !== 'transferred_late'
      );
      if (potentialNextSails.length > 0) {
        nextSailMap.set(boatNextSail.boat_id, potentialNextSails[0]);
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
      {transferredSails.length > 0 && (
        <div className="transferred-sails-container">
          <button onClick={() => setShowTransferredList(!showTransferredList)} className="transferred-sails-toggle">
            {t('SkipperDashboard.transferredSailsButton', { count: transferredSails.length })}
          </button>

          {showTransferredList && (
            <div className="transferred-sails-list">
              <h3>{t('SkipperDashboard.transferredSailsTitle')}</h3>
              <ul>
                {transferredSails.map(sail => (
                  <li key={sail.sail_id}>
                    <span>
                      {t('SkipperDashboard.transferredSailInfo', {
                        boatName: nextSails.find(b => b.upcoming_sails.some(s => s.sail_id === sail.sail_id))?.boat_name || 'Unknown',
                        time: sail.planned_start_time
                      })}
                    </span>
                    <button onClick={() => handleRevertLateSail(sail.sail_id)} className="revert-button-small">
                      {t('SkipperDashboard.revertButton')}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {currentSails.map(({ boat_id, boat_name, sail }) => {
        const hasSail = !isEmptyObject(sail);
        console.log("Rendering boat", boat_name, "with sail:", sail);

        if (!hasSail) {
          return (
            <NoSailCard
              key={boat_id}
              boatName={boat_name}
              gateNumber={boat_id}
            />
          );
        }

        const typedSail = sail as Sail;
        const nextSail = nextSailMap.get(boat_id);
        const isSailLate = lateSailIds.has(typedSail.sail_id);

        // בדוק אם השיוט הנוכחי הוא שיוט שהועברו אליו הזמנות
        const isTransferredTo = transferredSailsInfo.has(typedSail.sail_id);
        // אם כן, שלוף את ה-ID של השיוט המקורי
        const originalLateSailId = isTransferredTo ? transferredSailsInfo.get(typedSail.sail_id) : undefined;

        console.log(`Creating BoatCard for ${boat_name}`, {
          sailId: typedSail.sail_id,
          isLate: isSailLate,
          isTransferredTo: isTransferredTo,
          originalLateSailId: originalLateSailId,
        });

        return (
          <BoatCard
            onUpdate={(response, isDeparting) => updateSingleBoat(boat_id, response, isDeparting)}
            onShowToast={showToast}
            key={boat_id}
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
              customer_arrived: b.customer_arrived,
            })) : []}
            nextSail={nextSail ? {
              departureTime: nextSail.planned_start_time,
              activityType: nextSail.activity_name,
              requiresEscort: !!nextSail.requires_orca_escort,
              peopleCount: parseInt(nextSail.total_people_on_sail, 10) || 0,
            } : undefined}
            language="he"
            isLate={isSailLate}
            isTransferred={isTransferredTo} // האם זהו השיוט שההזמנות הועברו *אליו*
            originalLateSailId={originalLateSailId} // ה-ID של השיוט המקורי שבוטל
            onRevertLateSail={handleRevertLateSail}
          />
        );
      })}
    </div>
  );
}

export default SkipperDashboard;
