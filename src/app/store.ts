import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth';
import { leadReducer } from '../features/lead/leadSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    leads: leadReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'leads/fetchLeads/fulfilled'],
        ignoredPaths: ['leads.leads'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
