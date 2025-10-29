//שיינדי!!
import { httpService } from './httpService';

export interface Booking {
  booker_name: string;
  phone_number: string;
  num_people_sail: number;
  num_people_activity: number;
  customer_arrived: boolean;
  booking_id: number; // הוספנו
}

export type LatePhoneReservation = {
  sail_id: number;
  date: string; // הוספנו
  planned_start_time: string;
  actual_start_time: string | null;
  end_time: string | null;
  status: string; // עכשיו השדה קיים
  transferred_to_sail_id?: number | null; // עכשיו השדה קיים ויכול להיות null
  boat_id: number;
  boat_name: string; // הוספנו
  population_type_name: string;
  bookings?: Booking[]; // נשלף בנפרד
};

export interface Sail {
  sail_id: number;
  date: string; // הוספנו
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
  status: string; // עכשיו השדה קיים
  transferred_to_sail_id?: number | null; // עכשיו השדה קיים ויכול להיות null
}

export async function fetchCurrentSails(): Promise<{
  boat_id: number;
  boat_name: string;
  sail: Sail | {}; // יכול להיות אובייקט ריק אם אין שיוט
}[]> {
  return httpService.get('/api/sails/current');
}
export async function fetchNextSailsForBoat(boatId: number): Promise<{ upcoming_sails: Sail[] }> {
  return httpService.get(`/api/sails/nextSail/${boatId}`);
}

export async function fetchLatePhoneReservations(): Promise<LatePhoneReservation[]> {
  return httpService.get('/api/sails/latePhoneReservations');
}

export async function revertLateSail(sailId: number) {
  const response = await httpService.post(`/api/sails/revertLateSail/${sailId}`, {}); // שליחת אובייקט ריק כ-body
  return response;
}
export async function processLateSails(): Promise<{ message: string, handledSails: number[] }> {
  return httpService.post('/api/sails/handleLateSails', {});
}
