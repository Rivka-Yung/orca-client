import { httpService } from './httpService';
import { type SailDetails } from '@modules/features/SailDetails/types';

// =================================================================
// --- הגדרות טיפוסים (Types) ---
// =================================================================

/**
 * מייצג הזמנה בודדת המשויכת להפלגה.
 */
export interface Booking {
  booker_name: string;
  phone_number: string;
  num_people_sail: number;
  num_people_activity: number;
  customer_arrived: boolean;
  booking_id: number;
}

/**
 * מייצג הפלגה מלאה, כולל כל הפרטים וההזמנות שלה.
 */
export interface Sail {
  sail_id: number;
  date: string;
  planned_start_time: string;
  actual_start_time: string | null;
  end_time: string | null;
  requires_orca_escort: number;
  population_type_id: number;
  boat_activity_id: number;
  total_people_on_sail: string;
  total_people_on_activity: string;
  population_type_name: string;
  activity_name: string;
  bookings: Booking[];
  status: string; // עמודה זו נוספה למסד הנתונים
  transferred_to_sail_id?: number | null; // עמודה זו נוספה למסד הנתונים
}

/**
 * מייצג הפלגה טלפונית שמאחרת, בפורמט שמתאים לתצוגה מיוחדת.
 */
export type LatePhoneReservation = Omit<Sail, 'bookings'> & {
  boat_id: number;
  boat_name: string;
  bookings?: Booking[];
};


// =================================================================
// --- פונקציות API ---
// =================================================================

/**
 * מביא את פרטי ההפלגה המלאים לפי ID.
 * הנתיב פונה ל: sailsRouter
 * @param {number} sailId - המזהה הייחודי של ההפלגה.
 * @returns {Promise<SailDetails>}
 */
export async function fetchDetailsData(sailId: number): Promise<SailDetails> {
  const endpoint = `/api/sails/${sailId}`;
  return httpService.get<SailDetails>(endpoint);
}

/**
 * מביא את ההפלגות הפעילות כרגע, מקובצות לפי סירה.
 * הנתיב פונה ל: sailsRouter
 * @returns {Promise<Array>}
 */
export async function fetchCurrentSails(): Promise<{
  boat_id: number;
  boat_name: string;
  sail: Sail | {};
}[]> {
  return httpService.get('/api/sails/current');
}

/**
 * מביא את ההפלגות הבאות להיום.
 * הנתיב פונה ל: sailsRouter
 * @returns {Promise<any>}
 */
export async function fetchNextSailsForToday() {
  // נתיב מתוקן ועקבי
  return httpService.get('/api/sails/next');
}

/**
 * מביא את ההפלגות הבאות עבור סירה ספציפית.
 * הנתיב פונה ל: sailsRouter
 * @param {number} boatId - מזהה הסירה.
 * @returns {Promise<{ upcoming_sails: Sail[] }>}
 */
export async function fetchNextSailsForBoat(boatId: number): Promise<{ upcoming_sails: Sail[] }> {
  // נתיב מתוקן ועקבי
  return httpService.get(`/api/sails/next/${boatId}`);
}

/**
 * מביא את כל ההפלגות הטלפוניות שמאחרות.
 * הנתיב פונה ל: sailsRouter
 * @returns {Promise<LatePhoneReservation[]>}
 */
export async function fetchLatePhoneReservations(): Promise<LatePhoneReservation[]> {
  // נתיב מתוקן וקצר יותר
  return httpService.get('/api/sails/late');
}

/**
 * מפעיל את הלוגיקה בצד השרת לטיפול אוטומטי בהפלגות מאחרות.
 * הנתיב פונה ל: sailsRouter
 * @returns {Promise<{ message: string, handledSails: number[] }>}
 */
export async function processLateSails(): Promise<{ message: string, handledSails: number[] }> {
  // נתיב מתוקן בפורמט kebab-case
  return httpService.post('/api/sails/handle-late', {});
}

/**
 * מבטל העברה של הפלגה מאוחרת ומחזיר את ההזמנות להפלגה המקורית.
 * הנתיב פונה ל: sailsRouter
 * @param {number} sailId - מזהה ההפלגה המקורית שבוטלה.
 * @returns {Promise<any>}
 */
export async function revertLateSail(sailId: number) {
  // נתיב מתוקן למבנה RESTful נכון יותר
  return httpService.post(`/api/sails/${sailId}/revert-late`, {});
}