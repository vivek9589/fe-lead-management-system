import { Routes, Route } from 'react-router-dom';
import { LoginPage } from '../pages/auth/Login';
import RegistrationPage from '../pages/auth/Registration/Registration';


const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegistrationPage />} />
    </Routes>
  );
};

export default AuthRoutes;
