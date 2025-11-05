

// export interface Booking {
//   booking_id: number;
//   customer_id: number;
//   customer_name: string;
//   customer_phone_number: string; // שינוי שם השדה
//   num_people_sail: number;
//   num_people_activity: number;
//   is_phone_booking: boolean;
// }
// export interface Sail {
//   sail_id: number;
//   planned_start_time: string; // זה עכשיו תאריך מלא
//   actual_start_time: string | null;
//   population_type_id: number;
//   population_type_name: string; // שינוי שם השדה
//   sail_notes: string; // שינוי שם השדה
//    require_orca_escort: boolean; // שינוי שם השדה
//   is_private_group: boolean;
//   total_people_on_sail: number;
//   total_people_on_activity: number;
//   bookings: Booking[];
//    is_next_sail?: boolean; 
//    status:string
// }

// export interface BoatSails {
//   [time: string]: Sail | null; // מפתח הוא זמן (לדוגמה "22:30"), הערך הוא הפלגה או null
// }

// הגדרת טיפוס עבור אובייקט סירה בודדת
// export interface Boat {
//   boat_id: number | string;
//   boat_name: string;
//   sails: Sail[]; // מערך של שיוטים מהטיפוס שהגדרנו
// }

// הגדרת טיפוס עבור כל קובץ ה-JSON
// export interface DashboardData {
//   sails_data: {
//     [boatName: string]: BoatSails | "סירה לא פעילה"; // מפתח הוא שם סירה, הערך הוא אובייקט הפלגות או טקסט
//   };
// }


// בקובץ types.ts

export interface Booking {
  booking_id: number;
  customer_id: number;
  customer_name: string;
  customer_phone_number: string;
  num_people_sail: number;
  num_people_activity: number;
  is_phone_booking: boolean;
  activity_name: string; // <<< הוספנו
  booking_notes: string | null; // <<< הוספנו
}

export interface Sail {
  sail_id: number;
  planned_start_time: string;
  actual_start_time: string | null;
  population_type_id: number;
  population_type_name: string;
  sail_notes: string;
  require_orca_escort: boolean;
  is_private_group: boolean;
  total_people_on_sail: number;
  total_people_on_activity: number;
  bookings: Booking[];
  is_next_sail?: boolean;
  status: string;
}

export interface BoatSails {
  [time: string]: Sail | null;
}

// הגדרת טיפוס עבור סירה בודדת כפי שמגיעה מהשרת
export interface Boat {
  id: number;
  name: string;
  is_active: boolean;
  gate_number: string | null;
}

// הגדרת טיפוס מעודכנת עבור כל המידע שמגיע מהשרת
export interface DashboardData {
  boats: Boat[]; // <<< הוספנו מערך סירות
  sails_data: {
    // המפתח הוא ID של סירה (כמחרוזת), לא שם סירה
    [boatId: string]: BoatSails | 'inactive'; 
  };
}