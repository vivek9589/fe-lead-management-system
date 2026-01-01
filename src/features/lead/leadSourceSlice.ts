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
    suggestions: Source[];
    loading: boolean;
    suggestionsLoading: boolean;
    error: string | null;
}

const initialState: LeadSourceState = {
    sources: [],
    suggestions: [],
    loading: false,
    suggestionsLoading: false,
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

export const suggestSources = createAsyncThunk(
    'leadSource/suggestSources',
    async (query: string, { rejectWithValue }) => {
        try {
            const suggestions = await leadService.suggestLeadSources(query);
            return suggestions;
        } catch (error: any) {
            return rejectWithValue('Failed to fetch source suggestions');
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
    reducers: {
        clearSuggestions: (state) => {
            state.suggestions = [];
        },
    },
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
            .addCase(suggestSources.pending, (state) => {
                state.suggestionsLoading = true;
            })
            .addCase(suggestSources.fulfilled, (state, action) => {
                state.suggestionsLoading = false;
                state.suggestions = action.payload;
            })
            .addCase(suggestSources.rejected, (state) => {
                state.suggestionsLoading = false;
                state.suggestions = [];
            })
            .addCase(addSource.fulfilled, (state, action) => {
                state.sources.push(action.payload);
            });
    },
});

export const { clearSuggestions } = leadSourceSlice.actions;

export const selectLeadSources = (state: RootState) => state.leadSource.sources;
export const selectLeadSourcesLoading = (state: RootState) => state.leadSource.loading;
export const selectSourceSuggestions = (state: RootState) => state.leadSource.suggestions;
export const selectSuggestionsLoading = (state: RootState) => state.leadSource.suggestionsLoading;

export const leadSourceReducer = leadSourceSlice.reducer;