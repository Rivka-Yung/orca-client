// src/services/sailApi.ts

import { httpService } from './httpService';

export interface Booking {
  booker_name: string;
  phone_number: string;
  num_people_sail: number;
  num_people_activity: number;
  customer_arrived: number;
}

export interface Sail {
  sail_id: number;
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
  status: string;
}

// מביא רק את ההפלגות הפעילות עכשיו
export async function fetchCurrentSails(): Promise<{
  boat_id: number;
  boat_name: string;
  sail: Sail;
}[]> {
  return httpService.get('/api/sails/current');
}
export async function fetchNextSailsForBoat(boatId: number): Promise<{ upcoming_sails: Sail[] }> {
    return httpService.get(`/api/sails/nextSail/${boatId}`);
}

