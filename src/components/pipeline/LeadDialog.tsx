import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Building2, Mail, Phone, DollarSign, User, CheckCircle2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Lead, LeadSource, LeadStatus } from '../../types/lead';
import { useAppDispatch } from '../../app/hooks';
import { addLead, updateLead, updateLeadStatus, deleteLead } from '../../features/lead/leadSlice';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { cn } from '../../utils/utils';



interface LeadDialogProps {
  lead?: Lead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: 'view' | 'create' | 'edit';
}

const statusOptions: { value: LeadStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'proposition', label: 'Proposition' },
  { value: 'won', label: 'Won' },
];

const sourceOptions: { value: LeadSource; label: string }[] = [
  { value: 'web', label: 'Web' },
  { value: 'phone', label: 'Phone Inquiry' },
  { value: 'referral', label: 'Referral' },
  { value: 'partner', label: 'Partner' },
  { value: 'other', label: 'Other' },
];

export const LeadDialog = ({ lead, open, onOpenChange, mode }: LeadDialogProps) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(mode !== 'view');
  const [formData, setFormData] = useState({
    company: lead?.company || '',
    contactName: lead?.contactName || '',
    contactEmail: lead?.contactEmail || '',
    contactPhone: lead?.contactPhone || '',
    opportunityName: lead?.opportunityName || '',
    value: lead?.value || 0,
    status: lead?.status || 'new' as LeadStatus,
    source: lead?.source || 'web' as LeadSource,
    owner: lead?.owner || '',
    notes: lead?.notes || '',
  });

  const handleSave = () => {
    if (mode === 'create') {
      dispatch(addLead(formData));
      toast.success('Lead created successfully!');
    } else if (lead) {
      dispatch(updateLead({ id: lead.id, updates: formData }));
      toast.success('Lead updated successfully!');
    }
    onOpenChange(false);
  };

  const handleStatusChange = (newStatus: LeadStatus) => {
    if (lead) {
      dispatch(updateLeadStatus({ id: lead.id, status: newStatus }));
      setFormData(prev => ({ ...prev, status: newStatus }));
      toast.success(`Lead moved to ${newStatus}`);
    }
  };

  const handleDelete = () => {
    if (lead) {
      dispatch(deleteLead(lead.id));
      toast.success('Lead deleted');
      onOpenChange(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {mode === 'create' ? 'Create New Lead' : lead?.opportunityName}
          </DialogTitle>
        </DialogHeader>

        {/* Status Pills (View/Edit Mode) */}
        {mode !== 'create' && lead && (
          <div className="flex gap-2 mb-4">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleStatusChange(option.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  formData.status === option.value
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Company</Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                disabled={!isEditing && mode === 'view'}
                className="pl-10"
                placeholder="Company name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Contact Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={formData.contactName}
                onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                disabled={!isEditing && mode === 'view'}
                className="pl-10"
                placeholder="Contact name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                disabled={!isEditing && mode === 'view'}
                className="pl-10"
                placeholder="email@company.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Phone</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                disabled={!isEditing && mode === 'view'}
                className="pl-10"
                placeholder="+1 555-0100"
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Opportunity Name</Label>
            <Input
              value={formData.opportunityName}
              onChange={(e) => setFormData({ ...formData, opportunityName: e.target.value })}
              disabled={!isEditing && mode === 'view'}
              placeholder="Opportunity description"
            />
          </div>

          <div className="space-y-2">
            <Label>Value</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                disabled={!isEditing && mode === 'view'}
                className="pl-10"
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Source</Label>
            <Select
              value={formData.source}
              onValueChange={(value: LeadSource) => setFormData({ ...formData, source: value })}
              disabled={!isEditing && mode === 'view'}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sourceOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {mode === 'create' && (
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: LeadStatus) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label>Owner</Label>
            <Input
              value={formData.owner}
              onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
              disabled={!isEditing && mode === 'view'}
              placeholder="Sales rep name"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Notes</Label>
            <Textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              disabled={!isEditing && mode === 'view'}
              placeholder="Add notes about this lead..."
              rows={3}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          {mode !== 'create' && lead && (
            <Button variant="destructive" size="sm" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          )}

          <div className="flex gap-2 ml-auto">
            {mode === 'view' && !isEditing && (
              <Button className='bg-black text-white hover:bg-gray-700' variant="outline" onClick={() => setIsEditing(true)}>
                Edit Lead
              </Button>
            )}
            {(isEditing || mode === 'create') && (
              <>
                <Button className='bg-black text-white hover:bg-gray-700' variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button className='bg-black text-white hover:bg-gray-700' variant="gradient" onClick={handleSave}>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  {mode === 'create' ? 'Create Lead' : 'Save Changes'}
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
