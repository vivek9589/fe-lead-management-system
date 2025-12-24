import type { Lead } from "../types/lead";
import { api } from './api';

export const leadService = {
  async getAllLeads(): Promise<Lead[]> {
    try {
      const response = await api.get('/lead/getAll');
      if (response.status !== 200) {
        throw new Error(`Failed to fetch leads: ${response.statusText}`);
      }
      const responseData = response.data;
      // If responseData is an object with a data property that contains the array
      if (responseData && typeof responseData === 'object' && 'data' in responseData) {
        if (!Array.isArray(responseData.data)) {
          console.error('Expected response.data to be an array, got:', responseData.data);
          throw new Error('Invalid response format: expected response.data to be an array of leads');
        }
        return responseData.data.map((lead: any) => ({
          ...lead,
          createdAt: new Date(lead.createdAt),
          updatedAt: new Date(lead.updatedAt),
        }));
      }
      if (!Array.isArray(responseData)) {
        console.error('Expected an array of leads, got:', responseData);
        throw new Error('Invalid response format: expected an array of leads');
      }

      return responseData.map((lead: any) => ({
        ...lead,
        createdAt: new Date(lead.createdAt),
        updatedAt: new Date(lead.updatedAt),
      }));

    } catch (err: unknown) {
      const error = err as {
        response?: { data?: { message?: string } };
        request?: unknown;
        message?: string;
      };
      if (error.response) {
        throw new Error(error.response.data?.message || 'Failed to fetch leads');
      } else if (error.request) {
        throw new Error('No response from server. Please check your connection.');
      } else {
        throw new Error(error.message || 'An error occurred while fetching leads');
      }
    }
  },
};