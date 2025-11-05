// src/services/dashboardService.ts

import { httpService } from './httpService';
import { type DashboardData } from '@modules/features/dashboard/types';

/**
 * פונקציה שמבצעת קריאת GET לשרת כדי לקבל את נתוני הדשבורד הראשי (של המנהל).
 * @returns {Promise<DashboardData>} הבטחה שמחזירה את נתוני הדשבורד.
 */
async function fetchDashboardData(): Promise<DashboardData> {
  // הנתיב /api/dashboard פונה ל-dashboardRouter בשרת. זה תקין.
  const data = await httpService.get<DashboardData>('/api/dashboard');
  return data;
}

async function fetchCustomerPhone(customerId: number): Promise<string> {

  const responsePayload = await httpService.get<{ phone_number: string }>(`/api/dashboard/customers/${customerId}/phone`);

  return responsePayload.phone_number;
}

export const dashboardService = {
  fetchDashboardData,
  fetchCustomerPhone,
};