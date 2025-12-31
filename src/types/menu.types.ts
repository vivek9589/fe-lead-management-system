import type { ICON_MAP } from "../utils/iconMap";

export interface MenuItem {
    id: string;
    label: string;
    icon: keyof typeof ICON_MAP;
    path: string;
    submenu?: SubMenuItem[];
  }
  
  export interface SubMenuItem {
    id: string;
    label: string;
    icon: keyof typeof ICON_MAP;
    path: string;
  }