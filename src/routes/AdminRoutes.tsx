import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout/AdminLayout';
// import { AdminLayout } from '../layouts/AdminLayout';
// import { AdminDashboard } from '../pages/admin/Dashboard';
// import { PipelinePage } from '../pages/admin/Pipeline';
// import { GeneralSettings } from '../pages/admin/Settings/GeneralSettings';
// import { UserManagement } from '../pages/admin/Settings/UserManagement';

export const AdminRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        {/* <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="pipeline" element={<PipelinePage />} />
        <Route path="settings">
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="profile" element={<GeneralSettings />} />
        </Route>
        <Route index element={<Navigate to="pipeline" replace />} /> */}
      </Route>
    </Routes>
  );
};
