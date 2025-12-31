import React from 'react';
import { Linkedin, Twitter, Globe } from 'lucide-react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';

interface SocialLinksProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

type FormErrors = {
  linkedin?: string;
  twitter?: string;
  website?: string;
};

export const SocialLinks: React.FC<SocialLinksProps> = ({ profile, onUpdate }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState(profile.social);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);


  const validate = () => {
    const newErrors: FormErrors = {};

    const urlRegex = /^https?:\/\/.+\..+/;

    if (formData.linkedin && !urlRegex.test(formData.linkedin)) {
      newErrors.linkedin = 'Please enter a valid URL (e.g., https://linkedin.com/in/username)';
    }

    if (formData.twitter && !urlRegex.test(formData.twitter)) {
      newErrors.twitter = 'Please enter a valid URL (e.g., https://twitter.com/username)';
    }

    if (formData.website && !urlRegex.test(formData.website)) {
      newErrors.website = 'Please enter a valid URL (e.g., https://yourwebsite.com)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsLoading(true);
      await onUpdate({ social: formData }); 
      setIsEditing(false);
      setErrors({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
   
    setFormData(profile.social);
    setErrors({});
    setIsEditing(false);
  };

  return (
    <Card title="Social Links" description="Connect your social profiles">
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <Linkedin className="text-blue-600 mt-8" size={20} />
            <div className="flex-1">
              <Input
                label="LinkedIn"
                value={formData.linkedin || ''}
                disabled={!isEditing}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                placeholder="https://linkedin.com/in/username"
              />
              {errors.linkedin && <p className="text-red-500 text-sm mt-1">{errors.linkedin}</p>}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Twitter className="text-sky-500 mt-8" size={20} />
            <div className="flex-1">
              <Input
                label="Twitter"
                value={formData.twitter || ''}
                disabled={!isEditing}
                onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                placeholder="https://twitter.com/username"
              />
              {errors.twitter && <p className="text-red-500 text-sm mt-1">{errors.twitter}</p>}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Globe className="text-gray-600 mt-8" size={20} />
            <div className="flex-1">
              <Input
                label="Website"
                value={formData.website || ''}
                disabled={!isEditing}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://yourwebsite.com"
              />
              {errors.website && <p className="text-red-500 text-sm mt-1">{errors.website}</p>}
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
              Edit Social Links
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};