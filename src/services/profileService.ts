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

  uploadProfileImage: async (userId: string, file: File): Promise<{ imageUrl: string }> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      console.log(formData)
      console.log('file', file);

      const response = await api.post(`/sales-user/profile/pic/${userId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      // toast.success(response.data.message);
      return response.data;
    }
    catch (error: unknown) {
      if (error instanceof Error) {
        throw error + 'Failed to upload profile image';
      }
      throw new Error('Failed to upload profile image');
    }

  }

};