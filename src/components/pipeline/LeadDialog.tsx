import { useState, useEffect } from 'react';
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
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createNewLead, updateLead, updateLeadStatus, deleteLead } from '../../features/lead/leadSlice';
import { Label } from '../ui/label';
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
  const { isSubmitting } = useAppSelector((state) => state.leads)
  const [isEditing, setIsEditing] = useState(mode !== 'view');
  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    opportunityName: '',
    value: 0,
    status: 'new' as LeadStatus,
    source: 'web' as LeadSource,
    owner: '',
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleteing, setIsDeleteing] = useState(false);

  useEffect(() => {
    if (lead) {
      setFormData({
        company: lead.company || '',
        contactName: lead.contactName || '',
        contactEmail: lead.contactEmail || '',
        contactPhone: lead.contactPhone || '',
        opportunityName: lead.opportunityName || '',
        value: lead.value || 0,
        status: lead.status || 'new',
        source: lead.source || 'web',
        owner: lead.owner || '',
      });
    } else {
      setFormData({
        company: '',
        contactName: '',
        contactEmail: '',
        contactPhone: '',
        opportunityName: '',
        value: 0,
        status: 'new',
        source: 'web',
        owner: '',
      });
    }
    setIsEditing(mode !== 'view');
  }, [lead, mode, open]);

  const handleSave = async () => {
    try {
      if (mode === 'create') {
        await dispatch(createNewLead(formData)).unwrap();
        toast.success('Lead created successfully!');
      } else if (lead) {
        await dispatch(updateLead({ id: lead.id, updates: formData })).unwrap();
        toast.success('Lead updated successfully!');
      }
      onOpenChange(false);
    } catch (error) {
      toast.error(error as string || 'Failed to save lead');
    }
  };

  const handleStatusChange = async (newStatus: LeadStatus, e: React.MouseEvent) => {
    e.stopPropagation();
    if (lead) {
      try {
        await dispatch(updateLeadStatus({ id: lead.id, status: newStatus })).unwrap();
        setFormData(prev => ({ ...prev, status: newStatus }));
        toast.success(`Lead moved to ${newStatus}`);
      } catch (error) {
        toast.error(error as string || 'Failed to update status');
      }
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!lead) return;

    setIsDeleteing(true);
    try {
      await dispatch(deleteLead(lead.id)).unwrap();
      toast.success('Lead deleted successfully');
      setShowDeleteConfirm(false);
      onOpenChange(false);
    } catch (error) {
      toast.error(error as string || 'Failed to delete lead');
    } finally {
      setIsDeleteing(false);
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
                onClick={(e) => handleStatusChange(option.value, e)}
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
                maxLength={10}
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
                placeholder="enter lead amount"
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
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          {mode !== 'create' && lead && (
            <>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowDeleteConfirm(true)}
                disabled={isDeleteing}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                {isDeleteing ? 'Deleting...' : 'Delete'}
              </Button>

              <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Delete Lead</DialogTitle>
                  </DialogHeader>
                  <p>Are you sure you want to delete this lead? This action cannot be undone.</p>
                  <div className="flex justify-end gap-2 mt-4">
                    <Button
                      variant="outline"
                      onClick={() => setShowDeleteConfirm(false)}
                      disabled={isDeleteing}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={handleDelete}
                      disabled={isDeleteing}
                    >
                      {isDeleteing ? 'Deleting...' : 'Delete'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </>
          )}

          <div className="flex gap-2 ml-auto">
            {mode === 'view' && !isEditing && (
              <Button className='font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm' variant="outline" onClick={() => setIsEditing(true)}>
                Edit Lead
              </Button>
            )}
            {(isEditing || mode === 'create') && (
              <>
                <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button className='font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm' variant="gradient" onClick={handleSave} disabled={isSubmitting}>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  {isSubmitting ? 'Saving...' : (mode === 'create' ? 'Create Lead' : 'Save Changes')}
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
