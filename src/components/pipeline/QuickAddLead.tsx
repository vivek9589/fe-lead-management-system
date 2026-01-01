import { useEffect, useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import {
  Building2,
  User,
  Briefcase,
  Mail,
  Phone,
  DollarSign,
  ChevronDown,
  Trash2,
  Plus,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../../utils/utils';
import type { LeadSource, LeadStatus } from '../../types/lead';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createNewLead } from '../../features/lead/leadSlice';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { fetchUserProfile_2 } from '../../features/profile/profileSlice';
import type { RootState } from '../../app/store';
import { addSource, fetchSources, selectLeadSources, selectLeadSourcesLoading } from '../../features/lead/leadSourceSlice';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface QuickAddLeadProps {
  defaultStatus?: LeadStatus;
}

const statusLabels: Record<LeadStatus, string> = {
  new: 'New',
  qualified: 'Qualified',
  proposition: 'Proposition',
  won: 'Won',
  rejected: 'Rejected',
};



export const QuickAddLead = ({ defaultStatus = 'new' }: QuickAddLeadProps) => {
  const dispatch = useAppDispatch();
  const sources = useAppSelector(selectLeadSources);
  const sourcesLoading = useAppSelector(selectLeadSourcesLoading);
  const { isSubmitting } = useAppSelector((state) => state.leads);
  const { user } = useAppSelector((state: RootState) => state.auth);
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus>(defaultStatus);
  const [ownerName, setOwnerName] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [isAddingSource, setIsAddingSource] = useState(false);
  const [newSourceName, setNewSourceName] = useState('');
  const [sourceSearch, setSourceSearch] = useState('');


  // Initialize form with owner name
  const [formData, setFormData] = useState({
    company: '',
    opportunityName: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    source: '',
    value: 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};


    if (!formData.source.trim()) {
      newErrors.source = 'Source is required';
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }

    if (!formData.opportunityName.trim()) {
      newErrors.opportunityName = 'Opportunity name is required';
    }

    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    if (!formData.contactEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.contactEmail)) {
        newErrors.contactEmail = 'Please enter a valid email address';
      }
    }

    if (!formData.contactPhone) {
      const phoneRegex = /^[0-9]{10,}$/;
      if (!phoneRegex.test(formData.contactPhone)) {
        newErrors.contactPhone = 'Mobile number must be at least 10 digits';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      company: '',
      opportunityName: '',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      source: '',
      value: 0,
    });
    setErrors({});
    setSelectedStatus(defaultStatus);
  };


  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.id) {
        try {
          const response = await dispatch(fetchUserProfile_2(String(user.id))).unwrap();
          const result = response.data;
          if (result) {
            const fullName = `${result.firstName} ${result.lastName}`;
            setOwnerName(fullName);
          }
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
        }
      }
    };
    fetchProfile();
  }, [dispatch, user?.id]);



  const handleAdd = async () => {
    if (formData.contactEmail && !emailRegex.test(formData.contactEmail)) {
      toast.error('Email is not valid. Please enter a valid email address');
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      await dispatch(
        createNewLead({
          ...formData,
          status: selectedStatus,
          source: formData.source,
          owner: ownerName,
        })
      ).unwrap();

      toast.success(`Lead added to ${statusLabels[selectedStatus]}`);
      resetForm();
      setOpen(false);
    } catch (error: any) {
      const errorMessage = error?.message?.toLowerCase() || '';

      if (errorMessage.includes('already exists') ||
        errorMessage.includes('duplicate') ||
        errorMessage.includes('already taken')) {
        if (errorMessage.includes('email')) {
          toast.error('A lead with this email already exists');
        } else if (errorMessage.includes('company')) {
          toast.error('A lead with this company name already exists');
        } else {
          toast.error('This lead already exists in the system');
        }
      } else {
        toast.error(errorMessage || 'Failed to create lead');
      }
    }
  };


  const handleAddSource = async () => {
    if (!newSourceName.trim()) return;

    try {
      const res = await dispatch(
        addSource(newSourceName.trim())
      ).unwrap();

      setFormData(prev => ({
        ...prev,
        source: res.sourceName,
      }));

      setIsAddingSource(false);
      setNewSourceName('');

      toast.success('Source added successfully');

      dispatch(fetchSources()); // optional

    } catch (err: any) {
      console.error('ADD SOURCE ERROR:', err);
      toast.error(err || 'Failed to add source');
    }
  };



  useEffect(() => {
    dispatch(fetchSources());
  }, [dispatch]);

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


  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button className="font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm gap-2 w-72 justify-evenly items-center">
          <Plus className="w-4 h-4" />
          New Lead
          <ChevronDown className="w-4 h-4" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[360px] max-w-[95vw] p-0 bg-card border shadow-lg overflow-hidden" align="start">
        <div className="bg-indigo-600 text-white p-2 rounded-t-lg">
          <div className="flex gap-0">
            {(Object.keys(statusLabels) as LeadStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded',
                  selectedStatus === status
                    ? 'bg-white text-indigo-600'
                    : 'text-white/70 hover:text-white'
                )}
              >
                {statusLabels[status]}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto">

          <div className="space-y-2">
            <Select
              value={formData.source}
              onValueChange={(value) =>
                setFormData(prev => ({ ...prev, source: value }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select source" />
              </SelectTrigger>
              <SelectContent
                onPointerDownOutside={(e) => e.preventDefault()}
              >
                {sourcesLoading ? (
                  <div className="p-2 text-center text-sm text-muted-foreground">
                    Loading sources...
                  </div>
                ) : (
                  <>
                    {sources.map((source) => (
                      <SelectItem
                        key={source.id || source.sourceName}
                        value={source.sourceName}
                      >
                        {source.sourceName}
                      </SelectItem>
                    ))}
                    <div className="border-t mt-1 pt-1">
                      {isAddingSource ? (
                        <div className="p-2 space-y-2"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Input
                            value={newSourceName}
                            onChange={(e) => {
                              const value = e.target.value;
                              setNewSourceName(value);
                              setSourceSearch(value);
                            }}
                            placeholder="Add new source"
                            className="h-8 text-sm"
                            autoFocus
                            onPointerDown={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                          />

                          <div className="flex justify-end space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setIsAddingSource(false);
                                setNewSourceName('');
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
            {errors.source && (
              <p className="text-xs text-red-500 mt-1">{errors.source}</p>
            )}
          </div>

          {/* Company */}
          <div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 shrink-0 text-muted-foreground" />
              <Input
                className='flex-1 w-full'
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                placeholder="Company name"
              />
            </div>
            {errors.company && (
              <p className="text-xs text-red-500 mt-1">{errors.company}</p>
            )}
          </div>

          {/* Contact Name */}
          <div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 shrink-0 text-muted-foreground" />
              <Input
                className='flex-1 w-full'
                value={formData.contactName}
                onChange={(e) =>
                  setFormData({ ...formData, contactName: e.target.value })
                }
                placeholder="Contact"
              />
            </div>
            {errors.contactName && (
              <p className="text-xs text-red-500 mt-1">{errors.contactName}</p>
            )}
          </div>

          {/* Opportunity */}
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 shrink-0 text-muted-foreground " />
              <Input
                className='flex-1 w-full'
                value={formData.opportunityName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    opportunityName: e.target.value,
                  })
                }
                placeholder="Opportunity Name"
              />
            </div>
            {errors.opportunityName && (
              <p className="text-xs text-red-500 mt-1">
                {errors.opportunityName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0 text-muted-foreground" />
              <Input
                className='flex-1 w-full'
                value={formData.contactEmail}
                onChange={(e) => {
                  const value = e.target.value;

                  setFormData({
                    ...formData,
                    contactEmail: value,
                  });

                  if (value && !emailRegex.test(value)) {
                    setIsEmailValid(false);
                    setErrors((prev) => ({
                      ...prev,
                      contactEmail: 'Enter valid email address',
                    }));
                  } else {
                    setIsEmailValid(true);
                    setErrors((prev) => {
                      const { contactEmail, ...rest } = prev;
                      return rest;
                    });
                  }
                }}
                placeholder="Contact Email"
              />
            </div>
            {errors.contactEmail && (
              <p className="text-xs text-red-500 mt-1">
                {errors.contactEmail}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-muted-foreground" />
              <button id="dropdown-phone-button" data-dropdown-toggle="dropdown-phone" type="button" className="inline-flex items-center shrink-0 z-10 text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-s-base text-sm px-4 py-2.5 focus:outline-none">
                <svg className="w-4 h-4 me-1.5" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.00013 14.6666C11.6821 14.6666 14.667 11.6818 14.667 7.99992C14.667 4.31802 11.6821 1.33325 8.00013 1.33325C4.31811 1.33325 1.33325 4.31802 1.33325 7.99992C1.33325 11.6818 4.31811 14.6666 8.00013 14.6666Z" fill="white" /><path d="M7.71167 7.99975H14.6678C14.6678 7.39807 14.5876 6.8152 14.4382 6.26074H7.71167V7.99975Z" fill="#D80027" /><path d="M7.71167 4.52172H13.6894C13.2813 3.85583 12.7596 3.26726 12.1512 2.78271H7.71167V4.52172Z" fill="#D80027" /><path d="M8.00053 14.6667C9.56944 14.6667 11.0115 14.1244 12.1502 13.2175H3.85083C4.98958 14.1244 6.43162 14.6667 8.00053 14.6667Z" fill="#D80027" /><path d="M2.31233 11.4784H13.689C14.0167 10.9438 14.2708 10.3594 14.4379 9.73926H1.56348C1.73059 10.3594 1.98469 10.9438 2.31233 11.4784V11.4784Z" fill="#D80027" /><path d="M4.42123 2.37426H5.02873L4.46365 2.78478L4.6795 3.44902L4.11445 3.03851L3.5494 3.44902L3.73584 2.87519C3.23832 3.28961 2.80224 3.77514 2.44289 4.31614H2.63754L2.27784 4.57745C2.2218 4.67093 2.16806 4.7659 2.11655 4.86227L2.28831 5.3909L1.96786 5.15808C1.8882 5.32684 1.81534 5.49941 1.74985 5.67557L1.93908 6.25802H2.63754L2.07246 6.66853L2.28831 7.33278L1.72326 6.92226L1.38479 7.16818C1.35091 7.4405 1.33325 7.71788 1.33325 7.99939H7.9996C7.9996 4.31781 7.9996 3.88378 7.9996 1.33325C6.68268 1.33325 5.45506 1.71525 4.42123 2.37426V2.37426ZM4.6795 7.33278L4.11445 6.92226L3.5494 7.33278L3.76524 6.66853L3.20017 6.25802H3.89862L4.11445 5.59377L4.33027 6.25802H5.02873L4.46365 6.66853L4.6795 7.33278ZM4.46365 4.72666L4.6795 5.3909L4.11445 4.98039L3.5494 5.3909L3.76524 4.72666L3.20017 4.31614H3.89862L4.11445 3.6519L4.33027 4.31614H5.02873L4.46365 4.72666ZM7.07068 7.33278L6.50563 6.92226L5.94058 7.33278L6.15643 6.66853L5.59135 6.25802H6.28981L6.50563 5.59377L6.72146 6.25802H7.41991L6.85484 6.66853L7.07068 7.33278ZM6.85484 4.72666L7.07068 5.3909L6.50563 4.98039L5.94058 5.3909L6.15643 4.72666L5.59135 4.31614H6.28981L6.50563 3.6519L6.72146 4.31614H7.41991L6.85484 4.72666ZM6.85484 2.78478L7.07068 3.44902L6.50563 3.03851L5.94058 3.44902L6.15643 2.78478L5.59135 2.37426H6.28981L6.50563 1.71002L6.72146 2.37426H7.41991L6.85484 2.78478Z" fill="#1A47B8" /></svg>
                +1
                <svg className="w-4 h-4 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7" /></svg>
              </button>
              <Input
                // type="number"
                className='flex-1 w-full'
                inputMode="numeric"
                pattern="[0-9]*"
                value={formData.contactPhone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactPhone: e.target.value,
                  })
                }
                placeholder="Contact Phone"
                maxLength={10}
              />
            </div>
            {errors.contactPhone && (
              <p className="text-xs text-red-500 mt-1">
                {errors.contactPhone}
              </p>
            )}
          </div>

          {/* Value */}
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 shrink-0 text-muted-foreground" />
            <Input
              type="number"
              className='flex-1 w-full'
              value={formData.value || ''}
              onChange={(e) =>
                setFormData({ ...formData, value: Number(e.target.value) })
              }
              placeholder="0.00"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-between pt-2 border-t">
            <Button
              size="sm"
              onClick={handleAdd}
              disabled={isSubmitting || !isEmailValid}
              className="font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
            >
              {isSubmitting ? 'Adding...' : 'Add'}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={resetForm}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover >
  );
};
