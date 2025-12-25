import type { AdminProfile } from '../types/profile';
import { api } from './api';

export const profileService = {
  getUserDetails: async (userId: string) => {
    try {
      const response = await api.get(`/sales-user/detailsBy/${userId}`);
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch user details');
    }
  },

  updateUserProfile: async (userId: string, data: Partial<AdminProfile>) => {
    try {
      const response = await api.patch(`/sales-user/updateBy/${userId}`, data);
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to update profile');
    }
  },
};