export type LeadStatus = 'new' | 'qualified' | 'proposition' | 'won';

export type LeadSource = 'web' | 'phone' | 'referral' | 'partner' | 'other';

export interface Lead {
  id: string;
  company: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  opportunityName: string;
  value: number;
  status: LeadStatus;
  source: LeadSource;
  owner: string;
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'sales';
  avatar?: string;
}

export interface DashboardStats {
  totalLeads: number;
  convertedLeads: number;
  conversionRate: number;
  totalRevenue: number;
}

export interface CreateLeadPayload {
  company: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  opportunityName: string;
  value: number;
  status: string;
  source: string;
  owner: string;
}
