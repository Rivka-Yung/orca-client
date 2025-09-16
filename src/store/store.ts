import { configureStore } from "@reduxjs/toolkit";
import metadataReducer from "./slices/metadata/metadataSlice";
import userReducer from "./slices/userSlice";
import orderReducer from "./slices/newOrder/orderSlice";
import stepperReducer from "./slices/newOrder/stepperSlice";
import dashboardReducer from "./slices/skipperDashboard/dashboardSlice";


export const store = configureStore({
  reducer: {
    metadata: metadataReducer,
    user: userReducer,
    order: orderReducer,
    stepper: stepperReducer,
    dashboard: dashboardReducer,

  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;