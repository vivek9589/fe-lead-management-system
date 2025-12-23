import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout/AdminLayout';
import { AdminDashboard } from '../pages/admin/Dashboard/AdminDashboard';
import { Pipeline } from '../pages/Lead Pages';
import { UsersManagement } from '../pages/admin/Settings/UsersManagement';
import { Profile } from '../pages/admin/Profile';

export const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="settings">
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="profile" element={<Profile/>} />
        </Route>

        {/* default */}
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>
    </Routes>
  );
};
