
import axios from 'axios';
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
      
    }catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        const { status, data } = err.response;
        if (status === 401) {
          console.log("data?.message",data?.message)
          throw new Error(data?.message || 'Wrong password');
        }

        if (status === 404) {
          throw new Error(data?.message || 'Email does not exist');
        }

        if (status === 400) {
          throw new Error(data?.message || 'Authentication error');
        }

        throw new Error(data?.message || 'Login failed');
      }

      throw new Error('Network error. Please try again.');
    }
  },


  forgotPassword: async (email: string) => {
    try {
      const response = await api.put('/api/auth/forgot-password', {
        email,
      });

      return response.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        const { status, data } = err.response;
       
        if (status === 404) {
          throw new Error(data?.message || 'Email does not exist');
        }

        if (status === 400) {
          throw new Error(data?.message || 'Authentication error');
        }

        throw new Error('Failed to send reset email');
      }
      throw new Error('Network error. Please try again.');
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

  getProfilePhoto: async (userId: number | string) => {
    try {
      const response = await api.get(`/sales-user/profile/pic/${userId}`);
      return response.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        const { status, data } = err.response;
        
        if (status === 404) {
          throw new Error(data?.message || 'Profile photo not found');
        }

        if (status === 401) {
          throw new Error(data?.message || 'Unauthorized');
        }

        throw new Error(data?.message || 'Failed to fetch profile photo');
      }
      throw new Error('Network error. Please try again.');
    }
  },
};