// src/modules/features/NewOrder/types.ts

// --- טיפוסים גולמיים מה-API ---

// export interface AvailableSail {
//   cruiseId: number;
//   time: string;
//   activityType: string;
//   populationType: string;
//   num_people_activity: number;
//   num_people_sail: number;
// }
// export interface AvailableSail {
//   cruiseId: number;
//   time: string;
//   activityType: string;
//   populationType: string;
//   num_people_activity: number;
//   num_people_sail: number;
//   available_sail_seats: number;
//   available_activity_seats: number;
// }
export interface AvailableSail {
  cruiseId: number;
  time: string;
  activityType: string;
  populationType: string;
  available_sail_seats: number;
  available_activity_seats: number;
  current_sail_occupancy: number;   // התפוסה הנוכחית בסירה
  current_activity_occupancy: number; // התפוסה הנוכחית בפעילות
}

export interface AvailableSailResponse {
  exactMatch: AvailableSail[] 
  halfHourBefore: AvailableSail[];
  halfHourAfter: AvailableSail[];
}

// --- טיפוסים לשימוש ב-UI ובטפסים ---

export interface IFormInputStep1 {
  date: string;
  time: string;
  population_type_id: string;
  activity_id: string;
  num_people_activity: number;
  num_people_sail?: number;
}


export interface CruiseData extends AvailableSail {
  status: 'exact' | 'before' | 'after' | 'new';
  participants: number;
}



// export interface CruiseSelectionData {
//   cruiseId: number;
//   activityType: string;
//   time: string;
//   date: string;
//   participantsActivity: number;
// }

export interface NewCruiseDetails {
  sailDate: string;
  plannedStartTime: string;
  populationTypeId: number;
  activityId: number;
  boatId: number;
  isPrivateGroup: boolean;
  boatActivityId?: number | null;
  requiresOrcaEscort: boolean;
}

// עדכון הטיפוס הראשי לבחירה
export type CruiseSelectionData = {
  selectionType: 'EXISTING_CRUISE';
  cruiseId: number;
  time: string; // זמן של הפלגה קיימת
  date: string;
} | {
  selectionType: 'NEW_CRUISE';
  details: NewCruiseDetails;
};

export interface CustomerData {
  name: string;
  phone: string;
  email?: string;
  isPhoneOrder: boolean;
  whatsApp: boolean;
  notes?: string;
}

// export interface PaymentData {
//   methodId: number;
//   total?: number;
//   finalAmount: number;
// }

export interface PaymentData {
  payment_type_id: number;
  final_price: number;
  total?: number;
}




export interface PaymentPayload {
  payment_type_id: number;
  final_price: number;
  total?: number;
}

export interface IFormInputStep2 {
  customer: CustomerData;
  payment: PaymentData;
}



export interface CheckAvailabilityParams {
  date: string;
  time: string;
  population_type_id: number;
  activity_id: number;
  num_people_activity: number;
  num_people_sail: number;
}

export interface ExistingCustomer {
  customer_id: string;
  name: string;
  phone_number: string;
  email: string | null;
  whatsApp: boolean | null;
  notes: string | null;
}

export interface NewCustomerData {
  name: string;
  phone_number: string;
  wants_whatsapp?: boolean;
  email?: string | null;
  notes?: string | null;
}


export interface AddCustomerResponse {
  message: string;
  customerId: number;
}



export interface CustomerPayload {
  name: string;
  phone_number: string;
  wants_whatsapp: boolean;
  email: string | null;
  notes: string | null;

}


export interface FinalOrderPayload {

  cruiseId?: number;
  sailDate?: string;
  planned_start_time?: string;
  population_type_id?: number;
  activityId?: number;
  boatId?: number;
  is_private_group?: boolean;
  requires_orca_escort?: boolean;


  customer: CustomerPayload;
  payment: PaymentPayload;

  // פרטי הזמנה (עם שמות תואמי מסד נתונים)
  num_people_activity: number;
  num_people_sail: number;
  is_phone_booking: boolean;
  up_to_16_year: boolean;
}

// הטיפוס של התגובה מהשרת
export interface AddOrderResponse {
  message: string;
  orderId: number;
}
