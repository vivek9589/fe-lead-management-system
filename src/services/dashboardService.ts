import { api } from './api';
import type {
  LeadStats,
  LeadByOwner,
  LeadBySource,
  ConvertedLeadByOwner,
  ConvertedLeadBySource,
  MonthlyAttainment,
  QuarterlyTrend,
} from '../types/dashboard';

export interface DashboardData {
  leadStats: LeadStats;
  leadsByOwner: LeadByOwner[];
  leadsBySource: LeadBySource[];
  convertedLeadsByOwner: ConvertedLeadByOwner[];
  convertedLeadsBySource: ConvertedLeadBySource[];
  monthlyAttainment: MonthlyAttainment;
  quarterlyTrend: QuarterlyTrend[];
}

export interface DashboardFilters {
  range?: string;
  ownerId?: number;
}
export interface SalesFilters {
  userId?: number;
}

export interface LeadOwner {
  ownerId: number;
  ownerName: string;
}

export const dashboardService = {
  getDashboardMetrics: async (filters?: DashboardFilters) => {
    try {
      const params = new URLSearchParams();
      
      if (filters?.range) {
        params.append('range', filters.range);
      }
      
      if (filters?.ownerId !== undefined) {
        params.append('ownerId', String(filters.ownerId));
      }
      
      const queryString = params.toString();
      const url = queryString 
        ? `/analytics/admin/dashboard?${queryString}`
        : '/analytics/admin/dashboard';
      
      const response = await api.get(url);
      if (response.data.success) {
        return response.data.data;
      }
      
      throw new Error(response.data.message || 'Failed to fetch dashboard metrics');
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch dashboard metrics');
    }
  },
  getSalesUser: async (userId: string) => {
    try {
      const url = `/analytics/sales-user/dashboard/${userId}`;
      
      const response = await api.get(url);
      if (response.data.success) {
        return response.data.data;
      }
      
      throw new Error(response.data.message || 'Failed to fetch sales user dashboard');
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch sales user dashboard');
    }
  },

  getLeadOwners: async (): Promise<LeadOwner[]> => {
    try {
      const response = await api.get('/sales-user/active');
      if (response.data.success) {
        return response.data.data;
      }
      
      throw new Error(response.data.message || 'Failed to fetch lead owners');
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch lead owners');
    }
  },
};