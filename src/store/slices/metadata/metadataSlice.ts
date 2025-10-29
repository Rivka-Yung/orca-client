import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import metadataService from '../../../services/metadata.service';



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
        paymentTypes: [],
        roles: [],
    }

    ,

    metadata: {
        activity_prices: {},
        boat_passenger_price: 0,
        boat_capacity: {},
        activity_max_capacity: {},
        population_types: {},
        requires_escort_2: {},
        boat_to_activities: {},
    },
    computed: {
        activity_to_boats: {},
        boat_activity_capacity: {},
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
                state.data = action.payload.data;
                state.metadata = action.payload.metadata;
                state.computed = action.payload.computed;
            })
            .addCase(fetchMetadata.rejected, (state, action) => {
                state.status = 'failed';
                if (action.payload) {
                    state.error = action.payload;
                }
            });
    },
});

export const selectMetadata = (state: { metadata: MetadataState }) => state.metadata;

export const selectData = (state: { metadata: MetadataState }) => state.metadata.data;

export const selectComputed = (state: { metadata: MetadataState }) => state.metadata.computed;

export const selectMetadataStatus = (state: { metadata: MetadataState }) => state.metadata.status;


export default metadataSlice.reducer;