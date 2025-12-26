import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { leadService } from '../../services/leadService';
import type { Lead, LeadStatus, CreateLeadPayload } from '../../types/lead';


interface LeadState {
  leads: Lead[];
  isLoading: boolean;
  error: string | null;
}

const initialState: LeadState = {
  leads: [],
  isLoading: false,
  error: null,
};

export const fetchLeads = createAsyncThunk('leads/fetchLeads', async (_, { rejectWithValue }) => {
  try {
    const data = await leadService.getAllLeads();
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.response?.data?.message || error?.message || 'Failed to fetch leads');
  }
})

export const createNewLead = createAsyncThunk(
  'leads/createLead',
  async (payload: CreateLeadPayload, { rejectWithValue }) => {
    try {
      const newLead = await leadService.createLead(payload);
      return newLead;
    } catch (error: any) {
      return rejectWithValue({
        message: error.message,
        response: error.response?.data
      });
    }
  }
);

const leadSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    addLead: (state, action: PayloadAction<Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const newLead: Lead = {
        ...action.payload,
        id: `lead_${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      state.leads.push(newLead);
    },
    updateLead: (state, action: PayloadAction<{ id: string; updates: Partial<Lead> }>) => {
      const index = state.leads.findIndex(lead => lead.id === action.payload.id);
      if (index !== -1) {
        state.leads[index] = {
          ...state.leads[index],
          ...action.payload.updates,
          updatedAt: new Date(),
        };
      }
    },
    updateLeadStatus: (state, action: PayloadAction<{ id: string; status: LeadStatus }>) => {
      const index = state.leads.findIndex(lead => lead.id === action.payload.id);
      if (index !== -1) {
        state.leads[index].status = action.payload.status;
        state.leads[index].updatedAt = new Date();
      }
    },
    deleteLead: (state, action: PayloadAction<string>) => {
      state.leads = state.leads.filter(lead => lead.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leads = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch leads';
      })
      .addCase(createNewLead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createNewLead.fulfilled, (state, action) => {
        state.isLoading = false; // missing
        state.leads.push(action.payload);
      })

      .addCase(createNewLead.rejected, (state, action) => {
        state.error = action.payload as string;
      })

  },
});

export const { addLead, updateLead, updateLeadStatus, deleteLead } = leadSlice.actions;
export const leadReducer = leadSlice.reducer;