// src/app/slices/orderSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store'; 
import { CruiseSelectionData, CustomerData, PaymentData } from '@modules/features/NewOrder/types';


interface CustomerAndPaymentDetails {
    customer: CustomerData;
    payment: PaymentData;
}


interface OrderState {
  // יכיל את בחירת הפעילות משלב 1
  cruiseSelection: CruiseSelectionData | null;
  // יכיל את פרטי הלקוח משלב 2
  customerDetails: CustomerData | null;
  // יכיל את פרטי התשלום משלב 2
  paymentDetails: PaymentData | null;
  // שדות לניהול מצב השליחה הסופית ל-API
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}


const initialState: OrderState = {
  cruiseSelection: null,
  customerDetails: null,
  paymentDetails: null,
  status: 'idle',
  error: null,
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,

  reducers: {
    // פעולה לעדכון הבחירה משלב 1
    setCruiseSelection: (state, action: PayloadAction<CruiseSelectionData>) => {
      state.cruiseSelection = action.payload;
    },
    // פעולה לעדכון הפרטים משלב 2
    setCustomerAndPaymentDetails: (state, action: PayloadAction<CustomerAndPaymentDetails>) => {
      state.customerDetails = action.payload.customer;
      state.paymentDetails = action.payload.payment;
    },
    // פעולה לאיפוס מלא של ההזמנה
    clearOrder: () => initialState,
  },
  // extraReducers: 
});


export const {
  setCruiseSelection,
  setCustomerAndPaymentDetails,
  clearOrder,
} = orderSlice.actions;


export const selectOrder = (state: RootState) => state.order;
export const selectCruiseSelection = (state: RootState) => state.order.cruiseSelection;
export const selectCustomerDetails = (state: RootState) => state.order.customerDetails;
export const selectPaymentDetails = (state: RootState) => state.order.paymentDetails;


export default orderSlice.reducer;