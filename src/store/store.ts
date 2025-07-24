import { configureStore } from '@reduxjs/toolkit';
import metadataReducer from './slices/metadataSlice';
// import newOrderReducer from './slices/newOrderSlice';
import stepperReducer from './slices/newOrder/stepperSlice';
import orderReducer from './slices/newOrder/orderSlice';


export const store = configureStore({
    reducer: {
        metadata: metadataReducer,
        stepper: stepperReducer,
        order: orderReducer,


    },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;