import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchLeads, fetchLeadsByOwner, updateLeadStatus } from '../../features/lead/leadSlice';
import { PipelineColumn } from '../../components/pipeline/PipelineColumn';
import { LeadDialog } from '../../components/pipeline/LeadDialog';
import { Input } from '../../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '../../components/ui/select';
import { Search, Users, Loader2 } from 'lucide-react';
import type { Lead, LeadStatus } from '../../types/lead';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store'
import { QuickAddLead } from '../../components/pipeline/QuickAddLead';
import { toast } from 'sonner';
import { fetchUserProfile_2 } from '../../features/profile/profileSlice';
import { dashboardService, type LeadOwner } from '../../services/dashboardService';
import { leadService } from '../../services/leadService';
import { useTouchDrag } from '../../hooks/use-touch-drag';
import { Button } from '../../components/ui/button';



export const Pipeline = () => {
  const dispatch = useAppDispatch();
  const { leads, error } = useAppSelector((state) => state.leads);
  const { user } = useSelector((state: RootState) => state.auth);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'view' | 'create' | 'edit'>('view');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [draggedLead, setDraggedLead] = useState<Lead | null>(null);
  const [ownerName, setOwnerName] = useState('');
  const [_selectedStatus, setSelectedStatus] = useState<LeadStatus>('new');
  const [owners, setOwners] = useState<LeadOwner[]>([]);
  const [searchResults, setSearchResults] = useState<Lead[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [loadingLeades, setLoadingLeades] = useState(false)

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const data = await dashboardService.getLeadOwners();
        setOwners(data);
      } catch (error) {
        console.error('Failed to fetch owners:', error);
      }
    };
    fetchOwners();
  }, []);


  useEffect(() => {
    setLoadingLeades(true)
    const fetchLeadsByRole = async () => {
      if (!user) return;
      if (user.role === 'ADMIN') {
        await dispatch(fetchLeads());
      } else if (user.id) {
        await dispatch(fetchLeadsByOwner(String(user.id)));
      }
      setLoadingLeades(false)
    };

    fetchLeadsByRole();
  }, [dispatch, user]);

  // Debounced search function
  const performSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }

    setIsSearching(true);
    try {
      const results = await leadService.searchLeads(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults(null);
    } finally {
      setIsSearching(false);
    }
  }, []);

  // Handle search input with debounce
  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (!value.trim()) {
      setSearchResults(null);
      return;
    }

    searchTimeoutRef.current = setTimeout(() => {
      performSearch(value);
    }, 500);
  }, [performSearch]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const statuses: LeadStatus[] = ['new', 'qualified', 'proposition', 'won', 'rejected'];

  // Use search results if available, otherwise filter from Redux store
  const baseLeads = searchResults !== null ? searchResults : leads;

  const filteredLeads = baseLeads.filter(lead => {
    const matchesTeam = selectedTeam === 'all' || lead.owner.toLowerCase().includes(selectedTeam.toLowerCase());
    return matchesTeam;
  });


  const normalizeStatus = (value?: string) =>
    value?.trim().toLowerCase();

  // const getFilteredLeadsByStatus = (status: LeadStatus) => {
  //   const normalizedStatus = normalizeStatus(status);

  //   return filteredLeads.filter((lead) => {
  //     return normalizeStatus(lead.status) === normalizedStatus;
  //   });
  // };

  const leadsByStatus = useMemo(() => {
    const map: Record<LeadStatus, Lead[]> = {
      new: [],
      qualified: [],
      proposition: [],
      won: [],
      rejected: [],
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
  }, [leads]);

  const selectedLead = useMemo(() => {
    if (!selectedLeadId) return null;
    return leads.find((lead) => lead.id === selectedLeadId) || null;
  }, [selectedLeadId, leads]);

  const handleLeadClick = (lead: Lead) => {
    setSelectedLeadId(lead.id);
    setDialogMode('view');
    setDialogOpen(true);
    if (lead.status) {
      setSelectedStatus(lead.status);
    }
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

  const handleDrop = async (status: LeadStatus) => {
    if (draggedLead && draggedLead.status !== status) {
      try {
        await dispatch(updateLeadStatus({ id: draggedLead.id, status })).unwrap();
        toast.success(`Lead moved to ${status}`);
      } catch (error) {
        toast.error(error as string || 'Failed to update lead status');
      }
    }
    setDraggedLead(null);
  };

  // const totalValue = filteredLeads.reduce((sum, lead) => sum + lead.value, 0);

  // const formatCurrency = (value: number) => {
  //   return new Intl.NumberFormat('en-US', {
  //     style: 'currency',
  //     currency: 'USD',
  //     minimumFractionDigits: 0,
  //     maximumFractionDigits: 0,
  //   }).format(value);
  // };

  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.id) {
        try {
          const response = await dispatch(fetchUserProfile_2(String(user.id))).unwrap();
          const result = response.data;
          if (result) {
            const name = `${result.firstName}'s`;
            setOwnerName(name);
          }
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
        }
      }
    };
    fetchProfile();
  }, [dispatch, user?.id]);

  // Touch drag handler for mobile/tablet
  const handleTouchDrop = useCallback(async (lead: Lead, status: LeadStatus) => {
    if (lead.status !== status) {
      try {
        await dispatch(updateLeadStatus({ id: lead.id, status })).unwrap();
        toast.success(`Lead moved to ${status}`);
      } catch (error) {
        toast.error(error as string || 'Failed to update lead status');
      }
    }
  }, [dispatch, status]);

  const { handleTouchStart, handleTouchMove, handleTouchEnd } = useTouchDrag(handleTouchDrop);

  //Loading
  if (loadingLeades) {
    return (
      <div className="p-8 h-screen flex items-center justify-center">
        <div className="text-center">
           <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-muted-foreground">Loading leads...</p>
        </div>
      </div>
    );
  }


  if (error && leads.length > 0) {
    return (
      <div className="p-8 h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading leads</p>
          <p className="text-muted-foreground text-sm">{error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }


  return (
    <div className="h-screen flex flex-col overflow-hidden ">
      {/* Header */}
      <div className="bg-white rounded-lg border p-4 mb-3 shrink-0">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center p-2">

          <h1 className="text-3xl font-bold text-foreground mb-2">
            {user?.role === 'ADMIN' ? 'Brain Inventory Leads' : `${ownerName} Pipelines`}
          </h1>
          {/* <p className="text-muted-foreground">
            {filteredLeads.length} opportunities • {formatCurrency(totalValue)} total pipeline
          </p> */}
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">

            <QuickAddLead />

            {user?.role === 'ADMIN' && (
              <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                <SelectTrigger className="w-full sm:w-[280px] flex items-center gap-2">
                  <Users className="w-4 h-4 ml-0" />
                  <span className="truncate">
                    {selectedTeam === 'all' ? 'All Team Members' : selectedTeam}
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Team Members</SelectItem>
                  {owners.map((owner) => (
                    <SelectItem key={owner.ownerId} value={owner.ownerName}>
                      {owner.ownerName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>


          <div className="relative w-full sm:w-80">
            {isSearching ? (
              <span className="absolute left-3 top-1/2 -translate-y-1/2">
                <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
              </span>
            ) : (
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            )}
            <Input
              placeholder="Search by name, email, company, opportunity name."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10 w-full bg-card"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-3 sm:gap-4 lg:gap-6 pl-0 pr-2 sm:pr-4 pb-4 min-w-max">
          {statuses.map((status) => (
            <PipelineColumn
              key={status}
              status={status}
              leads={leadsByStatus[status]}
              onLeadClick={handleLeadClick}
              onAddLead={status === 'new' ? handleAddLead : undefined}
              onDragStart={handleDragStart}
              onDrop={handleDrop}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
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

