import { useState, useEffect, useMemo, useRef } from 'react';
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
import { Building2, Mail, DollarSign, User, CheckCircle2, Trash2, Pencil, Plus } from 'lucide-react';
import { toast } from 'sonner';
import type { Lead, LeadSource, LeadStatus } from '../../types/lead';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createNewLead, updateLead, updateLeadStatus, deleteLead, fetchLeadsByOwner, fetchLeads } from '../../features/lead/leadSlice';
import { Label } from '../ui/label';
import { cn } from '../../utils/utils';
import { z } from 'zod';
import {
  addSource,
  fetchSources,
  selectLeadSources,
  selectLeadSourcesLoading,
  suggestSources,
  selectSourceSuggestions,
  clearSuggestions
} from '../../features/lead/leadSourceSlice';
import { OwnerSelect } from '../getOwner/owner-select';
import type { RootState } from '../../app/store';
import { Textarea } from '../ui/textarea';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';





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
  { value: 'rejected', label: 'Rejected' },
];


// Validation schema
const emailSchema = z.string().email({ message: 'Invalid email address' }).or(z.literal(''));
const phoneSchema = z
  .string()
  .refine((value) => value.length === 10, {
    message: 'Mobile number must be exactly 10 digits',
  });


interface LeadFormData {
  company: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  countryCode: string;
  opportunityName: string;
  value: number | '';
  status: LeadStatus;
  source: LeadSource;
  owner: string;
  ownerId: number;
  remark: string;
}

export const LeadDialog = ({ lead, open, onOpenChange, mode }: LeadDialogProps) => {
  const { user } = useAppSelector((state: RootState) => state.auth);
  const dispatch = useAppDispatch();
  const { isSubmitting } = useAppSelector((state) => state.leads)
  const sources = useAppSelector(selectLeadSources);
  const sourcesLoading = useAppSelector(selectLeadSourcesLoading);
  const [isAddingSource, setIsAddingSource] = useState(false);
  const [newSourceName, setNewSourceName] = useState('');
  const [isEditing, setIsEditing] = useState(mode !== 'view');
  const [formData, setFormData] = useState<LeadFormData>({
    company: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    countryCode: '',
    opportunityName: '',
    value: '',
    status: 'new' as LeadStatus,
    source: 'web' as LeadSource,
    owner: '',
    ownerId: 0,
    remark: '',
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleteing, setIsDeleteing] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const [sourceSearch, setSourceSearch] = useState('');
  const suggestions = useAppSelector(selectSourceSuggestions);
  const initialFormDataRef = useRef<typeof formData | null>(null);
  const [showRemarkConfirm, setShowRemarkConfirm] = useState(false);


  useEffect(() => {
    dispatch(fetchSources());
  }, [dispatch]);

  const leadSourceOptions = useMemo(() => {
    return sources.map(source => ({
      id: source.id,
      value: source.sourceName,
      label: source.sourceName,
    }));
  }, [sources]);

  useEffect(() => {
    if (!open) return;
    if (lead && open) {
      setFormData({
        company: lead.company || '',
        contactName: lead.contactName || '',
        countryCode: lead.countryCode || '',
        contactEmail: lead.contactEmail || '',
        contactPhone: lead.contactPhone || '',
        opportunityName: lead.opportunityName || '',
        value: lead.value ?? '',
        status: lead.status?.trim().toLowerCase() as LeadStatus,
        source: lead.source,
        owner: lead.owner || '',
        ownerId: lead.ownerId || 0,
        remark: lead.remark || '',
      });
    } else {
      setFormData({
        company: '',
        contactName: '',
        contactEmail: '',
        countryCode: "",
        contactPhone: '',
        opportunityName: '',
        value: 0,
        status: 'new',
        source: '',
        owner: '',
        ownerId: 0,
        remark: '',
      });
    }
    setIsEditing(mode !== 'view');
    setErrors({});
  }, [lead, mode, open]);

  useEffect(() => {
    if (sourceSearch.trim().length < 3) return;

    const match = sources.find(src =>
      src?.sourceName?.toLowerCase().includes(sourceSearch.toLowerCase())
    );

    if (match) {
      setFormData(prev => ({
        ...prev,
        source: match.sourceName,
      }));
    }
  }, [sourceSearch, sources]);


  useEffect(() => {
    if (!newSourceName.trim() || newSourceName.trim().length < 3) {
      dispatch(clearSuggestions());
      return;
    }

    const timer = setTimeout(() => {
      dispatch(suggestSources(newSourceName.trim()));
    }, 300);

    return () => clearTimeout(timer);
  }, [newSourceName, dispatch]);


  useEffect(() => {
    if (!newSourceName.trim() || newSourceName.trim().length < 3) return;

    if (suggestions.length > 0) {
      const exactMatch = suggestions.find(
        (s) => s.sourceName.toLowerCase() === newSourceName.toLowerCase()
      );

      if (exactMatch) {
        setFormData(prev => ({
          ...prev,
          source: exactMatch.sourceName,
        }));

        setIsAddingSource(false);
        setNewSourceName('');
        dispatch(clearSuggestions());

        toast.success('Source auto-selected from existing sources');
      }
    }
  }, [suggestions, newSourceName, dispatch]);


  useEffect(() => {
    if (!open) return;

    const initialData = lead
      ? {
        company: lead.company || '',
        contactName: lead.contactName || '',
        contactEmail: lead.contactEmail || '',
        contactPhone: lead.contactPhone || '',
        countryCode: lead.countryCode || 'IN',
        opportunityName: lead.opportunityName || '',
        value: lead.value ?? '',
        status: lead.status?.trim().toLowerCase() as LeadStatus,
        source: lead.source || '',
        owner: lead.owner || '',
        ownerId: lead.ownerId || 0,
        remark: lead.remark || '',
      }
      : {
        company: '',
        contactName: '',
        contactEmail: '',
        contactPhone: '',
        countryCode: '',
        opportunityName: '',
        value: 0,
        status: 'new' as LeadStatus,
        source: '',
        owner: '',
        ownerId: 0,
        remark: '',
      };

    setFormData(initialData);
    initialFormDataRef.current = initialData;
    setIsEditing(mode !== 'view');
    setErrors({});
  }, [lead, mode, open]);


  const validateForm = (): boolean => {
    const newErrors: { email?: string; phone?: string } = {};

    // Email validation
    if (formData.contactEmail) {
      const emailResult = emailSchema.safeParse(formData.contactEmail);
      if (!emailResult.success) {
        newErrors.email = emailResult.error.message;
      }
    }

    // Phone validation (country code + 10 digit mobile)
    if (!formData.contactPhone) {
      newErrors.phone = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.contactPhone)) {
      newErrors.phone = 'Mobile number must be exactly 10 digits';
    }

    // Country code validation (safety check)
    if (!formData.countryCode) {
      newErrors.phone = 'Country code is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const fetchLeadsByRole = async () => {
    if (!user) return;
    if (user.role === 'ADMIN') {
      await dispatch(fetchLeads());
    } else if (user.id) {
      await dispatch(fetchLeadsByOwner(String(user.id)));
    }
  };
  useEffect(() => {
    fetchLeadsByRole();
  }, [dispatch, user]);
  const handleSave = async () => {
    if (!validateForm()) {
      toast.error('Please fix validation errors');
      return;
    }

    try {

      const payload = {
        ...formData,
        value: typeof formData.value === 'string' ? Number(formData.value) : formData.value,
        countryCode: formData.countryCode,
        mobileNumber: formData.contactPhone,
        owner: formData.owner,
        ownerId: formData.ownerId,
        remark: formData.remark,
      };

      if (mode === 'create') {
        await dispatch(createNewLead(payload)).unwrap();
        toast.success('Lead created successfully!');
      } else if (lead) {
        await dispatch(updateLead({ id: lead.id, updates: payload })).unwrap();
        toast.success('Lead updated successfully!');
        fetchLeadsByRole();
      }
      onOpenChange(false);
    } catch (error) {
      toast.error(error as string || 'Failed to save lead');
    }
  };

  const handleStatusChange = async (newStatus: LeadStatus, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isEditing) return;
    if (lead) {
      try {
        // await dispatch(updateLeadStatus({ id: lead.id, status: newStatus })).unwrap();
        setFormData(prev => ({ ...prev, status: newStatus }));
        toast.success(`Lead moved to ${newStatus}`);
      } catch (error) {
        toast.error(error as string || 'Failed to update status');
      }
    } else {
      // For create mode, just update local state
      setFormData(prev => ({ ...prev, status: newStatus }));
    };
  }

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!lead) return;

    setIsDeleteing(true);
    try {
      await dispatch(deleteLead(lead.id)).unwrap();
      fetchLeadsByRole();
      toast.success('Lead deleted successfully');
      setShowDeleteConfirm(false);
      onOpenChange(false);
    } catch (error) {
      toast.error(error as string || 'Failed to delete lead');
    } finally {
      setIsDeleteing(false);
    }
  };

  // const formatCurrency = (value: number) => {
  //   return new Intl.NumberFormat('en-US', {
  //     style: 'currency',
  //     currency: 'USD',
  //     minimumFractionDigits: 0,
  //     maximumFractionDigits: 0,
  //   }).format(value);
  // };

  const handleAddSource = async () => {
    if (!newSourceName.trim()) return;

    const existingInSuggestions = suggestions.find(
      (s) => s.sourceName.toLowerCase() === newSourceName.trim().toLowerCase()
    );

    const existingInSources = sources.find(
      (s) => s.sourceName.toLowerCase() === newSourceName.trim().toLowerCase()
    );

    if (existingInSuggestions || existingInSources) {
      const selectedSource =
        existingInSuggestions?.sourceName ||
        existingInSources?.sourceName;

      setFormData(prev => ({
        ...prev,
        source: selectedSource || prev.source
      }));
      setIsAddingSource(false);
      setNewSourceName('');
      dispatch(clearSuggestions());

      toast.success('Source selected from existing sources');
      return;
    }

    try {
      const res = await dispatch(addSource(newSourceName.trim())).unwrap();

      setFormData(prev => ({
        ...prev,
        source: res.sourceName,
      }));

      setIsAddingSource(false);
      setNewSourceName('');
      dispatch(clearSuggestions());

      toast.success('Source added successfully');
      dispatch(fetchSources());
    } catch (err: any) {
      // console.error('ADD SOURCE ERROR:', err);
      toast.error(err || 'Failed to add source');
    }
  };



  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInputEvent = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    handleInputChange(name, value);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-5 overflow-y-auto">
        <DialogHeader className="mb-1">
          <DialogTitle className="text-lg flex items-center gap-2">
            {mode === 'create' ? (
              'Create New Lead'
            ) : isEditing ? (
              <Input
                name="opportunityName"
                value={formData.opportunityName}
                onChange={handleInputEvent}
                className="text-lg font-semibold border-none p-0 h-7 w-[240px] ring-1 pl-2"
                placeholder="Opportunity name"
              />
            ) : (
              <>
                <span>{lead?.opportunityName}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setIsEditing(true)}
                >
                  <div className="relative group">
                    <Pencil className="h-4 w-4 cursor-pointer" />

                    <span className="absolute top-2 left-24 -translate-x-1/2
                      hidden group-hover:block
                      bg-indigo-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      Edit opportunity name
                    </span>
                  </div>
                </Button>
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {/* Status Pills (View/Edit Mode) */}
        {mode !== 'create' && lead && (
          <div className="flex flex-wrap gap-2 mb-1">
            {statusOptions
              .filter((option) =>
                isEditing ? true : option.value === formData.status
              )
              .map((option) => (
                <button
                  key={option.value}
                  onClick={(e) => handleStatusChange(option.value, e)}
                  disabled={!isEditing}
                  className={cn(
                    "px-3 py-1 rounded-full text-sm font-medium transition-all",
                    formData.status === option.value
                      ? " bg-indigo-600 text-white shadow-glow"
                      : "bg-muted text-muted-foreground",
                    isEditing
                      ? "hover:bg-indigo-500/80 cursor-pointer"
                      : "cursor-not-allowed opacity-70"
                  )}
                >
                  {option.label}
                </button>
              ))}
          </div>
        )}


        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs">Company</Label>
            <div className="relative">
              <Building2 className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                name="company"
                value={formData.company}
                onChange={handleInputEvent}
                disabled={!isEditing && mode === 'view'}
                className="pl-8 h-9 text-sm"
                placeholder="Company name"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Contact Name</Label>
            <div className="relative">
              <User className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                name="contactName"
                value={formData.contactName}
                onChange={handleInputEvent}
                disabled={!isEditing && mode === 'view'}
                className="h-9 pl-8 text-sm"
                placeholder="Contact name"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Email</Label>
            <div className="relative">
              <Mail className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                name="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => {
                  handleInputEvent(e);
                  if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
                }}
                disabled={!isEditing && mode === 'view'}
                className={cn("h-9 pl-8 text-sm", errors.email && "border-destructive")}
                placeholder="email@company.com"
              />
            </div>
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Phone</Label>

            <div className="flex gap-2">
              {/* Country Code */}
              <div className={`${isEditing ? 'bg-white rounded-r-lg' : 'bg-gray-300 '} mr-12`}  >
                <PhoneInput
                  country={formData.countryCode.toLowerCase() || 'in'}
                  disabled={!isEditing}
                  enableSearch
                  countryCodeEditable={false}
                  onChange={(_, country: any) => {
                    setFormData((prev) => ({
                      ...prev,
                      countryCode: country.countryCode.toUpperCase(), // IN, US
                    }));
                  }}
                  inputStyle={{
                    display: 'none',
                  }}
                  buttonStyle={{
                    height: '36px',
                    borderRadius: '8px',
                    borderColor: '#e5e7eb',
                    padding: '3px',
                    backgroundColor: `${isEditing ? '#f5f5f5' : '#f5f5f5'}`

                  }}
                  containerStyle={{
                    width: 'fit-content',
                    borderRadius: '8px',
                  }}
                />
              </div>

              {/* Mobile Number */}
              <Input
                value={formData.contactPhone}
                className="h-9 text-sm"
                disabled={!isEditing && mode === 'view'}
                placeholder="Mobile number"
                maxLength={10}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, '');
                  if (digitsOnly.length <= 10) {
                    setFormData((prev) => ({
                      ...prev,
                      contactPhone: digitsOnly,
                    }));
                  }
                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }
                }}
              />
            </div>

            {errors.phone && (
              <p className="text-xs text-destructive">{errors.phone}</p>
            )}
          </div>


          {mode === 'create' && (
            <div className="space-y-1 md:col-span-2">
              <Label className="text-xs">Opportunity Name</Label>
              <Input
                name="opportunityName"
                value={formData.opportunityName}
                onChange={handleInputEvent}
                placeholder="Opportunity description"
                className="h-9 text-sm"
              />
            </div>
          )}

          <div className="space-y-1">
            <Label className="text-xs">Value</Label>
            <div className="relative">
              <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                name="value"
                type="text"
                inputMode="numeric"
                value={formData.value}
                disabled={!isEditing && mode === 'view'}
                placeholder="Enter lead amount"
                className="h-9 pl-8 text-sm"
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, '');
                  setFormData((prev) => ({
                    ...prev,
                    value: raw === '' ? '' : Number(raw),
                  }));
                }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Source</Label>
            <Select
              value={formData.source}
              onValueChange={(value) => handleInputChange('source', value as LeadSource)}
              disabled={!isEditing && mode === 'view'}
            >
              <SelectTrigger className="h-9 text-sm">
                <SelectValue placeholder={`${formData.source || 'Select source'}`} />
              </SelectTrigger>
              <SelectContent>
                {sourcesLoading ? (
                  <div className="p-2 text-center text-sm text-muted-foreground">
                    Loading sources...
                  </div>
                ) : (
                  <>
                    {leadSourceOptions.map((source) => (
                      <SelectItem key={source.id} value={source.value}>
                        {source.label}
                      </SelectItem>
                    ))}
                    <div className="border-t mt-1 pt-1">
                      {isAddingSource && isEditing ? (
                        <div
                          className="p-2 space-y-2"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Input
                            value={newSourceName}
                            onChange={(e) => setNewSourceName(e.target.value)}
                            placeholder="Add new source"
                            className="h-8 text-sm"
                            autoFocus
                            onKeyDown={(e) => {
                              e.stopPropagation();
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddSource();
                              }
                            }}
                          />

                          <div className="flex justify-end space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setIsAddingSource(false);
                                setNewSourceName('');
                                dispatch(clearSuggestions());
                              }}
                            >
                              Cancel
                            </Button>
                            <Button
                              size="sm"
                              onClick={handleAddSource}
                              disabled={!newSourceName.trim()}
                            >
                              Add source
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="w-full text-left text-sm p-2 hover:bg-accent rounded flex items-center"
                          onClick={() => setIsAddingSource(true)}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add new source
                        </button>
                      )}

                    </div>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>

          {mode === 'create' && (
            <div className="space-y-1">
              <Label className="text-xs">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: LeadStatus) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="h-9 text-sm">
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-1">
            <Label className="text-xs">Owner</Label>
            <OwnerSelect
              value={formData.ownerId}
              onChange={({ ownerId, ownerName }) =>
                setFormData((prev) => ({
                  ...prev,
                  ownerId,
                  owner: ownerName,
                }))
              }
              disabled={!isEditing && mode === 'view'}
              placeholder="Select owner"
            />
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Remark</Label>
            <Textarea
              value={formData.remark}
              onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
              disabled={!isEditing && mode === 'view'}
              placeholder="Add remark about this lead..."
              rows={2}
            />

          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-0 pt-2">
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
                  <p>Are you sure you want to delete this lead ?</p>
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

          <div className="flex gap-2 ml-auto relative">
            {mode === 'view' && !isEditing && (
              <Button className='font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm' variant="outline" onClick={() => setIsEditing(true)}>
                <Pencil className="w-4 h-4 mr-2" />
                Edit Lead
              </Button>
            )}
            {(isEditing || mode === 'create') && (
              <>
                <Button
                  variant="outline"
                  onClick={() => {
                    if (mode === 'view') {
                      setIsEditing(false);

                      if (initialFormDataRef.current) {
                        setFormData(initialFormDataRef.current); //restore old data
                      }

                      setErrors({});
                      setIsAddingSource(false);
                      setNewSourceName('');
                      dispatch(clearSuggestions());
                    } else {
                      onOpenChange(false); // create mode
                    }
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>

                <Button
                  className='font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                  variant="gradient"
                  onClick={() => {
                    if (formData.remark?.trim()) {
                      setShowRemarkConfirm(true);
                    } else {
                      handleSave();
                    }
                  }}
                  disabled={isSubmitting}
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  {isSubmitting ? 'Saving...' : (mode === 'create' ? 'Create Lead' : 'Save Changes')}
                </Button>
                {showRemarkConfirm && (
                  <div className="absolute bottom-44 right-0  z-50 w-64 rounded-md border bg-white p-3 shadow-lg text-sm">
                    <p className="mb-3 text-muted-foreground">
                      Are you sure you want to save this remark?
                    </p> 

                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowRemarkConfirm(false)}
                      >
                        Cancel
                      </Button>

                      <Button
                        size="sm"
                        className="bg-indigo-600 text-white hover:bg-indigo-700"
                        onClick={() => {
                          setShowRemarkConfirm(false);
                          handleSave();
                        }}
                      >
                        Yes, Save
                      </Button>
                    </div>
                  </div>
                )}

              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
