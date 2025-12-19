import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SalesLayout } from '../layouts/SalesLayout/SalesLayout';
import { SalesDashboard } from '../pages/admin/Dashboard';

export const SalesRoutes = () => {
  return (
    <Routes>
      <Route element={<SalesLayout />}>
        <Route path="dashboard" element={<SalesDashboard />} />
        <Route path="my-pipeline" element={<div>My Pipeline</div>} />
        <Route path="settings" element={<div>Settings</div>} />

        <Route index element={<Navigate to="my-pipeline" replace />} />
      </Route>
    </Routes>
  );
};
