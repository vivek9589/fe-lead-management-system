import React, { useState, useEffect } from 'react';
import { Users as UsersIcon, Info, ArrowRight } from 'lucide-react';
import type { User } from '../../../types';
import { UsersList } from './UsersList';
import { EditUserModal } from './EditUserModal'
import { Input } from '../../../components/ui/input';
import { COLORS } from '../../../constants/color';
import { Button } from '../../../components/common/Button';
import { userService } from '../../../services/userService';
import { toast } from 'sonner';
import type { ApiUser } from '../../../types/auth.types';
import axios from 'axios';
import { profileService } from '../../../services/profileService';
import { ICON_MAP } from '../../../utils/iconMap';

export const UsersManagement: React.FC = () => {
  const [email, setEmail] = useState('');
  const [showManageUsers, setShowManageUsers] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [activeUserCount, setActiveUserCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingUsers, setIsFetchingUsers] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const Icon = ICON_MAP['users'];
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
  ): "Admin" | "Sales User" => {
    return role === 'ADMIN' ? 'Admin' : 'Sales User';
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
      salesTarget: {
        monthlyTarget: apiUser.salesTarget?.monthlyTarget,
        quarterlyTarget: apiUser.salesTarget?.quarterlyTarget,
        targetMonth: apiUser.salesTarget?.targetMonth,
        targetYear: apiUser.salesTarget?.targetYear,
        yearlyTarget: apiUser.salesTarget?.yearlyTarget,
      },
    };
  };

  const mapUserToApiUpdatePayload = (user: User) => {
    const [firstName = '', lastName = ''] = user.name.split(' ');

    return {
      firstName,
      lastName,
      email: user.email,
      role: user.role === 'Admin' ? 'ADMIN' : 'SALES_USER',
      isActive: user.isActive,
      salesTarget: {
        monthlyTarget: user.salesTarget?.monthlyTarget,
        quarterlyTarget: user.salesTarget?.quarterlyTarget,
        targetMonth: user.salesTarget?.targetMonth,
        targetYear: user.salesTarget?.targetYear,
        yearlyTarget: user.salesTarget?.yearlyTarget,
      },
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
    if (!firstName.trim()) {
      setError('First name is required');
      return;
    }
    if (firstName.length < 3) {
      setError('First name must be at least 3 characters long');
      return;
    }
    if (!lastName.trim()) {
      setError('Last name is required');
      return;
    }
    if (lastName.length < 3) {
      setError('First name must be at least 3 characters long');
      return;
    }

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
      };

      await userService.inviteUser(payload);

      setSuccess(`Invitation sent successfully to ${email}`);
      toast.success(`Invitation sent to ${email}`);

      setFirstName('');
      setLastName('');
      setEmail('');

      setTimeout(() => setSuccess(null), 5000);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.error ||
          error.response?.data?.message ||
          'Failed to send invitation';

        toast.error(errorMessage);
      } else {
        toast.error('Failed to send invitation');
      }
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

  const handleEditUser = (user: User) => {
    setEditingUser(user);
  };

  const handleUpdateUser = async (updatedUser: User) => {
    try {
      toast.loading('Updating user...');

      const payload = mapUserToApiUpdatePayload(updatedUser);

      await profileService.updateUserProfile(updatedUser.id, payload);

      setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));

      toast.dismiss();
      toast.success('User updated successfully');
      setEditingUser(null);
    } catch (error) {
      toast.dismiss();
      toast.error('Failed to update user');
      console.error('Error updating user:', error);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      toast.loading('Deleting user...');

      await userService.deleteUser(userId);

      setUsers(users.filter(u => u.id !== userId));
      setActiveUserCount(prev => prev - 1);

      toast.dismiss();
      toast.success('User deleted successfully');
    } catch (error) {
      toast.dismiss();
      toast.error('Failed to delete user');
      console.error('Error deleting user:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleInvite();
    }
  };

  if (showManageUsers) {
    return (
      <>
        <UsersList
          users={users}
          onBack={() => setShowManageUsers(false)}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
        />

        {editingUser && (
          <EditUserModal
            user={editingUser}
            onClose={() => setEditingUser(null)}
            onSave={handleUpdateUser}
          />
        )}
      </>
    );
  }

  return (
    <div className="p-4">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          {/* <UsersIcon size={24} className={COLORS.primary.text} /> */}
          <Icon size={24} />
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
        </div>
      </div>

      <div className="space-y-6">
        {/* Invite Users */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-semibold mb-4">Invite New Users</h2>



          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

            <Input
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="First Name *"
              disabled={isLoading}
              required
            />

            <Input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name *"
              disabled={isLoading}
              required
            />

            <Input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              onKeyPress={handleKeyPress}
              placeholder="Enter an email *"
              className="flex-1 px-3 py-2 border rounded text-sm"
              disabled={isLoading}
              required
            />

            <div>
            <Button
              onClick={handleInvite}
                disabled={isLoading || !email.trim() || !firstName.trim()}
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
              </Button></div>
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

        {/* Active Users */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center`}>
                {/* <UsersIcon size={20} className="text-white" /> */}
                <Icon size={22} />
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