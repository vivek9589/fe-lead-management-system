import React from 'react';
import { Card } from '../../../components/common/Card';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import type { AdminProfile } from '../../../types/profile';

interface SecuritySettingsProps {
  profile: AdminProfile;
  onUpdate: (data: Partial<AdminProfile>) => void;
}

export const SecuritySettings: React.FC<SecuritySettingsProps> = () => {
  
  const [passwordForm, setPasswordForm] = React.useState({
    current: '',
    new: '',
    confirm: '',
  });

  
  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
   
    console.log('Password change:', passwordForm);
  };

  return (
    <div className="space-y-6">
    
      <Card title="Change Password" description="Update your password regularly for security">
        <form onSubmit={handlePasswordChange}>
          <div className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={passwordForm.current}
              onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
            />
            <Input
              label="New Password"
              type="password"
              value={passwordForm.new}
              onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={passwordForm.confirm}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
            />
          </div>
          <Button type="submit" variant="primary" className="mt-6">
            Update Password
          </Button>
        </form>
      </Card>

      
    </div>
  );
};