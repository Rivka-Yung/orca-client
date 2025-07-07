import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import metadataService from '../../services/metadata.service';


interface Activity { id: number; name: string; /* ...שדות נוספים */ }



// זהו הטיפוס של האובייקט המלא שה-API מחזיר
interface Metadata {
    activities: Activity[];
    populationTypes: any[];
    permissions: any[];
}


interface MetadataState {
    data: Metadata;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}


export const fetchMetadata = createAsyncThunk<
    Metadata, 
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
        permissions: []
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
            .addCase(fetchMetadata.fulfilled, (state, action: PayloadAction<Metadata>) => { 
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