import React from 'react';
import { Menu, X, HelpCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SidebarMenuItem } from './SidebarMenuItem';
import { ADMIN_MENU_ITEMS, SALES_MENU_ITEMS } from '../../../constants/menuItems';
import { COLORS } from '../../../constants/color';
import Bi_BlackLogo from '../../../../public/bilogo.png'
import { useSelector } from 'react-redux';
import type { RootState } from '../../../app/store'
import { LogOut } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logout } from '../../../features/auth/authSlice';
interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggle,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  // const { user } = useAuth();
  const dispatch = useDispatch();

  const { user } = useSelector((state: RootState) => state.auth);

  const menuItems = user?.role === 'ADMIN' ? ADMIN_MENU_ITEMS : SALES_MENU_ITEMS;

  const getActiveMenu = () => {
    const currentPath = location.pathname;

    // Check main menu items
    for (const item of menuItems) {
      if (currentPath === item.path || currentPath.startsWith(item.path + '/')) {
        return item.id;
      }

      // Check submenu items
      if (item.submenu) {
        for (const subItem of item.submenu) {
          if (currentPath === subItem.path || currentPath.startsWith(subItem.path + '/')) {
            return item.id;
          }
        }
      }
    }

    return menuItems[0]?.id || 'dashboard';
  };

  const activeMenu = getActiveMenu();

  const handleMenuClick = (menuId: string, path: string) => {
    navigate(path);
  };

  const handleSubMenuClick = (path: string) => {
    navigate(path);
  };

  const handleSignOut = () => {
    dispatch(logout());          // clear auth state
    localStorage.clear();        // optional (token, user, etc.)
    navigate('/login');          // redirect to login
  };

  return (
    <aside className={`bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${collapsed ? 'w-20' : 'w-64'
      }`}>

      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <img
                src={Bi_BlackLogo}
                alt="Logo"
                className="block dark:block object-contain"
              />
            </div>
            <div>
              <div className="font-bold text-gray-900">Brain Inventory</div>

            </div>
          </div>
        )}
        <button
          onClick={onToggle}
          className={`p-2 ${COLORS.secondary.bgHover} rounded-lg transition-colors`}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {menuItems.map((item) => (
          <SidebarMenuItem
            key={item.id}
            item={item}
            isActive={activeMenu === item.id}
            isCollapsed={collapsed}
            onMenuClick={handleMenuClick}
            onSubMenuClick={handleSubMenuClick}
          />
        ))}
      </nav>

      {/* Help Section */}
      {!collapsed && (
        <div className="border-t border-gray-200 p-4">
          <div className="bg-blue-50 rounded-lg p-3 cursor-pointer hover:bg-blue-100 transition-colors mb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-blue-900">Knowledge Base</span>
              <HelpCircle size={16} className="text-blue-600" />
            </div>
            <p className="text-xs text-blue-600 mt-1">Get help & support</p>
          </div>

          {/* Sign Out */}
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium
                 text-gray-700 hover:text-red-600 hover:bg-red-50
                 transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      )}
    </aside>
  );
};