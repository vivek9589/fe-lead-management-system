import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { AdminProfile } from '../../types/profile';
import { profileService } from '../../services/profileService';

interface ProfileState {
    profile: AdminProfile | null;
    isLoading: boolean;
    error: string | null;
}

const initialState: ProfileState = {
    profile: null,
    isLoading: false,
    error: null,    
};



// Fetch user profile
export const fetchUserProfile_2 = createAsyncThunk(
    'profile/fetchUserProfile',
    async (userId: string, { rejectWithValue }) => {
        try {
            if (!userId) {
                throw new Error('User ID is required');
            }
            const data = await profileService.getUserDetails(userId);
            return data;
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
            return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch profile');
        }
    }
);

// Update user profile
export const updateUserProfile = createAsyncThunk(
    'profile/updateUserProfile',
    async ({ userId, data }: { userId: string; data: Partial<AdminProfile> }, { rejectWithValue }) => {
        try {
            const result = await profileService.updateUserProfile(userId, data);
            return result;
        } catch (error) {
            return rejectWithValue(error instanceof Error ? error.message : 'Failed to update profile');
        }
    }
);

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        clearProfile: (state) => {
            state.profile = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch profile
            .addCase(fetchUserProfile_2.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchUserProfile_2.fulfilled, (state, action) => {
                state.isLoading = false;
                state.profile = action.payload;
            })
            .addCase(fetchUserProfile_2.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
            // Update profile
            .addCase(updateUserProfile.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateUserProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.profile = action.payload;
            })
            .addCase(updateUserProfile.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearProfile } = profileSlice.actions;
export const profileReducer = profileSlice.reducer;

// Selector to get full name
export const selectFullName = (state: { profile: ProfileState }) => {
    const profile = state.profile.profile;
    console.log(`asdflkasjdlfjdsflasd your name is ${profile?.firstName}`);
    return `${profile?.firstName || ''} ${profile?.lastName || ''}`.trim();
};

// Selector to get the entire profile
export const selectUserProfile = (state: { profile: ProfileState }) => state.profile.profile;

// Selector to get user ID
export const selectUserId = (state: { profile: ProfileState }) => state.profile.profile?.id || '';