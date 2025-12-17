import React from 'react';
import { Menu, X, HelpCircle } from 'lucide-react';
import { SidebarMenuItem } from './SidebarMenuItem';
import { MENU_ITEMS } from '../../../constants/menuItems';

interface SidebarProps {
  collapsed: boolean;
  activeMenu: string;
  onToggle: () => void;
  onMenuClick: (menuId: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  collapsed, 
  activeMenu, 
  onToggle,
  onMenuClick 
}) => {
  return (
    <aside className={`bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${
      collapsed ? 'w-20' : 'w-64'
    }`}>
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <div>
              <div className="font-bold text-gray-900">Leadmanage.in</div>
              <div className="text-xs text-gray-500">Lead Management System</div>
            </div>
          </div>
        )}
        <button 
          onClick={onToggle}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {MENU_ITEMS.map((item) => (
          <SidebarMenuItem
            key={item.id}
            item={item}
            isActive={activeMenu === item.id}
            isCollapsed={collapsed}
            onClick={() => onMenuClick(item.id)}
          />
        ))}
      </nav>

      {/* Bottom Section */}
      {!collapsed && (
        <div className="border-t border-gray-200 p-4">
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-blue-900">Knowledge Base</span>
              <HelpCircle size={16} className="text-blue-600" />
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};