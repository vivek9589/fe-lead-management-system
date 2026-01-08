import { useState, useEffect } from 'react';
import { dashboardService, type LeadOwner } from '../../services/dashboardService';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';



interface OwnerSelectProps {
  value: number;
  onChange: (owner: { ownerId: number; ownerName: string }) => void;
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

  useEffect(() => {
    fetchOwners();
  }, []);

  return (
    <Select
      value={value?.toString()}
      onValueChange={(val) => {
        const selectedOwner = owners.find(owner => owner.ownerId.toString() === val);
        if (selectedOwner) {
          onChange(selectedOwner);
        }
      }}
      disabled={disabled || isLoading}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder={isLoading ? 'Loading...' : placeholder} />
      </SelectTrigger>
      <SelectContent className="bg-popover z-[60]">
        {owners.map((owner) => (
          <SelectItem
            key={owner.ownerId}
            value={(owner.ownerId).toString()}
          >
            {owner.ownerName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
