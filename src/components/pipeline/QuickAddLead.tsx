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
import type { LeadStatus } from '../../types/lead';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createNewLead } from '../../features/lead/leadSlice';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { fetchUserProfile_2 } from '../../features/profile/profileSlice';
import type { RootState } from '../../app/store';
import {
  addSource,
  fetchSources,
  selectLeadSources,
  selectLeadSourcesLoading,
  suggestSources,
  selectSourceSuggestions,
  clearSuggestions
} from '../../features/lead/leadSourceSlice';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import 'react-phone-input-2/lib/style.css';
import PhoneInput from 'react-phone-input-2';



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
  const suggestions = useAppSelector(selectSourceSuggestions);
  const { isSubmitting } = useAppSelector((state) => state.leads);
  const { user } = useAppSelector((state: RootState) => state.auth);
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus>(defaultStatus);
  const [ownerName, setOwnerName] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [isAddingSource, setIsAddingSource] = useState(false);
  const [newSourceName, setNewSourceName] = useState('');

  const [formData, setFormData] = useState({
    company: '',
    opportunityName: '',
    contactName: '',
    contactEmail: '',
    countryCode: 'IN',
    contactPhone: '',
    source: '',
    value: 0,
    ownerId: user?.id,
    owner: ownerName,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Source
    if (!formData.source.trim()) {
      newErrors.source = 'Source is required';
    }

    // Company
    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }

    // Opportunity
    if (!formData.opportunityName.trim()) {
      newErrors.opportunityName = 'Opportunity name is required';
    }


    // Country Code
    if (!formData.countryCode.trim()) {
      newErrors.countryCode = 'Country code is required';
    }
    // Contact Name
    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    // Email
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Email is required';
    } else if (!emailRegex.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address';
    }

    // Phone
    if (!formData.contactPhone) {
      newErrors.contactPhone = 'Mobile number is required';
    } else {
      const digitsOnly = formData.contactPhone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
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
      countryCode: '',
      contactPhone: '',
      source: '',
      value: 0,
      ownerId: user?.id,
      owner: ownerName,
    });
    setErrors({});
    setSelectedStatus(defaultStatus);
    setNewSourceName('');
    dispatch(clearSuggestions());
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
          contactPhone: formData.contactPhone,
          owner: ownerName,
          countryCode: formData.countryCode,
          // owner: formData.owner || ownerName,
        })
      ).unwrap();

      toast.success(`Lead added to ${statusLabels[selectedStatus]}`);
      resetForm();
      setOpen(false);
    } catch (error: unknown) {
      const errorMessage = (error as Error)?.message?.toLowerCase() || 'An unknown error occurred';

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

    // Check if source already exists
    const existingInSuggestions = suggestions.find(
      (s) => s.sourceName.toLowerCase() === newSourceName.trim().toLowerCase()
    );

    const existingInSources = sources.find(
      (s) => s.sourceName.toLowerCase() === newSourceName.trim().toLowerCase()
    );

    if (existingInSuggestions) {
      setFormData(prev => ({
        ...prev,
        source: existingInSuggestions.sourceName,
      }));
      setIsAddingSource(false);
      setNewSourceName('');
      dispatch(clearSuggestions());
      toast.success('Source selected from existing sources');
      return;
    }

    if (existingInSources) {
      setFormData(prev => ({
        ...prev,
        source: existingInSources.sourceName,
      }));
      setIsAddingSource(false);
      setNewSourceName('');
      dispatch(clearSuggestions());
      toast.success('Source selected from existing sources');
      return;
    }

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
      dispatch(clearSuggestions());

      toast.success('Source added successfully');

      dispatch(fetchSources());

    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add source';
      toast.error(errorMessage);
    }
  };



  useEffect(() => {
    dispatch(fetchSources());
  }, [dispatch]);

  // Handle source suggestions when typing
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

  // Auto-select if suggestion matches exactly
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

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button className="font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm gap-2 w-full  sm:w-72 justify-evenly items-center">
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
                              setNewSourceName(e.target.value);
                            }}
                            placeholder="Add new source"
                            className="h-8 text-sm"
                            autoFocus
                            onPointerDown={(e) => e.stopPropagation()}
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
                              onClick={(e) => {
                                e.stopPropagation();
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
                              className="font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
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

          {/* Owner
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground shrink-0" />
            <OwnerSelect
              value={formData.owner}
              onChange={(value:any) => setFormData({ ...formData, owner: value })}
              placeholder="Select owner"
              className="flex-1 h-9 text-sm"
            />
          </div> */}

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
              <Phone className="w-4 h-4 text-muted-foreground shrink-0" />

              {/* Country Code Dropdown */}
              <div className="w-[50px] ">
                <PhoneInput
                  country={formData.countryCode.toLowerCase() || 'in'}
                  enableSearch
                  countryCodeEditable={false}
                  onChange={(_, country: any) => {
                    setFormData((prev) => ({
                      ...prev,
                      countryCode: country.countryCode.toUpperCase() || 'IN', // IN, US
                    }));
                  }}
                  inputStyle={{
                    display: 'none',


                  }}
                  buttonStyle={{
                    height: '39px',
                    borderRadius: '8px',
                    borderColor: '#e5e7eb',
                    padding: '3px',
                    backgroundColor: '#f5f5f5',
                    top: "-19px"

                  }}
                  containerStyle={{
                    width: 'fit-content',
                    borderRadius: '8px',
                  }}
                />

              </div>

              {/* Mobile Number Input */}
              <Input
                className="flex-1"
                placeholder="Mobile number"
                value={formData.contactPhone}
                maxLength={10}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  if (value.length <= 10) {
                    setFormData((prev) => ({
                      ...prev,
                      contactPhone: value,
                    }));
                  }
                }}
              />
            </div>
            <div className="flex items-center gap-2">
              {errors.countryCode && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.countryCode}
                </p>
              )}
              {errors.contactPhone && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.contactPhone}
                </p>
              )}
            </div>
          </div>

          {/* Value */}
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 shrink-0 text-muted-foreground" />
            <Input
              type="number"
              min={0}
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