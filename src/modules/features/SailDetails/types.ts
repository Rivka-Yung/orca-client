export interface Booking {
  booking_id: number;
  name: string;
  phone: string;
  num_people_activity: number;
  num_people_sail: number;
  final_price: number;
  payment_type: string;
  note: string;
}

export interface SailDetailstype {
  sail_id: number;
  date: string;
  planned_start_time: string;
  actual_start_time?: string;
  end_time?: string;
  population_type: string;
  is_private_group: boolean;
  boat_activity: string;
  requires_orca_escort_2: boolean;
  notes: string;
  boat: string;
  bookings: Booking[];
  capacity_activity: number;
  capacity_sail: number;
  
  max_capacity: number // קיבולת מקסימלית של הסירה
  currently_occupied: number //סה"כ אנשים בסירה + בשיוט
  available_places: number // מקומות פנויים + חישוב של מלווה
}

// export interface SailDetailsState {
//   currentSail: {
//     data: SailDetailstype | null;
//     status: 'idle' | 'loading' | 'succeeded' | 'failed';
//     error: string | null;
//   };
// }