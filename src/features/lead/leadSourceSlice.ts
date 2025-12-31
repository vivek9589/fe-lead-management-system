// features/lead/leadSourceSlice.ts
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import { leadService } from '../../services/leadService';

interface Source {
    id: number;
    sourceName: string;
    active: boolean;
}

interface LeadSourceState {
    sources: Source[];
    loading: boolean;
    error: string | null;
}

const initialState: LeadSourceState = {
    sources: [],
    loading: false,
    error: null,
};

export const fetchSources = createAsyncThunk(
    'leadSource/fetchSources',
    async (_, { rejectWithValue }) => {
        try {
            const result: any = await leadService.getLeadSources();
            const response = result?.data as Array<{
                id: number;
                sourceName: string;
                active: boolean;
            }>;
            return response;
        } catch (error: any) {
            return rejectWithValue('Failed to fetch lead sources');
        }
    }
);

export const addSource = createAsyncThunk(
  'leadSource/addSource',
  async (sourceName: string, { rejectWithValue }) => {
    try {
      const data = await leadService.createLeadSources(sourceName);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to add lead source');
    }
  }
);


const leadSourceSlice = createSlice({
    name: 'leadSource',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSources.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSources.fulfilled, (state, action) => {
                state.loading = false;
                state.sources = action.payload;
            })
            .addCase(fetchSources.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(addSource.fulfilled, (state, action) => {
                state.sources.push(action.payload);
            });
    },
});

export const selectLeadSources = (state: RootState) => state.leadSource.sources;
export const selectLeadSourcesLoading = (state: RootState) => state.leadSource.loading;

export const leadSourceReducer = leadSourceSlice.reducer;