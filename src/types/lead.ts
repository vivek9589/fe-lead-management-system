export type LeadStatus = 'new' | 'qualified' | 'proposition' | 'won' | 'rejected';

export type LeadSource = string;

export interface Lead {
  id: string;
  company: string;
  contactName: string;
  contactEmail: string;
  countryCode: string;
  contactPhone: string;
  opportunityName: string;
  value: number;
  status: LeadStatus;
  source: LeadSource;
  owner: string;
  createdAt: Date;
  updatedAt: Date;
  ownerId: number;
  remark: string;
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
  countryCode: string;
  contactPhone: string;
  opportunityName: string;
  value: number;
  status: string;
  source: string;
  owner: string;
}


export interface UpdateLeadPayload {
  company?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  opportunityName?: string;
  value?: number;
  status?: string;
  source?: string;
  owner?: string;
  remark?: string;
}

export interface SearchLeadsParams {
  query: string;
}