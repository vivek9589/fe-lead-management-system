import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from './layouts/AdminLayout/AdminLayout';
import { AdminDashboard } from './pages/admin/Dashboard/AdminDashboard';
import { LoginPage } from './pages/auth/Login';
import { Register } from './pages/auth/Registration';
import { ForgotPasswordPage } from './pages/auth/Forget-Password';
import { Pipeline } from './pages/Lead Pages';
import { SalesRoutes } from './routes/SalesRoutes';

import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LeadProvider } from './contexts/LeadContext';
import { AuthProvider } from './contexts/AuthContexts';

// import { AuthProvider } from "@/contexts/AuthContext";
// import { LeadProvider } from "@/contexts/LeadContext";
// import { DashboardLayout } from "@/components/layout/DashboardLayout";
// import Index from "./pages/Index";
// import Auth from "./pages/Auth";
// import Dashboard from "./pages/Dashboard";

// import Settings from "./pages/Settings";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LeadProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              <Route path="/" element={<Navigate to="/admin/dashboard" />} />

              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="pipeline" element={<Pipeline />} />
                <Route path="settings" element={<div>Settings</div>} />
              </Route>


              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<Register />} />
              <Route path="forget-password" element={<ForgotPasswordPage />} />




              {/* <Route path="/admin/*" element={<AdminRoutes />} /> */}
              <Route path="/sales/*" element={<SalesRoutes />} />
            </Routes>
          </TooltipProvider>
        </LeadProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
