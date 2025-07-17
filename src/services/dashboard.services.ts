import { httpService } from './httpService';
// נייבא את הטיפוסים שהגדרנו כדי להבטיח שהמידע שחוזר מהשרת תקין
import { type DashboardData } from '@modules/features/dashboard/types';

/**
 * פונקציה שמבצעת קריאת GET לשרת כדי לקבל את נתוני הדשבורד.
 * @returns {Promise<DashboardData>} הבטחה שמחזירה את נתוני הדשבורד.
 */
async function fetchDashboardData(): Promise<DashboardData> {
  // =================== שינוי כאן ===================
  // החלף את '/api/dashboard' בנתיב ה-API האמיתי שלך
  const data = await httpService.get<DashboardData>('/api/sails/dashboard');
  // ===============================================

  return data;
}

// נייצא אובייקט עם כל פונקציות השירות של הדשבורד
export const dashboardService = {
  fetchDashboardData,
};