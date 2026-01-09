import React, { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import { COLORS } from '../../../constants/color';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../../hooks';
import type { RootState } from '../../../app/store';
import { authService } from '../../../services/authService';
import homeIcon from '../../../assets/icons/home.png';

interface HeaderProps {
  userName: string;
}

export const Header: React.FC<HeaderProps> = ({ userName }) => {
  const navigate = useNavigate();
  const { user } = useAppSelector((state: RootState) => state.auth);
  const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfilePhoto = async () => {
      if (!user?.id) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const response = await authService.getProfilePhoto(user.id);
        
        if (response.success && response.data) {
          setProfilePhotoUrl(response.data);
        } else {
          setProfilePhotoUrl(null);
        }
      } catch (error) {
        console.error('Error fetching profile photo:', error);
        setProfilePhotoUrl(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfilePhoto();
  }, [user?.id]);

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-lg">
          <img
            src={homeIcon}
            alt="Home"
            className="w-5 h-5 object-contain"
          />
        </div>

        <span className='text-black'>Welcome {userName}!</span>
      </div>

      <div className="flex items-center gap-4">
        <button 
          className={`p-2 ${COLORS.secondary.bgHover} rounded-lg transition-colors`} 
          onClick={() => navigate(`${user?.role === 'ADMIN' ? '/admin/settings/profile' : '/sales/settings/profile'}`)}
        >
          <Settings size={20} className={`${COLORS.secondary.text}`} />
        </button>

        <div
          className="flex items-center gap-3 border-l border-gray-200 pl-4 cursor-pointer"
          onClick={() =>
            navigate(
              user?.role === 'ADMIN'
                ? '/admin/settings/profile'
                : '/sales/settings/profile'
            )
          }
        >
          <div className="relative w-10 h-10">
            {!isLoading && profilePhotoUrl ? (
              <img
                src={profilePhotoUrl}
                alt={userName}
                className="w-10 h-10 rounded-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextElementSibling) {
                    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                  }
                }}
              />
            ) : null}
            
            <div
              className={`w-10 h-10 ${COLORS.primary.bg} rounded-full flex items-center justify-center text-white font-medium ${!isLoading && profilePhotoUrl ? 'hidden' : ''}`}
            >
              {userName.charAt(0).toUpperCase()}
            </div>
            
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
        </div>
      </div>
    </header>
  );
};