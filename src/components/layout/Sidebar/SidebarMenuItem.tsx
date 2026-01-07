import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import type { MenuItem } from '../../../types';
import { COLORS } from '../../../constants/color';
import { ICON_MAP } from '../../../utils/iconMap';
import type { SubMenuItem } from '../../../types/menu.types';

interface SidebarMenuItemProps {
  item: MenuItem;
  isActive: boolean;
  isCollapsed: boolean;
  onMenuClick: (menuId: string, path: string) => void;
  onSubMenuClick: (path: string) => void;
}

export const SidebarMenuItem: React.FC<SidebarMenuItemProps> = ({
  item,
  isActive,
  isCollapsed,
  onMenuClick,
  onSubMenuClick,
}) => {
  const location = useLocation();
  const Icon = ICON_MAP[item.icon ?? 'default'];
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(isActive);

  // Handle main menu click
  const handleClick = () => {
    if (item.submenu) {
      setIsSubmenuOpen(!isSubmenuOpen);
    } else {
      onMenuClick(item.id, item.path);
    }
  };

  // Check if submenu item is active
  const isSubMenuActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="mb-1">
      {/* Main Menu Item */}
      <button
        onClick={handleClick}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive
            ? `${COLORS.primary.bgLight} ${COLORS.primary.text}`
            : `text-gray-700 ${COLORS.secondary.bgHover}`
          }`}
        title={isCollapsed ? item.label : ''}
      >
        <Icon size={20} />
        {!isCollapsed && (
          <>
            <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
            {item.submenu && (
              <ChevronRight
                size={16}
                className={`transition-transform ${isSubmenuOpen ? 'rotate-90' : ''}`}
              />
            )}
          </>
        )}
      </button>

      
      {item.submenu && isSubmenuOpen && (
        <>
         
          {isCollapsed ? (
            <div className="mt-1 space-y-1">
              {(item.submenu as SubMenuItem[]).map((subItem) => {
                const SubIcon = ICON_MAP[subItem.icon] || ICON_MAP.default;
                
                return (
                  <button
                    key={subItem.id}
                    onClick={() => onSubMenuClick(subItem.path)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isSubMenuActive(subItem.path)
                        ? `${COLORS.primary.bgLight} ${COLORS.primary.text}`
                        : `text-gray-700 ${COLORS.secondary.bgHover}`
                    }`}
                    title={subItem.label}
                  >
                    <SubIcon size={20} />
                  </button>
                );
              })}
            </div>
          ) : (
           
            <div className="ml-9 mt-1 space-y-1">
              {(item.submenu as SubMenuItem[]).map((subItem) => {
                const SubIcon = ICON_MAP[subItem.icon] || ICON_MAP.default;
                
                return (
                  <button
                    key={subItem.id}
                    onClick={() => onSubMenuClick(subItem.path)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex gap-4 ${
                      isSubMenuActive(subItem.path)
                        ? `${COLORS.primary.bgLight} ${COLORS.primary.text} font-medium`
                        : `${COLORS.secondary.text} ${COLORS.secondary.bgHover}`
                    }`}
                  >
                    <SubIcon size={18} />
                    {subItem.label}
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};