
export interface Booking {
  booking_id: number | string;
  customer_name: string;
  customer_phone: string;
  num_people_activity: number;
  num_people_sail: number;
  is_phone_booking: boolean;
}


export interface Sail {
  status: string;
  planned_start_time: string;
  main_activity: string;
  population_type: string;
  notes?: string;
  requires_orca_escort_2?: boolean;
  bookings: Booking[];
}


// הגדרת טיפוס עבור אובייקט סירה בודדת
export interface Boat {
  boat_id: number | string;
  boat_name: string;
  sails: Sail[]; // מערך של שיוטים מהטיפוס שהגדרנו
}

// הגדרת טיפוס עבור כל קובץ ה-JSON
export interface DashboardData {
  boats: Boat[];
}