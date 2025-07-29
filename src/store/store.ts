import { configureStore } from '@reduxjs/toolkit';
import metadataReducer from './slices/metadata/metadataSlice';


export const store = configureStore({
    reducer: {
        metadata: metadataReducer,
        
    },
});

// הגדרת טיפוסים לשימוש עם TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;