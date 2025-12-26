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

export const SocialLinks: React.FC<SocialLinksProps> = ({ profile, onUpdate }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState(profile.social);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ social: formData });
    setIsEditing(false);
  };

  return (
    <Card title="Social Links" description="Connect your social profiles">
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Linkedin className="text-blue-600" size={20} />
            <Input
              label="LinkedIn"
              value={formData.linkedin || ''}
              onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
              placeholder="https://linkedin.com/in/username"
              className="flex-1"
            />
          </div>

          <div className="flex items-center gap-3">
            <Twitter className="text-sky-500" size={20} />
            <Input
              label="Twitter"
              value={formData.twitter || ''}
              onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
              placeholder="https://twitter.com/username"
              className="flex-1"
            />
          </div>

          <div className="flex items-center gap-3">
            <Globe className="text-gray-600" size={20} />
            <Input
              label="Website"
              value={formData.website || ''}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder="https://yourwebsite.com"
              className="flex-1"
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
              Edit Social Links
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};