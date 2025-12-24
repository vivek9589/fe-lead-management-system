
import { api } from './api';

export const authService = {
  login: async (email: string, password: string) => {
    try {
      const response = await api.post('/api/auth/login', {
        email,
        password,
      });
      
      if (response.data.token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
       
        localStorage.setItem('authToken', response.data.token);
      }
      
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Login failed. Please try again.');
    }
  },

  forgotPassword: async (email: string) => {
    try {
      const response = await api.put('/api/auth/forgot-password', {
        email,
      });

      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to send reset email');
    }
  },

  resetPassword: async (token: string, newPassword: string) => {
    try {
      const response = await api.put('/api/auth/reset-password', {
        token,
        newPassword,
      });

      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to reset password');
    }
  },

  logout: () => {
    localStorage.removeItem('authToken');
    delete api.defaults.headers.common['Authorization'];
  },
};