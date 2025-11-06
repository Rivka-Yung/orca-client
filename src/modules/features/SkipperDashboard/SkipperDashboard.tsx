// import React, { useEffect, useState, useCallback } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import BoatCard from './BoatCard';
// import NoSailCard from './NoSailCard';
// import { useTranslation } from 'react-i18next';
// import Toast from './Toast';
// import './SkipperDashboard.css';

// // import { fetchDashboardData } from '../../store/slices/skipperDashboard/dashboardSlice';
// import { fetchDashboardData }from '../../../store/slices/skipperDashboard/dashboardSlice'
// import { RootState, AppDispatch } from '../../../store/store';

// // import { Sail, revertLateSail, processLateSails, LatePhoneReservation, Booking } from '../../services/sailApi';
// import { Sail, revertLateSail, processLateSails, LatePhoneReservation, Booking } from '../../../services/sailApi';
// // import { updateStatus } from '../../services/statusApi';
// import { updateStatus } from '../../../services/statusApi';

// import {
//   initiateSocketConnection,
//   disconnectSocket,
//   subscribeToSailsUpdates,
//   unsubscribeFromSailsUpdates
// } from '../../../services/socketService';

// const SkipperDashboard: React.FC = () => {
//   const { t } = useTranslation();
//   const dispatch: AppDispatch = useDispatch();

//   const { currentSails, nextSails, lateReservations, status } = useSelector((state: RootState) => state.dashboard);

//   const [transferredSails, setTransferredSails] = useState<Sail[]>([]);
//   const [transferredSailsInfo, setTransferredSailsInfo] = useState<Map<number, number>>(new Map());
//   const [showTransferredList, setShowTransferredList] = useState(false);
//   const [lateSailIds, setLateSailIds] = useState<Set<number>>(new Set());
//   const [nextSailMap, setNextSailMap] = useState<Map<number, Sail>>(new Map());

//   const [toastInfo, setToastInfo] = useState<{ message: string; visible: boolean }>({
//     message: '',
//     visible: false,
//   });
//   const showToast = useCallback((message: string) => setToastInfo({ message, visible: true }), []);

//   const isEmptyObject = (obj: any): obj is {} => obj && typeof obj === 'object' && Object.keys(obj).length === 0;

//   const isSailObject = (sail: Sail | {} | undefined): sail is Sail => {
//       return sail !== undefined && !isEmptyObject(sail) && 'sail_id' in sail;
//   }

//   useEffect(() => {
//     initiateSocketConnection();
//     dispatch(fetchDashboardData());
//     subscribeToSailsUpdates();

//     const lateCheckInterval = setInterval(() => {
//       console.log("Triggering late sail check on server...");
//       processLateSails();
//     }, 60000);

//     return () => {
//       unsubscribeFromSailsUpdates();
//       disconnectSocket();
//       clearInterval(lateCheckInterval);
//     };
//   }, [dispatch]);

//   useEffect(() => {
//     const newLateIds = new Set<number>();
//     if (lateReservations) {
//         lateReservations.forEach((lr: LatePhoneReservation) => {
//         if (lr.status === 'pending' || lr.status === 'delayed') {
//             newLateIds.add(lr.sail_id);
//         }
//         });
//     }
//     setLateSailIds(newLateIds);

//     const allSails = [...currentSails.map(c => c.sail), ...nextSails.flatMap(n => n.upcoming_sails)];
//     const newTransferred: Sail[] = [];
//     const newTransferredInfo = new Map<number, number>();

//     allSails.forEach(sail => {
//       if (isSailObject(sail) && sail.status === 'transferred_late' && sail.transferred_to_sail_id) {
//         newTransferred.push(sail);
//         newTransferredInfo.set(sail.transferred_to_sail_id, sail.sail_id);
//       }
//     });
//     setTransferredSails(newTransferred);
//     setTransferredSailsInfo(newTransferredInfo);

//     const newNextSailMap = new Map<number, Sail>();
//     if (nextSails) {
//         nextSails.forEach(boatNextSail => {
//             const currentSailForBoat = currentSails.find(cs => cs.boat_id === boatNextSail.boat_id);
//             const currentSail = currentSailForBoat?.sail;

//             let potentialNextSails: Sail[];
//             if (isSailObject(currentSail)) {
//                 potentialNextSails = boatNextSail.upcoming_sails.filter(s =>
//                     s.sail_id !== currentSail.sail_id && s.status !== 'completed' && s.status !== 'cancelled' && s.status !== 'transferred_late'
//                 );
//             } else {
//                 potentialNextSails = boatNextSail.upcoming_sails.filter(s =>
//                     s.status !== 'completed' && s.status !== 'cancelled' && s.status !== 'transferred_late'
//                 );
//             }
//             if (potentialNextSails.length > 0) {
//                 newNextSailMap.set(boatNextSail.boat_id, potentialNextSails[0]);
//             }
//         });
//     }
//     setNextSailMap(newNextSailMap);

//   }, [currentSails, nextSails, lateReservations]);

//   const handleUpdateStatus = useCallback(async (sailId: number, isDeparting: boolean) => {
//     const newStatus = isDeparting ? 'started' : 'ended';
//     try {
//       await updateStatus(sailId, newStatus);
//       const message = newStatus === 'started'
//         ? t('SkipperDashboard.statusUpdatedDeparted')
//         : t('SkipperDashboard.statusUpdatedReturned');
//       showToast(message);
//     } catch (err: any) {
//       showToast(err?.response?.data?.error || t('SkipperDashboard.statusUpdateFailedGeneric'));
//     }
//   }, [showToast, t]);

//   const handleRevertLateSail = useCallback(async (originalLateSailId: number) => {
//     try {
//       await revertLateSail(originalLateSailId);
//       showToast(t('SkipperDashboard.revertSailSuccess'));
//     } catch (e: any) {
//       showToast(e.message || t('SkipperDashboard.revertSailFailed'));
//     }
//   }, [showToast, t]);

//   if (status === 'loading' && (!currentSails || currentSails.length === 0)) return <div>{t('SkipperDashboard.loading')}</div>;
//   if (status === 'failed') return <div>{t('SkipperDashboard.fetchError')}</div>;

//   return (
//     <div className="skipper-dashboard">
//       {toastInfo.visible && (
//         <Toast
//           message={toastInfo.message}
//           onClose={() => setToastInfo({ message: '', visible: false })}
//         />
//       )}

//       {transferredSails.length > 0 && (
//         <div className="transferred-sails-container">
//           <button onClick={() => setShowTransferredList(!showTransferredList)} className="transferred-sails-toggle">
//             {t('SkipperDashboard.transferredSailsButton', { count: transferredSails.length })}
//           </button>
//           {showTransferredList && (
//             <div className="transferred-sails-list">
//               <h3>{t('SkipperDashboard.transferredSailsTitle')}</h3>
//               <ul>
//                 {transferredSails.map(sail => {
//                   // --- תוקן: בודקים אם allBoats קיים ---
//                   const allBoats = [...currentSails, ...nextSails];
//                   const boat = allBoats.find(b => b.boat_id === (sail as any).boat_id);
//                   const boatName = boat ? boat.boat_name : 'Unknown';
//                   return (
//                     <li key={sail.sail_id}>
//                       <span>
//                         {t('SkipperDashboard.transferredSailInfo', {
//                           boatName: boatName,
//                           time: sail.planned_start_time
//                         })}
//                       </span>
//                       <button onClick={() => handleRevertLateSail(sail.sail_id)} className="revert-button-small">
//                         {t('SkipperDashboard.revertButton')}
//                       </button>
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>
//           )}
//         </div>
//       )}

//       {currentSails && currentSails.map(({ boat_id, boat_name, sail }) => {
//         if (!isSailObject(sail)) {
//           return <NoSailCard key={boat_id} boatName={boat_name} gateNumber={boat_id} />;
//         }

//         const nextSail = nextSailMap.get(boat_id);
//         const isSailLate = lateSailIds.has(sail.sail_id);
//         const isTransferredTo = transferredSailsInfo.has(sail.sail_id);
//         const originalLateSailId = isTransferredTo ? transferredSailsInfo.get(sail.sail_id) : undefined;

//         return (
//           <BoatCard
//             onUpdate={(sailId, isDeparting) => handleUpdateStatus(sailId, isDeparting)}
//             onShowToast={showToast}
//             key={boat_id}
//             boatName={boat_name}
//             gateNumber={boat_id}
//             isAtSea={sail.status === 'in_progress'}
//             sailId={sail.sail_id}
//             requiresEscort={!!sail.requires_orca_escort}
//             departureTime={sail.planned_start_time}
//             activityType={sail.activity_name}
//             peopleInActivity={parseInt(sail.total_people_on_activity, 10) || 0}
//             peopleInSail={parseInt(sail.total_people_on_sail, 10) || 0}
//             customerType={sail.population_type_name}
//             reservations={Array.isArray(sail.bookings) ? sail.bookings.map((b: Booking) => ({
//               name: b.booker_name,
//               sailers: b.num_people_sail,
//               activities: b.num_people_activity,
//               customer_arrived: b.customer_arrived,
//             })) : []}
//             nextSail={nextSail ? {
//               departureTime: nextSail.planned_start_time,
//               activityType: nextSail.activity_name,
//               requiresEscort: !!nextSail.requires_orca_escort,
//               peopleCount: parseInt(nextSail.total_people_on_sail, 10) || 0,
//             } : undefined}
//             language="he"
//             isLate={isSailLate}
//             isTransferred={isTransferredTo}
//             originalLateSailId={originalLateSailId}
//             onRevertLateSail={handleRevertLateSail}
//           />
//         );
//       })}
//     </div>
//   );
// };

// export default SkipperDashboard;

// src/modules/features/SkipperDashboard/SkipperDashboard.tsx

import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import BoatCard from './BoatCard';
import NoSailCard from './NoSailCard';
import { useTranslation } from 'react-i18next';
import Toast from './Toast';
import './SkipperDashboard.css';

import { fetchDashboardData } from '../../../store/slices/skipperDashboard/dashboardSlice';
import { RootState, AppDispatch } from '../../../store/store';

import { Sail, revertLateSail, processLateSails, LatePhoneReservation, Booking } from '../../../services/sailApi';
import { updateStatus } from '../../../services/statusApi';

import {
  initiateSocketConnection,
  disconnectSocket,
  subscribeToSailsUpdates,
  unsubscribeFromSailsUpdates
} from '../../../services/socketService';

const SkipperDashboard: React.FC = () => {
  const { t } = useTranslation();
  const dispatch: AppDispatch = useDispatch();

  const { currentSails, nextSails, lateReservations, status } = useSelector((state: RootState) => state.dashboard);

  // --- UI State ---
  const [toastInfo, setToastInfo] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });
  const showToast = useCallback((message: string) => setToastInfo({ message, visible: true }), []);
  const [showTransferredList, setShowTransferredList] = useState(false);

  // --- Helper Functions ---
  const isEmptyObject = (obj: any): obj is {} => obj && typeof obj === 'object' && Object.keys(obj).length === 0;
  const isSailObject = (sail: Sail | {} | undefined): sail is Sail => {
    return sail !== undefined && !isEmptyObject(sail) && 'sail_id' in sail;
  };


  
  // --- Socket and Data Fetching Effect ---
  useEffect(() => {
    initiateSocketConnection();
    dispatch(fetchDashboardData());
    subscribeToSailsUpdates();

    const lateCheckInterval = setInterval(() => {
      console.log("Triggering late sail check on server...");
      processLateSails();
    }, 60000);

    return () => {
      unsubscribeFromSailsUpdates();
      disconnectSocket();
      clearInterval(lateCheckInterval);
    };
  }, [dispatch]);

  // --- Derived Data Computations using useMemo ---

  const lateSailIds = useMemo(() => {
    const ids = new Set<number>();
    if (lateReservations) {
      lateReservations.forEach((lr: LatePhoneReservation) => {
        if (lr.status === 'pending' || lr.status === 'delayed') {
          ids.add(lr.sail_id);
        }
      });
    }
    return ids;
  }, [lateReservations]);

  const transferredSailsInfo = useMemo(() => {
    const allSails = [...currentSails.map(c => c.sail), ...nextSails.flatMap(n => n.upcoming_sails)];
    const transferred: { list: Sail[], infoMap: Map<number, number> } = {
      list: [],
      infoMap: new Map<number, number>(),
    };

    allSails.forEach(sail => {
      if (isSailObject(sail) && sail.status === 'transferred_late' && sail.transferred_to_sail_id) {
        transferred.list.push(sail);
        transferred.infoMap.set(sail.transferred_to_sail_id, sail.sail_id);
      }
    });
    return transferred;
  }, [currentSails, nextSails]);

  const nextSailMap = useMemo(() => {
    const map = new Map<number, Sail>();
    if (nextSails) {
      nextSails.forEach(boatNextSail => {
        const currentSailForBoat = currentSails.find(cs => cs.boat_id === boatNextSail.boat_id);
        const currentSail = currentSailForBoat?.sail;

        let potentialNextSails: Sail[];
        if (isSailObject(currentSail)) {
          potentialNextSails = boatNextSail.upcoming_sails.filter(s =>
            s.sail_id !== currentSail.sail_id && s.status !== 'completed' && s.status !== 'cancelled' && s.status !== 'transferred_late'
          );
        } else {
          potentialNextSails = boatNextSail.upcoming_sails.filter(s =>
            s.status !== 'completed' && s.status !== 'cancelled' && s.status !== 'transferred_late'
          );
        }
        if (potentialNextSails.length > 0) {
          map.set(boatNextSail.boat_id, potentialNextSails[0]);
        }
      });
    }
    return map;
  }, [currentSails, nextSails]);


  // --- Event Handlers ---

  const handleUpdateStatus = useCallback(async (sailId: number, isDeparting: boolean) => {
    const newStatus = isDeparting ? 'started' : 'ended';
    try {
      await updateStatus(sailId, newStatus);
      const message = newStatus === 'started'
        ? t('SkipperDashboard.statusUpdatedDeparted')
        : t('SkipperDashboard.statusUpdatedReturned');
      showToast(message);
    } catch (err: any) {
      showToast(err?.response?.data?.error || t('SkipperDashboard.statusUpdateFailedGeneric'));
    }
  }, [showToast, t]);

  const handleRevertLateSail = useCallback(async (originalLateSailId: number) => {
    try {
      await revertLateSail(originalLateSailId);
      showToast(t('SkipperDashboard.revertSailSuccess'));
    } catch (e: any) {
      showToast(e.message || t('SkipperDashboard.revertSailFailed'));
    }
  }, [showToast, t]);


  // --- Render Logic ---

  if (status === 'loading' && (!currentSails || currentSails.length === 0)) return <div>{t('SkipperDashboard.loading')}</div>;
  if (status === 'failed') return <div>{t('SkipperDashboard.fetchError')}</div>;

  return (
    <div className="skipper-dashboard">
      {toastInfo.visible && (
        <Toast
          message={toastInfo.message}
          onClose={() => setToastInfo({ message: '', visible: false })}
        />
      )}

      {transferredSailsInfo.list.length > 0 && (
        <div className="transferred-sails-container">
          <button onClick={() => setShowTransferredList(!showTransferredList)} className="transferred-sails-toggle">
            {t('SkipperDashboard.transferredSailsButton', { count: transferredSailsInfo.list.length })}
          </button>
          {showTransferredList && (
            <div className="transferred-sails-list">
              <h3>{t('SkipperDashboard.transferredSailsTitle')}</h3>
              <ul>
                {transferredSailsInfo.list.map(sail => {
                  const allBoats = [...currentSails, ...nextSails];
                  const boat = allBoats.find(b => b.boat_id === (sail as any).boat_id);
                  const boatName = boat ? boat.boat_name : 'Unknown';
                  return (
                    <li key={sail.sail_id}>
                      <span>
                        {t('SkipperDashboard.transferredSailInfo', {
                          boatName: boatName,
                          time: sail.planned_start_time
                        })}
                      </span>
                      <button onClick={() => handleRevertLateSail(sail.sail_id)} className="revert-button-small">
                        {t('SkipperDashboard.revertButton')}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      {currentSails && currentSails.map(({ boat_id, boat_name, sail }) => {
        if (!isSailObject(sail)) {
          return <NoSailCard key={boat_id} boatName={boat_name} gateNumber={boat_id} />;
        }

        const nextSail = nextSailMap.get(boat_id);
        const isSailLate = lateSailIds.has(sail.sail_id);
        const isTransferredTo = transferredSailsInfo.infoMap.has(sail.sail_id);
        const originalLateSailId = isTransferredTo ? transferredSailsInfo.infoMap.get(sail.sail_id) : undefined;

        return (
          <BoatCard
            onUpdate={handleUpdateStatus}
            onShowToast={showToast}
            key={boat_id}
            boatName={boat_name}
            gateNumber={boat_id}
            isAtSea={sail.status === 'in_progress'}
            sailId={sail.sail_id}
            requiresEscort={!!sail.requires_orca_escort}
            departureTime={sail.planned_start_time}
            activityType={sail.activity_name}
            peopleInActivity={parseInt(sail.total_people_on_activity, 10) || 0}
            peopleInSail={parseInt(sail.total_people_on_sail, 10) || 0}
            customerType={sail.population_type_name}
            reservations={Array.isArray(sail.bookings) ? sail.bookings.map((b: Booking) => ({
              name: b.booker_name,
              sailers: b.num_people_sail,
              activities: b.num_people_activity,
              customer_arrived: b.customer_arrived,
            })) : []}
            nextSail={nextSail ? {
              departureTime: nextSail.planned_start_time,
              activityType: nextSail.activity_name,
              requiresEscort: !!nextSail.requires_orca_escort,
              peopleCount: (parseInt(nextSail.total_people_on_sail, 10) || 0) + (parseInt(nextSail.total_people_on_activity, 10) || 0),
            } : undefined}
            language="he"
            isLate={isSailLate}
            isTransferred={isTransferredTo}
            originalLateSailId={originalLateSailId}
            onRevertLateSail={handleRevertLateSail}
          />
        );
      })}
    </div>
  );
};

export default SkipperDashboard;