import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminRoutes } from './routes/AdminRoutes';
import { SalesRoutes } from './routes/SalesRoutes';

function App() {
  return (
    <Routes>
      
      {/* <Route path="/admin/*" element={<AdminRoutes />} /> */}
      <Route path="/sales/*" element={<SalesRoutes />} />
    </Routes>
  );
}

export default App;
