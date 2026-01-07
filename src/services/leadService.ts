import type { LeadBySource } from "../types/dashboard";
import type { CreateLeadPayload, Lead, SearchLeadsParams, UpdateLeadPayload } from "../types/lead";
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

  async createLead(payload: CreateLeadPayload): Promise<Lead> {
    try {
      const response = await api.post('/lead/create', payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      }
      );

      if (response.status !== 200 && response.status !== 201) {
        throw new Error(`Failed to create lead: ${response.statusText}`);
      }

      return response.data.data;
    } catch (error: any) {
      console.error(
        'Error creating lead:',
        error.response?.data || error.message
      );

      throw new Error(
        error.response?.data?.message ||
        error.message ||
        'Failed to create lead'
      );
    }
  },

  async updateLead(leadId: string, payload: UpdateLeadPayload): Promise<Lead> {
    try {
      const response = await api.put(`/lead/update/${leadId}`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      }
      );

      if (response.status !== 200) {
        throw new Error(`Failed to update lead: ${response.statusText}`);
      }

      const lead = response.data.data ?? response.data;

      return {
        ...lead,
        createdAt: new Date(lead.createdAt),
        updatedAt: new Date(lead.updatedAt),
      };
    } catch (err: any) {
      console.error(
        'Error updating lead:',
        err.response?.data || err.message
      );

      throw new Error(
        err.response?.data?.message ||
        err.message ||
        'Failed to update lead'
      );
    }
  },


  async deleteLead(leadId: string): Promise<void> {
    try {
      const response = await api.delete(`/lead/delete/${leadId}`);

      if (response.status !== 200 && response.status !== 204) {
        throw new Error(`Failed to delete lead: ${response.statusText}`);
      }
    } catch (err: any) {
      console.error(
        'Error deleting lead:',
        err.response?.data || err.message
      );

      throw new Error(
        err.response?.data?.message ||
        err.message ||
        'Failed to delete lead'
      );
    }
  },

  async getLeadsByOwner(ownerId: string): Promise<Lead[]> {
    try {
      const response = await api.get(`/lead/getleadByOwner/${ownerId}`);

      if (response.status !== 200) {
        throw new Error('Failed to fetch leads by owner');
      }

      const responseData = response.data;

      // SAME handling as getAllLeads
      const leadsArray = responseData?.data ?? responseData;

      if (!Array.isArray(leadsArray)) {
        console.error('Expected leads array, got:', responseData);
        throw new Error('Invalid response format');
      }

      return leadsArray.map((lead: any) => ({
        ...lead,
        createdAt: new Date(lead.createdAt),
        updatedAt: new Date(lead.updatedAt),
      }));
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch leads by owner'
      );
    }
  },

  async getLeadSources(): Promise<any[]> {
    try {
      const response = await api.get('/lead/source/getAll');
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
        return responseData;
      }
      if (!Array.isArray(responseData)) {
        console.error('Expected an array of leads, got:', responseData);
        throw new Error('Invalid response format: expected an array of leads');
      }

      return responseData;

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

async createLeadSources(sourceName: string): Promise<any> {
  try {
    const response = await api.post(
      `/lead/source/add?sourceName=${encodeURIComponent(sourceName)}`,
      null
    );

    // ✅ ACCEPT 200 & 201
    if (response.status !== 200 && response.status !== 201) {
      throw new Error(`Request failed: ${response.statusText}`);
    }

    // ✅ ADD API RETURNS SINGLE OBJECT
    return response.data;

  } catch (err: unknown) {
    const error = err as {
      response?: { data?: { message?: string } };
      request?: unknown;
      message?: string;
    };

    if (error.response) {
      throw new Error(error.response.data?.message || 'Failed to add source');
    } else if (error.request) {
      throw new Error('No response from server');
    } else {
      throw new Error(error.message || 'An error occurred');
    }
  }
},


async suggestLeadSources(query: string): Promise<any[]> {
    try {
      const response = await api.get(`/lead/source/suggest?q=${encodeURIComponent(query)}`);
      
      if (response.status !== 200) {
        throw new Error(`Failed to fetch source suggestions: ${response.statusText}`);
      }

      const responseData = response.data;
      
      // Handle different response formats
      if (responseData && typeof responseData === 'object' && 'data' in responseData) {
        return Array.isArray(responseData.data) ? responseData.data : [];
      }
      
      return Array.isArray(responseData) ? responseData : [];
    } catch (err: unknown) {
      const error = err as {
        response?: { data?: { message?: string } };
        request?: unknown;
        message?: string;
      };
      return [];
    }
  },

  async searchLeads(query: string): Promise<Lead[]> {
    const response = await api.get(`/lead/search?query=${encodeURIComponent(query)}`);
    if (response.status !== 200) {
      throw new Error('Failed to search leads');
    }
    const data = response.data;
    if (data.success) {
      return data.data.map((lead: any) => ({
        ...lead,
        createdAt: new Date(lead.createdAt),
        updatedAt: new Date(lead.updatedAt),
      }));
    }
    return [];
  },

}