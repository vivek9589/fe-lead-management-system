import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../components/layout/Sidebar';
import { Header } from '../../components/layout/Header';
import { useAppDispatch, useAppSelector } from '../../hooks';
import type { RootState } from '../../app/store';
import { fetchUserProfile_2 } from '../../features/profile/profileSlice';


export const SalesLayout: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state: RootState) => state.auth);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [ownerName, setOwnerName] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.id) {
        try {
          const response = await dispatch(fetchUserProfile_2(String(user.id))).unwrap();
          const result = response.data;
          if (result) {
            const fullName = `${result.firstName} ${result.lastName}`;
            setOwnerName(fullName);
          }
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
        }
      }
    };
    fetchProfile();
  }, [dispatch, user?.id]);


  return (
    <div className="h-screen flex bg-gray-50">
      <Sidebar 
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userName={ownerName} />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};