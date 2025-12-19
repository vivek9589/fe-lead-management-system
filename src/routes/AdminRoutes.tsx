import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout/AdminLayout';
import { AdminDashboard } from '../pages/admin/Dashboard/AdminDashboard';
import { Pipeline } from '../pages/Lead Pages';

export const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="settings" element={<div>Settings</div>} />

        {/* default */}
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>
    </Routes>
  );
};
