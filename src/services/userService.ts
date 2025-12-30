import axios from 'axios';
import { api } from './api';



export const userService = {
  inviteUser: async (payload: { email: string; firstName: string; lastName: string }) => {
    try {
      const response = await api.post(`/sales-user/invite`, payload);
      
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        throw error; 
      }
      throw new Error('Failed to send invitation');
    }
  },

  getAllUsers: async () => {
    try {
      const response = await api.get('/sales-user/getAll');
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch users');
    }
  },

  deleteUser: async (userId: string) => {
    try {
      const response = await api.delete(`/sales-user/deleteBy/${userId}`);
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to delete user');
    }
  },

  updateUserRole: async (userId: string, role: string) => {
    try {
      const response = await api.put(`/sales-user/${userId}/role`, { role });
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to update user role');
    }
  },
  getActiveUserCount: async () => {
    try {
      const response = await api.get('/sales-user/active/count');
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch active user count');
    }
  },
};
