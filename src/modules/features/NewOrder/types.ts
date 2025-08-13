// src/modules/features/NewOrder/types.ts

// --- טיפוסים גולמיים מה-API ---

export interface AvailableSail {
  cruiseId: number;
  time: string;
  activityType: string;
  populationType: string;
  num_people_activity: number;
  num_people_sail: number;
}

export interface AvailableSailResponse {
  exactMatch: AvailableSail | null;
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
  status: 'exact' | 'before' | 'after';
  participants: number;
}



export interface CruiseSelectionData {
  cruiseId: number;
  activityType: string;
  time: string;
  date: string;
  participantsActivity: number;
}

export interface CustomerData {
  name: string;
  phone: string;
  email?: string;
  isPhoneOrder: boolean;
  whatsApp: boolean;
  notes?: string;
}

export interface PaymentData {
  method: string;
  total?: number;
  finalAmount: number;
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