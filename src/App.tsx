import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from './layouts/AdminLayout/AdminLayout';
import { AdminDashboard } from './pages/admin/Dashboard/AdminDashboard';
import { LoginPage } from './pages/auth/Login';
import { Register } from './pages/auth/Registration';
import { ForgotPasswordPage } from './pages/auth/Forget-Password';
import { Pipeline } from './pages/Lead Pages';
import { SalesRoutes } from './routes/SalesRoutes';




function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="pipeline" element={<Pipeline/>} />
        <Route path="settings" element={<div>Settings</div>} />
      </Route>


      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<Register />} />
      <Route path="forget-password" element={<ForgotPasswordPage />} />



      
      {/* <Route path="/admin/*" element={<AdminRoutes />} /> */}
      <Route path="/sales/*" element={<SalesRoutes />} />
    </Routes>
  );
}

export default App;
