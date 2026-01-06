import { useState, useEffect } from 'react';
import { dashboardService, type LeadOwner } from '../../services/dashboardService';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';



interface OwnerSelectProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export const OwnerSelect = ({
  value,
  onChange,
  disabled = false,
  placeholder = 'Select owner',
  className,
}: OwnerSelectProps) => {
  const [owners, setOwners] = useState<LeadOwner[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchOwners = async () => {
      setIsLoading(true);
      try {
        const data = await dashboardService.getLeadOwners();
        setOwners(data);
      } catch (error) {
        console.error('Failed to fetch owners:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOwners();
  }, []);

  return (
    <Select
      value={value}
      onValueChange={onChange}
      disabled={disabled || isLoading}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder={isLoading ? 'Loading...' : placeholder} />
      </SelectTrigger>
      <SelectContent className="bg-popover z-[60]">
        {owners.map((owner) => (
          <SelectItem key={owner.ownerId} value={owner.ownerName}>
            {owner.ownerName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};