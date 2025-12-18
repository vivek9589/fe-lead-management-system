import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../components/layout/Sidebar';
import { Header } from '../../components/layout/Header';

export const AdminLayout = () => {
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
        <Outlet />
      </main>
    </div>
  );
};

