import { api } from './api';

export const authService = {
  login: async (email: string, password: string) => {
    try {
      const response = await api.post('/api/auth/login', {
        email,
        password,
      });
      if (response.data.data.token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.data.token}`;
      }
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Something went wrong');
    }
  },

  forgotPassword: async (email: string) => {
    try {
      const response = await api.put('/api/auth/forgot-password', {
        email,
      }
    );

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

      if (!response.data) {
        const error = await response.data.catch(() => ({}));
        throw new Error(error.message || `Login failed: ${response.status}`);
      }

      return response.data;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error('Cannot connect to server. Please check if the backend is running.');
      }
      throw error;
    }
  },
};
