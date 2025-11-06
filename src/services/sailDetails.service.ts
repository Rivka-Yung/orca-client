
import { httpService } from './httpService';
import { type SailDetailstype } from '@modules/features/SailDetails/types';

/**
 * פונקציה שמבצעת קריאת GET לשרת כדי לקבל את פרטי השיוט לפי מזהה (ID).
 * @param {number} sailId - המזהה הייחודי של השיוט.
 * @returns {Promise<SailDetails>} הבטחה שמחזירה את פרטי השיוט המלאים.
 */
async function fetchDetailsData(sailId: number): Promise<SailDetailstype> {
  // בניית כתובת ה-URL באופן דינאמי עם המזהה שהתקבל
  const endpoint = `/api/sailsDetails/${sailId}`;
  
  // ביצוע קריאת GET לנקודת הקצה הנכונה
  const data = await httpService.get<SailDetailstype>(endpoint);
  
  return data;
}

export const sailDetailsService = {
  // ייצוא הפונקציה תחת שם ברור
  fetchDetailsData,
};
