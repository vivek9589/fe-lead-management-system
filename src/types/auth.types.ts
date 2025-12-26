export interface User {
  id: string;
  name: string;
  email?: string;
  role?: 'Administrator' | 'Sales User';
  status?: 'active' | 'inactive';
  avatar?: string;
  avatarColor?: string;
  createdAt?: string;
  lastLogin?: string;
  isActive?: boolean | null;
  firstName?: string;
  lastName?: string;
}
  export interface ApiUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    role: 'ADMIN' | 'SALES_USER';
    isActive: boolean;
}
  
  export interface LoginCredentials {
    email: string;
    password: string;
  }
  
  export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
  }
  
  export interface LoginResponse {
    user: User;
    token: string;
  }