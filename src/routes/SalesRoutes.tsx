import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SalesLayout } from '../layouts/SalesLayout/SalesLayout';


export const SalesRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<SalesLayout />}>
        {/* <Route path="dashboard" element={<SalesDashboard />} /> */}
        {/* <Route path="my-pipeline" element={<MyPipelinePage />} />
        <Route path="settings" element={<ProfileSettings />} />
        <Route index element={<Navigate to="my-pipeline" replace />} /> */}
      </Route>
    </Routes>
  );
};