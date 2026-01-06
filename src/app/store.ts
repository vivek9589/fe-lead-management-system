import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth';
import { leadReducer } from '../features/lead/leadSlice';
import { profileReducer } from '../features/profile/profileSlice';
import { leadSourceReducer } from '../features/lead/leadSourceSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    leads: leadReducer,
    profile: profileReducer,
    leadSource: leadSourceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'leads/fetchLeads/fulfilled', 'profile/updateProfile/fulfilled', 'profile/getProfile/fulfilled', 'leads/fetchLeadsByOwner/fulfilled', 'leads/updateLeadStatus/fulfilled','leads/updateLead/fulfilled'],
        ignoredPaths: ['leads.leads'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
