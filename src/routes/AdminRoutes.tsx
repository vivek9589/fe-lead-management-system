import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout/AdminLayout';
import { AdminDashboard } from '../pages/admin/Dashboard/AdminDashboard';
import { Pipeline } from '../pages/Lead Pages';
import { UsersManagement } from '../pages/admin/Settings/UsersManagement';

export const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="settings">
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="profile" element={<h1>Profile</h1>} />
        </Route>

        {/* default */}
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>
    </Routes>
  );
};
