// src/app/slices/orderSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store';
import { CruiseSelectionData, CustomerData, PaymentData, IFormInputStep2, IFormInputStep1, CruiseData, FinalOrderPayload, NewCruiseDetails } from '@modules/features/NewOrder/types';
import bookingService from '../../../services/newOrder.service';


interface OrderState {
  step1Data: {
    searchQuery: IFormInputStep1 | null;
    searchResults: CruiseData[] | null;
  };
  virtualCruise: {
    details: NewCruiseDetails;
    displayData: CruiseData;
  } | null;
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
  virtualCruise: null,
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
    const { cruiseSelection, customerDetails, paymentDetails, step1Data } = state.order;

    if (!cruiseSelection || !customerDetails || !paymentDetails || !step1Data?.searchQuery) {
      return rejectWithValue('Order details are incomplete for submission.');
    }

    const customerPayload = {
      name: customerDetails.name,
      phone_number: customerDetails.phone,
      wants_whatsapp: customerDetails.whatsApp || false,
      email: customerDetails.email || null,
      notes: customerDetails.notes || null,
    };

    const commonData = {
      customer: customerPayload,
      payment: {
        payment_type_id: paymentDetails.payment_type_id,
        final_price: paymentDetails.final_price,
        total: paymentDetails.total || paymentDetails.final_price
      },
      num_people_activity: Number(step1Data.searchQuery.num_people_activity),
      num_people_sail: Number(step1Data.searchQuery.num_people_sail || 0),
      is_phone_booking: customerDetails.isPhoneOrder || false,
      up_to_16_year: false,
    };

    let finalOrderPayload: FinalOrderPayload;

    if (cruiseSelection.selectionType === 'EXISTING_CRUISE') {
      finalOrderPayload = {
        ...commonData,
        cruiseId: cruiseSelection.cruiseId,
      };
    } else { // 'NEW_CRUISE'

      finalOrderPayload = {
        ...commonData,
        sailDate: cruiseSelection.details.sailDate,

        planned_start_time: cruiseSelection.details.plannedStartTime,
        population_type_id: cruiseSelection.details.populationTypeId,
        activityId: cruiseSelection.details.activityId,
        boatId: cruiseSelection.details.boatId,
        is_private_group: cruiseSelection.details.isPrivateGroup,
        requires_orca_escort: cruiseSelection.details.requiresOrcaEscort,
      };
    }

    console.log("Submitting final order with payload:", finalOrderPayload);

    try {
      const response = await bookingService.addNewOrder(finalOrderPayload);
      return response;
    } catch (error: any) {
      if (error.status === 409 && error.data?.details) {
        const details = error.data.details;
        const errorMessage = `Not enough seats. Activity needs ${details.requiredActivitySeats} (available: ${details.availableActivitySeats}), Boat needs ${details.requiredBoatSeats} (available: ${details.availableBoatSeats}).`;
        return rejectWithValue(errorMessage);
      }

      if (error.status === 400 && error.data?.errors) {
        const zodErrors = JSON.stringify(error.data.errors);
        return rejectWithValue(`Invalid input data: ${zodErrors}`);
      }
      return rejectWithValue(error.message || 'Failed to submit order');
    }
  }
);

export const orderSlice = createSlice({
  name: 'order',
  initialState,

  reducers: {

    setStep1Data: (state, action: PayloadAction<{ searchQuery: IFormInputStep1, searchResults: CruiseData[] }>) => {
      state.step1Data.searchQuery = action.payload.searchQuery;
      state.step1Data.searchResults = action.payload.searchResults;
      state.virtualCruise = null;
    },

    setVirtualCruise: (state, action: PayloadAction<{ details: NewCruiseDetails, displayData: CruiseData }>) => {
      state.virtualCruise = action.payload;
    },

    setCruiseSelection: (state, action: PayloadAction<CruiseSelectionData | null>) => {
      state.cruiseSelection = action.payload;
    },
    setCustomerAndPaymentDetails: (state, action: PayloadAction<IFormInputStep2>) => {
      state.customerDetails = action.payload.customer;
      state.paymentDetails = action.payload.payment;
    },

    invalidateSearchResults: (state) => {
      state.step1Data.searchResults = null;
      state.cruiseSelection = null;
    },
    updateParticipants: (state, action: PayloadAction<{ num_people_activity: number; num_people_sail: number }>) => {

      if (state.step1Data.searchQuery) {
        state.step1Data.searchQuery.num_people_activity = action.payload.num_people_activity;
        state.step1Data.searchQuery.num_people_sail = action.payload.num_people_sail;
      }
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
  setVirtualCruise,
  setCruiseSelection,
  setCustomerAndPaymentDetails,
  invalidateSearchResults,
  updateParticipants,
  clearOrder,
} = orderSlice.actions;


export const selectOrder = (state: RootState) => state.order;
export const selectStep1Data = (state: RootState) => state.order.step1Data;
export const selectVirtualCruise = (state: RootState) => state.order.virtualCruise;
export const selectCruiseSelection = (state: RootState) => state.order.cruiseSelection;
export const selectCustomerDetails = (state: RootState) => state.order.customerDetails;
export const selectPaymentDetails = (state: RootState) => state.order.paymentDetails;


export const selectOrderStatus = (state: RootState) => state.order.status;
export const selectOrderError = (state: RootState) => state.order.error;

export default orderSlice.reducer;