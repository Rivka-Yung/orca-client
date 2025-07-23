import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import metadataService from '../../services/metadata.service';



// זהו הטיפוס של המידע המעובד (מפות)
interface MetadataMaps {
    activity_prices: { [key: string]: number };
    boat_capacity: { [key: string]: number };
    activity_max_capacity: { [key: string]: number };
    population_types: { [key: string]: { name: string; description: string } };
    requires_escort_2: { [key: string]: boolean };
    boat_to_activities: { [key: string]: string[] };
}

// זהו הטיפוס של המידע המחושב
interface ComputedData {
    activity_to_boats: { [key: string]: string[] };
    boat_activity_capacity: { [key: string]: number };
}

// זהו הטיפוס של האובייקט המלא (Payload) שה-API מחזיר
interface MetadataPayload {
    // מערכים גולמיים
    activities: any[];
    populationTypes: any[];
    permissions: any[];
    boats: any[];
    // אובייקטים מעובדים
    metadata: MetadataMaps;
    computed: ComputedData;
}

// זהו הטיפוס של ה-State כולו בסלייס הזה
interface MetadataState {
    data: MetadataPayload;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}


export const fetchMetadata = createAsyncThunk<
    MetadataPayload, 
    void,
    { rejectValue: string }
>(
    'metadata/fetch',
    async (_, thunkAPI) => {
        try {
           
            return await metadataService.getMetadata();
        } catch (error: any) {
            const message = error.message || error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);



const initialState: MetadataState = {
    data: {
        
        activities: [],
        populationTypes: [],
        permissions: [],
        boats: [],

        metadata: {
            activity_prices: {},
            boat_capacity: {},
            activity_max_capacity: {},
            population_types: {},
            requires_escort_2: {},
            boat_to_activities: {},
        },
        computed: {
            activity_to_boats: {},
            boat_activity_capacity: {},
        }
    },
    status: 'idle',
    error: null,
};


const metadataSlice = createSlice({
    name: 'metadata',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchMetadata.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchMetadata.fulfilled, (state, action: PayloadAction<MetadataPayload>) => {
                state.status = 'succeeded';
                state.data = action.payload;
            })
            .addCase(fetchMetadata.rejected, (state, action) => {
                state.status = 'failed';
                if (action.payload) {
                    state.error = action.payload;
                }
            });
    },
});

export default metadataSlice.reducer;