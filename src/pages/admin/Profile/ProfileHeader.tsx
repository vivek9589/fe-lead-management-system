
import React from 'react';
import { Camera, Mail, Phone, MapPin } from 'lucide-react';
import { Badge } from '../../../components/common/Badge';
import type { AdminProfile } from '../../../types/profile';

interface ProfileHeaderProps {
  profile: AdminProfile;
  onUploadPhoto: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile, onUploadPhoto }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
 
      <div className="relative bg-gradient-to-r from-indigo-600 to-blue-500 px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
         
          <div className="flex items-center gap-6">
          
            <div className="relative flex-shrink-0">
              <div className="w-32 h-32 rounded-full bg-indigo-100 flex items-center justify-center text-5xl font-bold text-indigo-600 border-4 border-white shadow-lg">
                {profile.avatar ? (
                  <img 
                    src={profile.avatar} 
                    alt={`${profile.firstName} ${profile.lastName}`}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <span>
                    {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
                  </span>
                )}
              </div>
              <button
                onClick={onUploadPhoto}
                className="absolute bottom-0 right-0 bg-indigo-700 text-white p-3 rounded-full hover:bg-indigo-800 transition-colors shadow-lg"
              >
                <Camera size={20} />
              </button>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="text-indigo-100 text-xl">{profile.company.position}</p>
            </div>
          </div>

          <div className="mt-4 sm:mt-0">
            <Badge variant="primary">{profile.role}</Badge>
          </div>
        </div>
      </div>

      <div className="px-8 pt-6 pb-4">
       
        <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <Mail size={18} className="text-gray-400" />
            <span>{profile.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={18} className="text-gray-400" />
            <span>{profile.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-gray-400" />
            <span>{profile.address.city}, {profile.address.state}</span>
          </div>
        </div>

        
        {profile.bio && (
          <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
        )}
      </div>

      <div className="border-t border-gray-200">
        <div className="grid grid-cols-2 sm:grid-cols-4">
          <div className="text-center py-6 border-r border-gray-200">
            <p className="text-4xl font-bold text-indigo-600">{profile.stats.totalLeads}</p>
            <p className="text-sm text-gray-600 mt-2">Total Leads</p>
          </div>
          <div className="text-center py-6 border-r border-gray-200">
            <p className="text-4xl font-bold text-green-600">{profile.stats.convertedLeads}</p>
            <p className="text-sm text-gray-600 mt-2">Converted</p>
          </div>
          <div className="text-center py-6 border-r border-gray-200">
            <p className="text-4xl font-bold text-blue-600">{profile.stats.activeTasks}</p>
            <p className="text-sm text-gray-600 mt-2">Active Tasks</p>
          </div>
          <div className="text-center py-6">
            <p className="text-4xl font-bold text-gray-600">{profile.stats.completedTasks}</p>
            <p className="text-sm text-gray-600 mt-2">Completed</p>
          </div>
        </div>
      </div>
    </div>
  );
};