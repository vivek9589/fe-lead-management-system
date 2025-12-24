import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Lead, LeadStatus } from '../types/lead';
import { leadService } from '../services/leadService';
import { mockLeads } from '../data/mockData';

interface LeadContextType {
  leads: Lead[];
  isLoading: boolean;
  error: string | null;
  refetchLeads: () => Promise<void>;
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  deleteLead: (id: string) => void;
  getLeadsByStatus: (status: LeadStatus) => Lead[];
}

const LeadContext = createContext<LeadContextType | undefined>(undefined);

export const LeadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const addLead = useCallback((leadData: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead_${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setLeads(prev => [...prev, newLead]);
  }, []);

  const updateLead = useCallback((id: string, updates: Partial<Lead>) => {
    setLeads(prev =>
      prev.map(lead =>
        lead.id === id
          ? { ...lead, ...updates, updatedAt: new Date() }
          : lead
      )
    );
  }, []);

  const updateLeadStatus = useCallback((id: string, status: LeadStatus) => {
    updateLead(id, { status });
  }, [updateLead]);

  const deleteLead = useCallback((id: string) => {
    setLeads(prev => prev.filter(lead => lead.id !== id));
  }, []);

  const getLeadsByStatus = useCallback((status: LeadStatus) => {
    return leads.filter(lead => lead.status === status);
  }, [leads]);

  const fetchLeads = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await leadService.getAllLeads();

      const leadsData = Array.isArray(response)
        ? response
        : Array.isArray(response)
          ? response
          : [];

      setLeads(leadsData);


    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch leads';
      console.error('Error fetching leads:', errorMessage);
      setError(errorMessage);
      setLeads(mockLeads);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);
  console.log(' setLeads1(leadsData);///////>', leads)

  return (
    <LeadContext.Provider value={{
      leads,
      isLoading,
      error,
      refetchLeads: fetchLeads,
      addLead,
      updateLead,
      updateLeadStatus,
      deleteLead,
      getLeadsByStatus,
    }}>
      {children}
    </LeadContext.Provider>
  );
};

export const useLeads = () => {
  const context = useContext(LeadContext);
  if (context === undefined) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
};
