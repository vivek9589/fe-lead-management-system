import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';

interface AddressInfoProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

type FormErrors = {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
};

export const AddressInfo: React.FC<AddressInfoProps> = ({ profile, onUpdate }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState(profile.address);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);


  const validate = () => {
    const newErrors: FormErrors = {};

    if (!formData.street.trim()) {
      newErrors.street = 'Street address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    } else if (!/^\d{5,6}$/.test(formData.zipCode)) {
      newErrors.zipCode = 'Enter a valid ZIP code';
    }

    if (!formData.country.trim()) {
      newErrors.country = 'Country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsLoading(true);
      await onUpdate({ address: formData }); 
      setIsEditing(false);
      setErrors({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData(profile.address);
    setErrors({});
    setIsEditing(false);
  };

  return (
    <Card title="Address Information" description="Manage your address details">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-6">
          <div>
            <Input
              label="Street Address"
              value={formData.street}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
            />
            {errors.street && <p className="text-red-500 text-sm mt-1">{errors.street}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Input
                label="City"
                value={formData.city}
                disabled={!isEditing}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
              {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
            </div>

            <div>
              <Input
                label="State"
                value={formData.state}
                disabled={!isEditing}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              />
              {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Input
                label="ZIP Code"
                value={formData.zipCode}
                disabled={!isEditing}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value.replace(/\D/g, '') })}
                maxLength={6}
              />
              {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
            </div>

            <div>
              <Input
                label="Country"
                value={formData.country}
                disabled={!isEditing}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              />
              {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          {isEditing ? (
            <>
              <Button type="submit" variant="primary" disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>

              <Button
                type="button"
                variant="secondary"
                disabled={isLoading}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCancel();
                }}
              >
                Cancel
              </Button>
            </>
          ) : (
            <Button 
              type="button" 
              variant="primary" 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsEditing(true);
              }}
            >
              Edit Address
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};