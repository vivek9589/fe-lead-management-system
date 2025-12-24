import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { LoginPage } from './pages/auth/Login';
import { Register } from './pages/auth/Registration';
import { ForgotPasswordPage } from './pages/auth/Forget-Password';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LeadProvider } from './contexts/LeadContext';
import { AuthProvider } from './contexts/AuthContexts';
import { AdminRoutes } from './routes/AdminRoutes';
import { SalesRoutes } from './routes/SalesRoutes';
import type { RootState } from './app/store';
import { ResetPasswordPage } from './pages/auth/Reset-Password';



const queryClient = new QueryClient();

const RootRedirect = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === 'ADMIN') {
    return <Navigate to="/admin/dashboard" replace />;
  } else if (user.role === 'SALES_USER') {
    return <Navigate to="/sales/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LeadProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              <Route path="/" element={<RootRedirect />} />
              
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forget-password" element={<ForgotPasswordPage />} />
                  <Route path="reset-password" element={<ResetPasswordPage/>}/>
              <Route 
                path="/admin/*" 
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <AdminRoutes />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/sales/*" 
                element={
                  <ProtectedRoute allowedRoles={['SALES_USER']}>
                    <SalesRoutes />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </TooltipProvider>
        </LeadProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;