import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

import { Building2, User, Briefcase, Mail, Phone, DollarSign, ChevronDown, Star, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../../utils/utils';
import type { LeadSource, LeadStatus } from '../../types/lead';
import { useLeads } from '../../contexts/LeadContext';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';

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
  const { addLead } = useLeads();
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus>(defaultStatus);
  
  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    opportunityName: '',
    contactEmail: '',
    contactPhone: '',
    value: 0,
    rating: 0,
  });

  const resetForm = () => {
    setFormData({
      company: '',
      contactName: '',
      opportunityName: '',
      contactEmail: '',
      contactPhone: '',
      value: 0,
      rating: 0,
    });
    setSelectedStatus(defaultStatus);
  };

  const handleAdd = () => {
    if (!formData.company || !formData.opportunityName) {
      toast.error('Please fill required fields');
      return;
    }

    addLead({
      company: formData.company,
      contactName: formData.contactName,
      opportunityName: formData.opportunityName,
      contactEmail: formData.contactEmail,
      contactPhone: formData.contactPhone,
      value: formData.value,
      status: selectedStatus,
      source: 'web' as LeadSource,
      owner: 'You',
      notes: '',
    });

    toast.success(`Lead added to ${statusLabels[selectedStatus]}`);
    resetForm();
    setOpen(false);
  };

  const handleClear = () => {
    resetForm();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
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
        <div className="bg-primary p-2 rounded-t-lg">
          <div className="flex gap-1">
            {(Object.keys(statusLabels) as LeadStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded transition-all",
                  selectedStatus === status
                    ? "bg-primary-foreground text-primary"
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

          {/* Rating */}
          {/* <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-muted-foreground shrink-0" />
            <div className="flex gap-1">
              {[1, 2, 3].map((star) => (
                <button
                  key={star}
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="p-1"
                >
                  <Star
                    className={cn(
                      "w-5 h-5 transition-colors",
                      formData.rating >= star
                        ? "fill-warning text-warning"
                        : "text-muted-foreground/30"
                    )}
                  />
                </button>
              ))}
            </div>
          </div> */}

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex gap-2">
              <Button 
                size="sm" 
                onClick={handleAdd}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Add
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => {
                  // Edit mode would open full dialog
                  setOpen(false);
                }}
              >
                Edit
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
