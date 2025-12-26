import { api } from './api';
import type {
  LeadStats,
  LeadByOwner,
  LeadBySource,
  ConvertedLeadByOwner,
  ConvertedLeadBySource,
} from '../types/dashboard';

export interface DashboardData {
  leadStats: LeadStats;
  leadsByOwner: LeadByOwner[];
  leadsBySource: LeadBySource[];
  convertedLeadsByOwner: ConvertedLeadByOwner[];
  convertedLeadsBySource: ConvertedLeadBySource[];
}

export interface DashboardFilters {
  createdDate?: string;
  owner?: string;
}

export const dashboardService = {
  getDashboardMetrics: async () => {
    try {
    const response = await api.get('/lead/dashboard');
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

};