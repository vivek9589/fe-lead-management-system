import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ICON_MAP } from '../../../utils/iconMap';
import type { MenuItem } from '../../../types';
import { COLORS } from '../../../constants/color';

interface SidebarMenuItemProps {
  item: MenuItem;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}

export const SidebarMenuItem: React.FC<SidebarMenuItemProps> = ({ 
  item, 
  isActive, 
  isCollapsed,
  onClick 
}) => {
  const Icon = ICON_MAP[item.icon];

  return (
    <div className="mb-1">
      <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
          isActive 
            ? `${COLORS.primary.bgLight} ${COLORS.primary.text}` 
            : `text-gray-700 ${COLORS.secondary.bgHover}`
        }`}
      >
        <Icon size={20} />
        {!isCollapsed && (
          <>
            <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
            {item.submenu && (
              <ChevronRight 
                size={16} 
                className={`transition-transform ${isActive ? 'rotate-90' : ''}`} 
              />
            )}
          </>
        )}
      </button>
      
      {!isCollapsed && item.submenu && isActive && (
        <div className="ml-9 mt-1 space-y-1">
          {item.submenu.map((subItem, idx) => (
            <button
              key={idx}
              className={`w-full text-left px-3 py-2 text-sm ${COLORS.secondary.text} hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors`}
            >
              {subItem}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
