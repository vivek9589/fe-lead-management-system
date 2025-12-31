import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';

interface CompanyInfoProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

type FormErrors = {
  name?: string;
  position?: string;
  joinedDate?: string;
  department?: string;
};

export const CompanyInfo: React.FC<CompanyInfoProps> = ({ profile, onUpdate }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: profile.company.name || '',
    position: profile.company.position || '',
    joinedDate: profile.company.joinedDate || '',
    department: profile.company.department || ''
  });
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);


  const validate = () => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Company name is required';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Position is required';
    }

    if (!formData.joinedDate) {
      newErrors.joinedDate = 'Joined date is required';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsLoading(true);
      await onUpdate({ 
        company: {
          name: formData.name,
          position: formData.position,
          joinedDate: formData.joinedDate,
          department: formData.department
        }
      }); 
      setIsEditing(false);
      setErrors({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
   
    setFormData({
      name: profile.company.name || '',
      position: profile.company.position || '',
      joinedDate: profile.company.joinedDate || '',
      department: profile.company.department || ''
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <Card title="Company Information" description="Your professional details">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Input
              label="Company Name"
              value={formData.name}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter company name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <Input
              label="Position"
              value={formData.position}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              placeholder="Your role"
            />
            {errors.position && <p className="text-red-500 text-sm mt-1">{errors.position}</p>}
          </div>

          <div>
            <Input
              label="Joined Date"
              type="date"
              value={formData.joinedDate}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, joinedDate: e.target.value })}
            />
            {errors.joinedDate && <p className="text-red-500 text-sm mt-1">{errors.joinedDate}</p>}
          </div>

          <div>
            <Input
              label="Department"
              value={formData.department}
              disabled={!isEditing}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              placeholder="Your department"
            />
            {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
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
              Edit Company Info
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};