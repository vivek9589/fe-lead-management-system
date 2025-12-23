import React, { useState } from 'react';
import { ProfileHeader } from './ProfileHeader';
import { PersonalInfo } from './PersonalInfo';
import { AddressInfo } from './AddressInfo';
import { SecuritySettings } from './SecuritySettings';
import type { AdminProfile } from '../../../types/profile';

// Mock data
const mockProfile: AdminProfile = {
  id: '1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@leadmanage.in',
  phone: '+1 (555) 123-4567',
  role: 'Admin',
  department: 'Sales',
  bio: 'Experienced sales leader with 10+ years in B2B software sales. Passionate about building high-performing teams and driving revenue growth.',
  address: {
    street: '123 Business Avenue',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    country: 'United States',
  },
  company: {
    name: 'Lead Management Inc',
    position: 'Sales Director',
    joinedDate: '2020-01-15',
  },
  social: {
    linkedin: 'https://linkedin.com/in/johndoe',
    twitter: 'https://twitter.com/johndoe',
    website: 'https://johndoe.com',
  },
  settings: {
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    twoFactorAuth: true,
  },
  stats: {
    totalLeads: 245,
    convertedLeads: 98,
    activeTasks: 12,
    completedTasks: 156,
  },
};

export const Profile: React.FC = () => {
  const [profile, setProfile] = useState<AdminProfile>(mockProfile);
  const [activeTab, setActiveTab] = useState<'personal' | 'address' | 'security'>('personal');

  const handleUpdateProfile = (data: Partial<AdminProfile>) => {
    setProfile((prev) => ({ ...prev, ...data }));
    console.log('Profile updated:', data);
  };

  const handleUploadPhoto = () => {
    console.log('Upload photo clicked');
    // Implement photo upload logic
  };

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-6">
       
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
        </div>

        <ProfileHeader profile={profile} onUploadPhoto={handleUploadPhoto} />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('personal')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'personal'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Personal Info
              </button>
              <button
                onClick={() => setActiveTab('address')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'address'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Address
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'security'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Security
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'personal' && (
              <PersonalInfo profile={profile} onUpdate={handleUpdateProfile} />
            )}
            {activeTab === 'address' && (
              <AddressInfo profile={profile} onUpdate={handleUpdateProfile} />
            )}
            {activeTab === 'security' && (
              <SecuritySettings profile={profile} onUpdate={handleUpdateProfile} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
