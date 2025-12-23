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
};