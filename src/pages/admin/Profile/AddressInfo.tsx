import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';

interface AddressInfoProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

export const AddressInfo: React.FC<AddressInfoProps> = ({ profile, onUpdate }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState(profile.address);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ address: formData });
    setIsEditing(false);
  };

  return (
    <Card title="Address Information" description="Manage your address details">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6">
          <Input
            label="Street Address"
            value={formData.street}
            onChange={(e) => setFormData({ ...formData, street: e.target.value })}
            disabled={!isEditing}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="City"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              disabled={!isEditing}
            />
            <Input
              label="State"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              disabled={!isEditing}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="ZIP Code"
              value={formData.zipCode}
              onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
              disabled={!isEditing}
            />
            <Input
              label="Country"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              disabled={!isEditing}
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          {isEditing ? (
            <>
              <Button type="submit" variant="primary">Save Changes</Button>
              <Button type="button" variant="secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <Button type="button" variant="primary" onClick={() => setIsEditing(true)}>
              Edit Address
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};