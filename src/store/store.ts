import { configureStore } from "@reduxjs/toolkit";
import metadataReducer from "./slices/metadataSlice";
import userReducer from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    metadata: metadataReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;