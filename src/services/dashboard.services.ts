import { httpService } from './httpService';
// נייבא את הטיפוסים שהגדרנו כדי להבטיח שהמידע שחוזר מהשרת תקין
import { type DashboardData } from '@modules/features/dashboard/types';

/**
 * פונקציה שמבצעת קריאת GET לשרת כדי לקבל את נתוני הדשבורד.
 * @returns {Promise<DashboardData>} הבטחה שמחזירה את נתוני הדשבורד.
 */
async function fetchDashboardData(): Promise<DashboardData> {
  try {
    const data = await httpService.get<DashboardData>('/api/sails/dashboard');
    return data;
  } catch (error) {
    throw error;
  }
}

// נייצא אובייקט עם כל פונקציות השירות של הדשבורד
export const dashboardService = {
  fetchDashboardData,
};