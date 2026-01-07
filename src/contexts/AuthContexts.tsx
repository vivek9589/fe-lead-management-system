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
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      } catch {
        localStorage.clear();
        dispatch(initializeAuth());
      }
    } else {
      dispatch(initializeAuth());
    }
  
    const interceptor = api.interceptors.response.use(
      (response) => response,
      (error) => {
        const status = error.response?.status;
        const token = localStorage.getItem('authToken');
  
        if (status === 401 && token) {
          dispatch(logout());
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          delete api.defaults.headers.common['Authorization'];
  
          toast.error('Session expired. Please login again.');
        }
  
        return Promise.reject(error);
      }
    );
  
    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, [dispatch]);
  

  return <>{children}</>;
};