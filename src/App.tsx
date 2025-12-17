import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/admin/Dashboard';

const App: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState('master');

  const handleMenuClick = (menuId: string) => {
    setActiveMenu(activeMenu === menuId ? '' : menuId);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        collapsed={sidebarCollapsed}
        activeMenu={activeMenu}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        onMenuClick={handleMenuClick}
      />
      
      <main className="flex-1 overflow-auto">
        <Header userName="Test" />
        <Dashboard />
      </main>
    </div>
  );
};

export default App;