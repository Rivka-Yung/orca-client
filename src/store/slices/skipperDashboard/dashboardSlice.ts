import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchCurrentSails, fetchNextSailsForBoat, Sail, LatePhoneReservation, fetchLatePhoneReservations } from "../../../services/sailApi";

// הגדרת הטיפוסים עבור ה-state 
type NextSailResponse = {
  boat_id: number;
  boat_name: string;
  status: string;
  upcoming_sails: Sail[];
};

interface DashboardState {
  currentSails: { boat_id: number; boat_name: string; sail: Sail | {} }[];
  nextSails: NextSailResponse[];
  lateReservations: LatePhoneReservation[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: DashboardState = {
  currentSails: [],
  nextSails: [],
  lateReservations: [],
  status: 'idle',
};

// יצירת ה-Thunk האסינכרוני
export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      // בצע את כל קריאות ה-API במקביל
      const current = await fetchCurrentSails();
      const late = await fetchLatePhoneReservations();

      // שלוף את השיוטים העתידיים עבור כל סירה
      const nextSailsPromises = current.map(c => fetchNextSailsForBoat(c.boat_id));
      const nextSailsResults = await Promise.all(nextSailsPromises);
      
      const next: NextSailResponse[] = current.map((c, index) => ({
        boat_id: c.boat_id,
        boat_name: c.boat_name,
        status: 'unknown',
        upcoming_sails: nextSailsResults[index].upcoming_sails,
      }));

      // החזר את כל הנתונים שאספת
      return { current, next, late };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// יצירת ה-Slice
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {}, // אין צורך ב-reducers סינכרוניים כרגע
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentSails = action.payload.current;
        state.nextSails = action.payload.next;
        state.lateReservations = action.payload.late;
      })
      .addCase(fetchDashboardData.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export default dashboardSlice.reducer;