export interface AdminProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  avatar?: string;
  bio?: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  company: {
    name: string;
    position: string;
    joinedDate: string;
  };
  social: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
  settings: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    marketingEmails: boolean;
    twoFactorAuth: boolean;
  };
  stats: {
    totalLeads: number;
    convertedLeads: number;
    activeTasks: number;
    completedTasks: number;
  };
}
