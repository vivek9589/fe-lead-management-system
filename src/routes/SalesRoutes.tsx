import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SalesLayout } from '../layouts/SalesLayout/SalesLayout';
import { SalesDashboard } from '../pages/admin/Dashboard';
import { Pipeline } from '../pages/Lead Pages';
import { Profile } from '../pages/admin/Profile';

export const SalesRoutes = () => {
  return (
    <Routes>
      <Route element={<SalesLayout />}>
        <Route path="dashboard" element={<SalesDashboard />} />
        <Route path="my-pipeline" element={<Pipeline />} />
        <Route path="settings">
          <Route index element={<Navigate to="profile" replace />} />

          <Route path="profile" element={<Profile />} />
        </Route>

        <Route index element={<Navigate to="my-pipeline" replace />} />
      </Route>
    </Routes>
  );
};
