import React, { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useDispatch } from 'react-redux';
import { restoreAuth, logout,initializeAuth } from '../features/auth';
import { api } from '../services/api';
import { toast } from 'sonner';


interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userStr = localStorage.getItem('user');


    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        dispatch(restoreAuth({ user, token }));
        
        // Set token in axios headers for all future requests
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      } catch (error) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        dispatch(initializeAuth());
      }
    } else {
      dispatch(initializeAuth());
    }

    const interceptor = api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          dispatch(logout());
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          delete api.defaults.headers.common['Authorization'];
          toast.error('Session expired. Please login again.');
          // Redirect will be handled by the auth state change
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );

    // Cleanup interceptor on unmount
    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, [dispatch]);

  return <>{children}</>;
};