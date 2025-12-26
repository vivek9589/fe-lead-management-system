import { useEffect, useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

import { Building2, User, Briefcase, Mail, Phone, DollarSign, ChevronDown, Star, Trash2, Plus, Cross } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../../utils/utils';
import type { LeadSource, LeadStatus } from '../../types/lead';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createNewLead } from '../../features/lead/leadSlice';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { fetchUserProfile_2, selectFullName } from '../../features/profile/profileSlice';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';

interface QuickAddLeadProps {
  defaultStatus?: LeadStatus;
}

const statusLabels: Record<LeadStatus, string> = {
  new: 'New',
  qualified: 'Qualified',
  proposition: 'Proposition',
  won: 'Won',
};



export const QuickAddLead = ({ defaultStatus = 'new' }: QuickAddLeadProps) => {
  const dispatch = useAppDispatch();
  const { isSubmitting } = useAppSelector((state) => state.leads);
  const { user } = useSelector((state: RootState) => state.auth);
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus>(defaultStatus);

  // Initialize form with owner name
  const [formData, setFormData] = useState({
    company: '',
    opportunityName: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    value: 0,
  });

  const resetForm = () => {
    setFormData({
      company: '',
      opportunityName: '',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      value: 0,
    });
    setSelectedStatus(defaultStatus);
  };




  const handleAdd = async () => {
    if (!formData.company || !formData.opportunityName) {
      toast.error('Please fill required fields');
      return;
    }

    try {
      await dispatch(createNewLead({
        ...formData,
        company: formData.company,
        opportunityName: formData.opportunityName,
        contactName: formData.contactName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        value: formData.value,
        status: selectedStatus,
        source: 'web' as LeadSource,
        owner: "you",
      })).unwrap();

      toast.success(`Lead added to ${statusLabels[selectedStatus]}`);
      resetForm();
      setOpen(false);
    } catch (error) {
      toast.error(error as string || 'Failed to create lead');
    }
  };

  const handleClear = () => {
    resetForm();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button className="font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm gap-2">
          <Plus className="w-4 h-4" />
          New Lead
          <ChevronDown className="w-4 h-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-0 bg-card border border-border shadow-lg z-50"
        align="start"
        sideOffset={8}
      >
        {/* Arrow pointer */}
        <div className="absolute -top-2 left-6 w-4 h-4 bg-primary rotate-45" />

        {/* Status selector tabs */}
        <div className=" transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm p-2 rounded-t-lg">
          <div className="flex gap-1">
            {(Object.keys(statusLabels) as LeadStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded transition-all",
                  selectedStatus === status
                    ? "bg-primary-foreground text-indigo-600"
                    : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
                )}
              >
                {statusLabels[status]}
              </button>
            ))}
          </div>
        </div>

        {/* Form content */}
        <div className="p-4 space-y-3">
          {/* Company */}
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
            <Input
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              // disabled={!isEditing && mode === 'view'}

              placeholder="Company name"
            />

          </div>

          {/* Contact */}
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground shrink-0" />
            <Input
              value={formData.contactName}
              onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
              placeholder="Contact"
              className="h-9 text-sm"
            />
          </div>

          {/* Opportunity Name */}
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-muted-foreground shrink-0" />
            <Input
              value={formData.opportunityName}
              onChange={(e) => setFormData({ ...formData, opportunityName: e.target.value })}
              placeholder="Opportunity's Name"
              className="h-9 text-sm"
            />
          </div>

          {/* Contact Email */}
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
            <Input
              type="email"
              value={formData.contactEmail}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              placeholder="Contact Email"
              className="h-9 text-sm"
            />
          </div>

          {/* Contact Phone */}
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
            <Input
              value={formData.contactPhone}
              onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
              placeholder="Contact Phone"
              className="h-9 text-sm"
            />
          </div>

          {/* Value */}
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-muted-foreground shrink-0" />
            <Input
              type="number"
              value={formData.value || ''}
              onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
              placeholder="0.00"
              className="h-9 text-sm"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleAdd}
                disabled={isSubmitting}
                className="font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
              >
                {isSubmitting ? 'Adding...' : 'Add'}
              </Button>
            </div>
            <Button

              size="icon"
              variant="ghost"
              onClick={handleClear}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
