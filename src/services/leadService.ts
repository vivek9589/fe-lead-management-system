import type { Lead } from "../types/lead";

export const leadService = {
    async getAllLeads(): Promise<Lead[]> {
    try {
      const response = await fetch('http://10.243.191.48:8080/lead/getAll');
      if (!response.status) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || `Login failed: ${response.status}`);
      }
      const responseData = await response.json(); 
      return responseData?.data?.map((lead:any)=>({
        ...lead,
        createdAt: new Date(lead.createdAt),
        updatedAt: new Date(lead.updatedAt),
      }));

    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error('Cannot connect to server. Please check if the backend is running.');
      }
      throw error;
    }
  },
};
