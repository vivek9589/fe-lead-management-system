export interface MenuItem {
    id: string;
    icon: string;
    label: string;
    path: string;
    submenu?: string[];
  }
  
  export interface SetupStep {
    step: number;
    title: string;
    subtitle: string;
    mandatory: boolean;
    completed: boolean;
    description: string;
  }
  
  export interface User {
    name: string;
    avatar?: string;
    role: string;
    isOnline: boolean;
  }