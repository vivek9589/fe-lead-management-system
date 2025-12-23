import { useState } from 'react';
import { PipelineColumn } from '../../components/pipeline/PipelineColumn';
import { LeadDialog } from '../../components/pipeline/LeadDialog';
import { Input } from '../../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Plus, Search, Users } from 'lucide-react';
import type { Lead, LeadStatus } from '../../types/lead';
// import { useAuth } from '../../contexts/AuthContexts';
import { useLeads } from '../../contexts/LeadContext';
import { Button } from '../../components/ui/button';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store'

export const Pipeline = () => {
  const { leads, getLeadsByStatus } = useLeads();
  // const { user } = useAuth();
  
  const { user } = useSelector((state: RootState) => state.auth);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'view' | 'create' | 'edit'>('view');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');

  const statuses: LeadStatus[] = ['new', 'qualified', 'proposition', 'won'];

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.opportunityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.contactName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTeam = selectedTeam === 'all' || lead.owner.toLowerCase().includes(selectedTeam.toLowerCase());
    
    return matchesSearch && matchesTeam;
  });

  const getFilteredLeadsByStatus = (status: LeadStatus) => {
    return filteredLeads.filter(lead => lead.status === status);
  };

  const handleLeadClick = (lead: Lead) => {
    setSelectedLead(lead);
    setDialogMode('view');
    setDialogOpen(true);
  };

  const handleAddLead = () => {
    setSelectedLead(null);
    setDialogMode('create');
    setDialogOpen(true);
  };

  const totalValue = filteredLeads.reduce((sum, lead) => sum + lead.value, 0);
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="p-8 h-screen flex flex-col">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {user?.role === 'admin' ? 'CRM Pipeline' : 'My Pipeline'}
          </h1>
          <p className="text-muted-foreground">
            {filteredLeads.length} opportunities • {formatCurrency(totalValue)} total pipeline
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          
          <Select value={selectedTeam} onValueChange={setSelectedTeam}>
            <SelectTrigger className="w-44 bg-black text-white">
              <Users className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Team" />
            </SelectTrigger>
            <SelectContent className="bg-black text-white">
              <SelectItem className="hover:bg-gray-700 text-white" value="all">All Team Members</SelectItem>
              <SelectItem className="hover:bg-gray-700 text-white" value="gabrielle">Gabrielle</SelectItem>
              <SelectItem className="hover:bg-gray-700 text-white" value="ori">Ori</SelectItem>
              <SelectItem className="hover:bg-gray-700 text-white" value="dafna">Dafna</SelectItem>
            </SelectContent>
          </Select>
          
          <Button className='bg-black text-white' variant="gradient" onClick={handleAddLead}>
            <Plus className="w-4 h-4 mr-2" />
            New Lead
          </Button>
        </div>
      </div>

      {/* Pipeline Columns */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {statuses.map((status) => (
            <PipelineColumn
              key={status}
              status={status}
              leads={getFilteredLeadsByStatus(status)}
              onLeadClick={handleLeadClick}
              onAddLead={status === 'new' ? handleAddLead : undefined}
            />
          ))}
        </div>
      </div>

      {/* Lead Dialog */}
      <LeadDialog
        lead={selectedLead}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
      />
    </div>
  );
};

