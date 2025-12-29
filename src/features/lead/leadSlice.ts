import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { leadService } from '../../services/leadService';
import type { Lead, LeadStatus, CreateLeadPayload, UpdateLeadPayload } from '../../types/lead';


interface LeadState {
  leads: Lead[];
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
}

const initialState: LeadState = {
  leads: [],
  isLoading: false,
  isSubmitting: false,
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


// Fetch leads by owner (for regular users)
export const fetchLeadsByOwner = createAsyncThunk(
  'leads/fetchLeadsByOwner',
  async (ownerId: string, { rejectWithValue }) => {
    try {
      const data = await leadService.getLeadsByOwner(ownerId);
      console.log("get lead by owner ././", data)
      return data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data?.message || error?.message);

    }
  }
);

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

export const updateLead = createAsyncThunk(
  'leads/updateLead',
  async ({ id, updates }: { id: string; updates: UpdateLeadPayload }, { rejectWithValue }) => {
    try {
      const data = await leadService.updateLead(id, updates);
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update lead');
    }
  }
);

// Update lead status
export const updateLeadStatus = createAsyncThunk(
  'leads/updateLeadStatus',
  async ({ id, status }: { id: string; status: LeadStatus }, { rejectWithValue }) => {
    try {
      const data = await leadService.updateLead(id, { status });
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update lead status');
    }
  }
);

// Delete a lead
export const deleteLead = createAsyncThunk(
  'leads/deleteLead',
  async (leadId: string, { rejectWithValue }) => {
    try {
      await leadService.deleteLead(leadId);
      return leadId;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete lead');
    }
  }
);

const leadSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // get leads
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

      // Fetch leads by owner
      .addCase(fetchLeadsByOwner.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLeadsByOwner.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leads = action.payload;
      })
      .addCase(fetchLeadsByOwner.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // create lead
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

      // Update lead
      .addCase(updateLead.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(updateLead.fulfilled, (state, action) => {
        state.isSubmitting = false;
        const index = state.leads.findIndex(lead => lead.id === action.payload.id);
        if (index !== -1) {
          state.leads[index] = action.payload;
        }
      })
      .addCase(updateLead.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload as string;
      })


      // Update lead status
      .addCase(updateLeadStatus.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(updateLeadStatus.fulfilled, (state, action) => {
        state.isSubmitting = false;
        const index = state.leads.findIndex(lead => lead.id === action.payload.id);
        if (index !== -1) {
          state.leads[index] = action.payload;
        }
      })
      .addCase(updateLeadStatus.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload as string;
      })


      // Delete lead
      .addCase(deleteLead.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(deleteLead.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.leads = state.leads.filter(lead => lead.id !== action.payload);
      })
      .addCase(deleteLead.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload as string;
      });


  },
});


export const leadReducer = leadSlice.reducer;