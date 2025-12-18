export interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon?: string;        
  submenu?: MenuItem[];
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