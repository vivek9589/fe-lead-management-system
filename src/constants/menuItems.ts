import type { MenuItem } from "../types";

export const ADMIN_MENU_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    path: '/admin/dashboard',
  },
  {
    id: 'pipeline',
    label: 'CRM Pipeline',
    icon: 'KanbanSquare',
    path: '/admin/pipeline',
  },
  {
    id: 'settings',
    label: 'General Settings',
    icon: 'Settings',
    path: '/admin/settings',
    submenu: [
      {
        id: 'users',
        label: 'Users',
        icon: 'users',
        path: '/admin/settings/users',
      },
      {
        id: 'profile',
        label: 'Profile',
        icon: 'profile',
        path: '/admin/settings/profile',
      },
    ],
  },
];

export const SALES_MENU_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    path: '/sales/dashboard',
  },
  {
    id: 'my-pipeline',
    label: 'My Pipeline',
    icon: 'KanbanSquare',
    path: '/sales/my-pipeline',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'Settings',
    path: '/sales/settings',
  },
];