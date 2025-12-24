import { useState, useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchLeads, updateLeadStatus as updateLeadStatusAction } from '../../features/lead/leadSlice';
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
import { Search, Users } from 'lucide-react';
import type { Lead, LeadStatus } from '../../types/lead';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store'
import { QuickAddLead } from '../../components/pipeline/QuickAddLead';

export const Pipeline = () => {
  const dispatch = useAppDispatch();
  const { leads, isLoading, error } = useAppSelector((state) => state.leads);
  const { user } = useSelector((state: RootState) => state.auth);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'view' | 'create' | 'edit'>('view');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [draggedLead, setDraggedLead] = useState<Lead | null>(null);

  useEffect(() => {
    dispatch(fetchLeads());
  }, [dispatch]);

  const statuses: LeadStatus[] = ['new', 'qualified', 'proposition', 'won'];

  const filteredLeads = leads.filter(lead => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      (lead.opportunityName?.toLowerCase() || '').includes(searchLower) ||
      (lead.company?.toLowerCase() || '').includes(searchLower) ||
      (lead.contactName?.toLowerCase() || '').includes(searchLower);

    const matchesTeam = selectedTeam === 'all' || (lead.owner?.toLowerCase() || '').includes(selectedTeam.toLowerCase());

    return matchesSearch && matchesTeam;
  });


  const normalizeStatus = (value?: string) =>
    value?.trim().toLowerCase();

  const getFilteredLeadsByStatus = (status: LeadStatus) => {
    const normalizedStatus = normalizeStatus(status);

    return filteredLeads.filter((lead) => {
      return normalizeStatus(lead.status) === normalizedStatus;
    });
  };

  const leadsByStatus = useMemo(() => {
    const map: Record<LeadStatus, Lead[]> = {
      new: [],
      qualified: [],
      proposition: [],
      won: [],
    };

    filteredLeads.forEach((lead) => {
      const status = normalizeStatus(lead.status) as LeadStatus;
      if (map[status]) {
        map[status].push(lead);
      }
    });

    return map;
  }, [filteredLeads]);

  useEffect(() => {
    console.table(leads.map(l => ({ id: l.id, status: l.status })));
  }, [leads]);

  const selectedLead = useMemo(() => {
    if (!selectedLeadId) return null;
    return leads.find((lead) => lead.id === selectedLeadId) || null;
  }, [selectedLeadId, leads]);

  const handleLeadClick = (lead: Lead) => {
    setSelectedLeadId(lead.id);
    setDialogMode('view');
    setDialogOpen(true);
  };


  const handleAddLead = () => {
    setSelectedLeadId(null);
    setDialogMode('create');
    setDialogOpen(true);
  };


  const handleDragStart = (e: React.DragEvent, lead: Lead) => {
    setDraggedLead(lead);
    e.dataTransfer.setData('text/plain', lead.id);
  };

  const handleDrop = (status: LeadStatus) => {
    if (draggedLead && draggedLead.status !== status) {
      dispatch(updateLeadStatusAction({ id: draggedLead.id, status }));
    }
    setDraggedLead(null);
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

  if (isLoading) {
    return (
      <div className="p-8 h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading leads...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading leads</p>
          <p className="text-muted-foreground text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-2 h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className='flex justify-between items-center p-2'>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {user?.role === 'ADMIN' ? ' SALES_USER' : 'LEAD'}
          </h1>
          <p className="text-muted-foreground">
            {filteredLeads.length} opportunities • {formatCurrency(totalValue)} total pipeline
          </p>
        </div>

        <div className="flex justify-between items-center gap-3">
          <div className='flex justify-between gap-2'>
            <QuickAddLead />

            <Select value={selectedTeam} onValueChange={setSelectedTeam}>
              <SelectTrigger className="w-44">
                <Users className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Team" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Team Members</SelectItem>
                <SelectItem value="gabrielle">Gabrielle</SelectItem>
                <SelectItem value="ori">Ori</SelectItem>
                <SelectItem value="dafna">Dafna</SelectItem>
                <SelectItem value="tarunUpadhyay">Tarun Upadhyay</SelectItem>
                <SelectItem value="alishaKhan">Alisha Khan</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </div>
      </div>

      {/* Pipeline Columns */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {statuses.map((status) => (
            <PipelineColumn
              key={status}
              status={status}
              leads={leadsByStatus[status]}
              onLeadClick={handleLeadClick}
              onAddLead={status === 'new' ? handleAddLead : undefined}
              onDragStart={handleDragStart}
              onDrop={handleDrop}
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

