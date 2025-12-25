import React, { useState, useEffect } from 'react';
import { Users as UsersIcon, Info, ArrowRight } from 'lucide-react';
import type { User } from '../../../types';
import { UsersList } from './UsersList';
import { Input } from '../../../components/ui/input';
import { COLORS } from '../../../constants/color';
import { Button } from '../../../components/common/Button';
import { userService } from '../../../services/userService';
import { toast } from 'sonner';
import type { ApiUser } from '../../../types/auth.types';

export const UsersManagement: React.FC = () => {
  const [email, setEmail] = useState('');
  const [showManageUsers, setShowManageUsers] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [activeUserCount, setActiveUserCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingUsers, setIsFetchingUsers] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const getAvatarColor = (role: string): string => {
    return role === 'ADMIN' ? 'bg-indigo-600' : 'bg-blue-600';
  };

  const getInitials = (
    firstName?: string | null,
    lastName?: string | null
  ): string => {
    const firstInitial = firstName?.charAt(0) ?? '';
    const lastInitial = lastName?.charAt(0) ?? '';
    return `${firstInitial}${lastInitial}`.toUpperCase() || 'U';
  };

  const formatRole = (
    role: string
  ): "Administrator" | "Sales User" => {
    return role === 'ADMIN' ? 'Administrator' : 'Sales User';
  };

  const convertApiUserToUser = (apiUser: ApiUser): User => {
    return {
      id: apiUser.id.toString(),
      name: `${apiUser.firstName} ${apiUser.lastName}`,
      email: apiUser.email,
      role: formatRole(apiUser.role),
      avatar: getInitials(apiUser.firstName, apiUser.lastName),
      avatarColor: getAvatarColor(apiUser.role),
      isActive: apiUser.isActive,
    };
  };

  useEffect(() => {
    fetchActiveUserCount();
  }, []);

  const fetchActiveUserCount = async () => {
    try {
      const response = await userService.getActiveUserCount();
      
      if (response.success && typeof response.data === 'number') {
        setActiveUserCount(response.data);
      }
    } catch (error) {
      console.error('Error fetching active user count:', error);
    }
  };

  const handleInvite = async () => {
    if (!email.trim()) {
      setError('Please enter an email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await userService.inviteUser(email);
      console.log(response);

      toast.success(`Invitation sent to ${email}`);
      setEmail('');
      
      fetchActiveUserCount();
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send invitation';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleManageUsers = async () => {
    setIsFetchingUsers(true);
    toast.loading('Loading users...');

    try {
      const response = await userService.getAllUsers();
      
      if (response.status === 200 && response.data) {
        const apiUsers: ApiUser[] = response.data;
        const formattedUsers = apiUsers.map(convertApiUserToUser);
        
        setUsers(formattedUsers);
        setShowManageUsers(true);
        toast.dismiss();
        toast.success(`Loaded ${formattedUsers.length} users`);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load users';
      toast.dismiss();
      toast.error(errorMessage);
      console.error('Error fetching users:', error);
    } finally {
      setIsFetchingUsers(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleInvite();
    }
  };

  if (showManageUsers) {
    return (
      <UsersList
        users={users}
        onBack={() => {
          setShowManageUsers(false);
          fetchActiveUserCount();
        }}
      />
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <UsersIcon size={24} className={COLORS.primary.text} />
          <h1 className="text-2xl font-bold">User Management</h1>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-semibold mb-4">Invite New Users</h2>

          <div className="flex gap-3">
            <Input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              onKeyPress={handleKeyPress}
              placeholder="Enter an email"
              className="flex-1 px-3 py-2 border rounded text-sm"
              disabled={isLoading}
            />
            
            <Button
              onClick={handleInvite}
              disabled={isLoading || !email.trim()}
              className={`${COLORS.primary.bg} ${COLORS.primary.bgHover} text-white px-6 rounded flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <>
                  Sending...
                </>
              ) : (
                <>
                  <ArrowRight size={16} />
                  Invite
                </>
              )}
            </Button>
          </div>
          
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
          
          <div className="mt-3 flex items-start gap-2 text-xs text-gray-600">
            <Info size={14} className="mt-0.5 flex-shrink-0" />
            <span>
              Send an invitation email to add new users to your organization
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${COLORS.primary.bg} rounded-lg flex items-center justify-center`}>
                <UsersIcon size={20} className="text-white" />
              </div>
              <div>
                <p className="text-lg font-semibold">
                  {activeUserCount} Active {activeUserCount === 1 ? 'User' : 'Users'}
                </p>
                <p className="text-sm text-gray-600">Manage user roles and permissions</p>
              </div>
            </div>
            <button
              onClick={handleManageUsers}
              disabled={isFetchingUsers}
              className={`flex gap-1 ${COLORS.primary.text} text-sm hover:underline disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isFetchingUsers ? (
                <>
                  Loading...
                </>
              ) : (
                <>
                  Manage Users
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};