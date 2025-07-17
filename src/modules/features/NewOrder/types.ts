// src/modules/features/NewOrder/types.ts

// --- טיפוסים לשלב 1: בחירת פעילות ---

// הטיפוס של הטופס בשלב 1
// export interface IFormInputStep1 {
//   date: string;
//   time: string;
//   populationType: string;
//   activityType: string;
//   participantsActivity: number;
//   participantsBoat?: number;
// }
export interface IFormInputStep1 {
  date: string;
  time: string;
  population_type_id: string;
  activity_id: string;
  num_people_activity: number;
  num_people_sail?: number;
}

// הטיפוס של נתוני שיוט בודד שחוזר מהחיפוש
export interface CruiseData {
  cruiseId: number;
  activityType: string;
  time: string;
  participants: number;
  populationType: string;
  status: 'exact' | 'before' | 'after';
}


// --- טיפוסים לשלב 2: פרטי לקוח ותשלום ---

// הטיפוס של הטופס בשלב 2 (מכיל אובייקטים מקוננים)
export interface IFormInputStep2 {
  customer: CustomerData;
  payment: PaymentData;
}


// --- טיפוסים לשלב 3: סיכום ההזמנה (לצורך props) ---

// הטיפוס של נתוני השיוט שנבחרו
export interface CruiseSelectionData {
  cruiseId: number | null;
  activityType: string;
  time: string;
  date: string;
  participantsActivity: number;
}

// הטיפוס של נתוני הלקוח
export interface CustomerData {
  name: string;
  phone: string;
  isPhoneOrder: boolean;
  notes?: string;
}

// הטיפוס של נתוני התשלום
export interface PaymentData {
  method: string;
  total?: number;
  finalAmount: number;
}

export interface CheckAvailabilityParams {
  date: string;
  time: string;
  population_type_id: number;
  activity_id: number;
  num_people_activity: number;
  num_people_sail: number;
}

// export interface AvailableSail {
//     cruiseId: number; 
//     time: string;
//     activityType: string;
//     populationType: string;
// }

export interface AvailableSail {
  cruiseId: number;
  time: string;
  activityType: string;
  populationType: string;
  num_people_activity: number;
  num_people_sail: number;
}

// טיפוס התשובה המקוננת
export interface AvailableSailResponse {
  exactMatch: AvailableSail | null;
  halfHourBefore: AvailableSail[];
  halfHourAfter: AvailableSail[];
}
