import React from 'react';
import { Camera, Mail, Phone, Briefcase, MapPin } from 'lucide-react';
import type { AdminProfile } from '../../../types/profile';

interface ProfileHeaderProps {
  profile: AdminProfile;
  onUploadPhoto: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile, onUploadPhoto }) => {
  const getInitials = () => {
    const firstInitial = profile.firstName?.charAt(0) ?? '';
    const lastInitial = profile.lastName?.charAt(0) ?? '';
  
    const initials = `${firstInitial}${lastInitial}`.toUpperCase();
  
    return initials || 'U';
  };
  

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };


const formatPhoneNumber = (phoneNumber: string): string => {
  if (!phoneNumber) return '';

  // Match: +countryCode + optional spaces + 10 digit number
  const match = phoneNumber.match(/^(\+\d{1,4})\s*(\d{10})$/);

  if (!match) return phoneNumber; // fallback if invalid format

  const [, countryCode, mobile] = match;

  return `(${countryCode}) ${mobile}`;
};



  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
  
      <div className="h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-4"></div>

      <div className="px-6 pb-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-16">
          {/* Avatar */}
          <div className="flex items-end gap-1">
            <div className="relative">
              {profile.avatar && profile.avatar !== '' ? (
                <img
                  src={profile.avatar}
                  alt={`${profile.firstName} ${profile.lastName}`}
                  className="w-32 h-32 rounded-xl border-4 border-white shadow-lg object-cover"
                  onError={(e) => {
                    // Fallback to initials if image fails to load
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fallback = parent.querySelector('.avatar-fallback');
                      if (fallback) {
                        (fallback as HTMLElement).style.display = 'flex';
                      }
                    }
                  }}
                />
              ) : null}
              
              <div 
                className={`avatar-fallback w-32 h-32 rounded-xl border-4 border-white shadow-lg bg-indigo-600 items-center justify-center ${
                  profile.avatar && profile.avatar !== '' ? 'hidden' : 'flex'
                }`}
              >
                <span className="text-4xl font-bold text-white">{getInitials()}</span>
              </div>
              
              <button
                onClick={onUploadPhoto}
                className="absolute bottom-2 right-2 p-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
              >
                <Camera size={16} className="text-gray-700" />
              </button>
            </div>

            <div className="mb-2">
              <h2 className="text-2xl font-bold text-gray-900">
                {profile.firstName} {profile.lastName}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  profile.role === 'Admin' 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {profile.role}
                </span>
                {profile.isActive && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    Active
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {/* Email */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Mail size={18} className="text-indigo-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 font-medium">Email</p>
              <p className="text-sm text-gray-900 truncate">{profile.email}</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-green-100 rounded-lg">
              <Phone size={18} className="text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 font-medium">Phone</p>
              <p className="text-sm text-gray-900 truncate">{formatPhoneNumber(profile.phone)}</p>
            </div>
          </div>

          {/* Department */}
          {profile.role && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Briefcase size={18} className="text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Role</p>
                <p className="text-sm text-gray-900 truncate">{profile.role}</p>
              </div>
            </div>
          )}

          {/* Position */}
          {profile.dateOfBirth && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Briefcase size={18} className="text-orange-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Date of Birth</p>
                <p className="text-sm text-gray-900 truncate">{profile.dateOfBirth}</p>
              </div>
            </div>
          )}

          {/* Location */}
          {profile.address?.city && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-red-100 rounded-lg">
                <MapPin size={18} className="text-red-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Location</p>
                <p className="text-sm text-gray-900 truncate">
                  {profile.address.city}{profile.address.country ? `, ${profile.address.country}` : ''}
                </p>
              </div>
            </div>
          )}

          
          {/* {profile.createdAt && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar size={18} className="text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Member Since</p>
                <p className="text-sm text-gray-900 truncate">{formatDate(profile.createdAt)}</p>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};