import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/auth/Login';
import { Register } from './pages/auth/Registration';
import { ForgotPasswordPage } from './pages/auth/Forget-Password';

import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LeadProvider } from './contexts/LeadContext';
import { AuthProvider } from './contexts/AuthContexts';
import { AdminRoutes } from './routes/AdminRoutes';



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

              


              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<Register />} />
              <Route path="forget-password" element={<ForgotPasswordPage />} />




              <Route path="/admin/*" element={<AdminRoutes />} />
              {/* <Route path="/sales/*" element={<SalesRoutes />} /> */}
            </Routes>
          </TooltipProvider>
        </LeadProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
