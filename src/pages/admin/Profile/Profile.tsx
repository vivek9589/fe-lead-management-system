import React, { useState, useEffect, useRef } from 'react';
import { User as UserIcon, MapPin, Briefcase, Globe, Loader2 } from 'lucide-react';
import { ProfileHeader } from './ProfileHeader';
import { PersonalInfo } from './PersonalInfo';
import { AddressInfo } from './AddressInfo';
import { CompanyInfo } from './CompanyInfo';
import { SocialLinks } from './SocialLinks';
import { profileService } from '../../../services/profileService';
import { toast } from 'sonner';
import type { AdminProfile } from '../../../types/profile';
import type { RootState } from '../../../app/store';
import { useAppSelector } from '../../../hooks';


export const Profile: React.FC = () => {
  const { user } = useAppSelector((state: RootState) => state.auth);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'personal' | 'address' | 'company' | 'social'>('personal');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const getUserId = (): string | null => {
    if (user?.id) {
      return String(user.id);
    }
    return localStorage.getItem('userId');
  };
  const fetchUserProfile = async () => {
    setIsLoading(true);
    try {
      const userId = getUserId();
      
      if (!userId) {
        toast.error('User ID not found. Please login again.');
        setIsLoading(false);
        return;
      }
     
      const response = await profileService.getUserDetails(userId);

      if (response.success && response.data) {
        const apiData = response.data;
        
        
        const transformedProfile: AdminProfile = {
          id: apiData.id,
          firstName: apiData.firstName,
          lastName: apiData.lastName,
          countryCode: apiData.countryCode,
          email: apiData.email,
          phone: apiData.phone,
          role: apiData.role === 'ADMIN' ? 'Admin' : 'Sales User',
          dateOfBirth: apiData.dob || '',
          avatar: apiData.avatar,
          address: apiData.address || {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: '',
          },
          company: apiData.company || {
            name: '',
            position: '',
            joinedDate: '',
            department: '',
          },
          social: apiData.social || {
            linkedin: '',
            twitter: '',
            website: '',
          },
          isActive: apiData.isActive,
          createdAt: apiData.createdAt,
        };

        setProfile(transformedProfile);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProfile = async (data: Partial<AdminProfile>) => {
    try {
      const userId = profile?.id || '44';
      await profileService.updateUserProfile(userId, data);
      
      setProfile((prev) => prev ? { ...prev, ...data } : null);
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    }
  };

  const handleUploadPhoto = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !user?.id) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be under 5MB');
      return;
    }
    setIsUploading(true);
    try {
      const result = await profileService.uploadProfileImage(
        user.id.toString(),
        file
      );

      setProfile(prev => prev ? { ...prev, avatar: `${result.imageUrl}?v=${Date.now()}` } : prev);
      toast.success('Profile image updated');
      fetchUserProfile();
    } catch (err) {
      toast.error('Upload failed');
    } finally {
      setIsUploading(false);
      e.target.value = ''; // reset input
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-600">Failed to load profile</p>
          <button
            onClick={fetchUserProfile}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    
  <div className="p-4 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          
          <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
        </div> 

        <ProfileHeader profile={profile} onUploadPhoto={handleUploadPhoto} isUploading={isUploading} />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('personal')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === 'personal'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                <div className="p-2 bg-blue-100 rounded-lg">
                  <UserIcon size={16} className="text-blue-600" />
                </div>

                Personal Info
              </button>
              <button
                onClick={() => setActiveTab('address')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === 'address'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                <div className="p-2 bg-red-100 rounded-lg">
                  <MapPin size={16} className="text-red-600" />
                </div>
                Address
              </button>
              <button
                onClick={() => setActiveTab('company')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === 'company'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Briefcase size={16} className="text-purple-600" />
                </div>
                Company
              </button>
              <button
                onClick={() => setActiveTab('social')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === 'social'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Globe size={16} className="text-blue-600" />
                </div>
                {/* <Globe size={16} /> */}
                Social Links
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
            {activeTab === 'company' && (
              <CompanyInfo profile={profile} onUpdate={handleUpdateProfile} />
            )}
            {activeTab === 'social' && (
              <SocialLinks profile={profile} onUpdate={handleUpdateProfile} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
