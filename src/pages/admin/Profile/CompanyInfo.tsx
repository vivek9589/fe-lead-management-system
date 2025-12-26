import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';

interface CompanyInfoProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

export const CompanyInfo: React.FC<CompanyInfoProps> = ({ profile, onUpdate }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState(profile.company);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ company: formData });
    setIsEditing(false);
  };

  return (
    <Card title="Company Information" description="Your professional details">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Company Name"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter company name"
          />
          <Input
            label="Position"
            value={formData.position || ''}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            placeholder="Your role"
          />
          <Input
            label="Joined Date"
            type="date"
            value={formData.joinedDate || ''}
            onChange={(e) => setFormData({ ...formData, joinedDate: e.target.value })}
            disabled={!isEditing}
          />
          <Input
            label="Department"
            value={profile.department}
          />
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
              Edit Company Info
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};