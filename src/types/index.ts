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
  id: string;
  name: string;
  email?: string;
  role?: 'Admin' | 'Sales User';
  status?: 'active' | 'inactive';
  avatar?: string;
  avatarColor?: string;
  createdAt?: string;
  lastLogin?: string;
  isActive?: boolean | null;
  firstName?: string;
  lastName?: string;
  salesTarget?: {
    monthlyTarget?: number;
    quarterlyTarget?: number;
    targetMonth?: number;
    targetYear?: number;
    yearlyTarget?: number;
  };
}

export interface InviteUserRequest {
  email: string;
  role?: string;
}

export interface InviteUserResponse {
  success: boolean;
  message: string;
  user?: User;
}

export interface EditUserFormData {
  name: string;
  email: string;
  role: 'Admin' | 'Sales User';
  isActive: boolean;
  salesTarget?: {
    monthlyTarget?: number;
    quarterlyTarget?: number;
    targetMonth?: number;
    targetYear?: number;
    yearlyTarget?: number;
  };
};
