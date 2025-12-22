import React, { useState } from 'react';
import { Users as UsersIcon, Info, ArrowRight } from 'lucide-react';
import type { User } from '../../../types';
import { UsersList } from './UsersList';
import { Input } from '../../../components/ui/input';
import { COLORS } from '../../../constants/color';
import { Button } from '../../../components/common/Button';


const mockUsers: User[] = [
  {
    id: '1',
    name: 'a.khan@braininventory.com',
    email: 'a.khan@braininventory.com',
    role: 'Administrator',
    avatar: 'A',
    avatarColor: 'bg-indigo-600',
  },
  {
    id: '2',
    name: 'john.doe@company.com',
    email: 'john.doe@company.com',
    role: 'Sales User',
    avatar: 'J',
    avatarColor: 'bg-blue-600',
  },
];

export const UsersManagement: React.FC = () => {
  const [email, setEmail] = useState('');
  const [showManageUsers, setShowManageUsers] = useState(false);

  const handleInvite = () => {
    if (!email.trim()) return;
    console.log('Invite:', email);
    setEmail('');
  };

  if (showManageUsers) {
    return (
      <UsersList
        users={mockUsers}
        onBack={() => setShowManageUsers(false)}
      />
    );
  }

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className=" -mx-6 -mt-6 px-6 py-3 mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">
            User Management
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Invite Users */}
        <div className="bg-white rounded border border-gray-300 p-6">
          <h2 className="text-base font-semibold mb-4">Invite New Users</h2>

          <div className="flex gap-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter an email"
              className="flex-1 px-3 py-2 border rounded text-sm"
            />
            
            <Button
              onClick={handleInvite}
            //   className='bg-black text-white' variant="gradient"
            >
              Invite
            </Button>
          </div>
        </div>

        {/* Active Users */}
        <div className="bg-white rounded border border-gray-300 p-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <UsersIcon className="w-5 h-5" />
              
              <span className="font-semibold">
                {mockUsers.length} Active Users
              </span>
              <Info className={`w-4 h-4 ${COLORS.primary.text}`} />
            </div>

            <button
              onClick={() => setShowManageUsers(true)}
              className={`flex gap-1 ${COLORS.primary.text} text-sm`}
            >
              <ArrowRight className={`w-4 h-4 ${COLORS.primary.text}`} />
              Manage Users
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
