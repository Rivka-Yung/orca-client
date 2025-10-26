import { configureStore } from '@reduxjs/toolkit';
import metadataReducer from './slices/metadata/metadataSlice';
import stepperReducer from './slices/newOrder/stepperSlice';
import orderReducer from './slices/newOrder/orderSlice';
import userReducer from "./slices/userSlice";
import dashboardReducer from "./slices/skipperDashboard/dashboardSlice";


export const store = configureStore({
    reducer: {
        metadata: metadataReducer,
        stepper: stepperReducer,
        order: orderReducer,
        user: userReducer,
        dashboard: dashboardReducer,

    },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;