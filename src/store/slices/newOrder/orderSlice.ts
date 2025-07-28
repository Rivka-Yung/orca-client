// src/app/slices/orderSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store';
import { CruiseSelectionData, CustomerData, PaymentData, IFormInputStep2, IFormInputStep1, CruiseData } from '@modules/features/NewOrder/types';



interface OrderState {
  step1Data: {
    searchQuery: IFormInputStep1 | null;
    searchResults: CruiseData[] | null;
  };
  cruiseSelection: CruiseSelectionData | null;
  customerDetails: CustomerData | null;
  paymentDetails: PaymentData | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}


const initialState: OrderState = {
  step1Data: {
    searchQuery: null,
    searchResults: null,
  },
  cruiseSelection: null,
  customerDetails: null,
  paymentDetails: null,
  status: 'idle',
  error: null,
};

 
export const submitOrder = createAsyncThunk(
  'order/submitOrder',
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as RootState;
    const { cruiseSelection, customerDetails, paymentDetails } = state.order;


    if (!cruiseSelection || !customerDetails || !paymentDetails) {
      return rejectWithValue('Order details are incomplete for submission.');
    }

    const finalOrderPayload = {
      cruise: cruiseSelection,
      customer: customerDetails,
      payment: paymentDetails,
    };

    console.log("Submitting final order with payload:", finalOrderPayload);

    // מדמה קריאת API 
    await new Promise(resolve => setTimeout(resolve, 2000));
    return { orderId: `mock_order_${Date.now()}` };
  }
);


export const orderSlice = createSlice({
  name: 'order',
  initialState,

  reducers: {

    setStep1Data: (state, action: PayloadAction<{ searchQuery: IFormInputStep1, searchResults: CruiseData[] }>) => {
      state.step1Data.searchQuery = action.payload.searchQuery;
      state.step1Data.searchResults = action.payload.searchResults;
    },


    setCruiseSelection: (state, action: PayloadAction<CruiseSelectionData>) => {
      state.cruiseSelection = action.payload;
    },
    setCustomerAndPaymentDetails: (state, action: PayloadAction<IFormInputStep2>) => {
      state.customerDetails = action.payload.customer;
      state.paymentDetails = action.payload.payment;
    },
  
    clearOrder: () => initialState,
  },


  extraReducers: (builder) => {
    builder
      .addCase(submitOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        console.log("Order submitted successfully!", action.payload);
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string || 'Failed to submit order';
      });
  },
});


export const {
  setStep1Data,
  setCruiseSelection,
  setCustomerAndPaymentDetails,
  clearOrder,
} = orderSlice.actions;


export const selectOrder = (state: RootState) => state.order;
export const selectStep1Data = (state: RootState) => state.order.step1Data;
export const selectCruiseSelection = (state: RootState) => state.order.cruiseSelection;
export const selectCustomerDetails = (state: RootState) => state.order.customerDetails;
export const selectPaymentDetails = (state: RootState) => state.order.paymentDetails;


export const selectOrderStatus = (state: RootState) => state.order.status;
export const selectOrderError = (state: RootState) => state.order.error;

export default orderSlice.reducer;