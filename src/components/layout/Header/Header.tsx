import React from 'react';
import { Settings } from 'lucide-react';
import { COLORS } from '../../../constants/color';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../../hooks';
import type { RootState } from '../../../app/store';
import homeIcon from '../../../assets/icons/home.png';
interface HeaderProps {
  userName: string;
}

export const Header: React.FC<HeaderProps> = ({ userName }) => {
  const navigate = useNavigate();
  const { user } = useAppSelector((state: RootState) => state.auth);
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
        {/* <button className={`p-2 ${COLORS.secondary.bgHover} rounded-lg transition-colors`}>
          <HelpCircle size={20} className={`${COLORS.secondary.text}`} />
        </button> */}
        {/* <button className={`p-2 ${COLORS.secondary.bgHover} rounded-lg transition-colors`}>
          <Mail size={20} className={`${COLORS.secondary.text}`} />
        </button> */}
        <button className={`p-2 ${COLORS.secondary.bgHover} rounded-lg transition-colors`} onClick={() => navigate(`${user?.role === 'ADMIN' ? '/admin/settings/profile' : '/sales/settings/profile'}`)}>
          <Settings size={20} className={`${COLORS.secondary.text}`} />
        </button>
        
        <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
          <div className={`w-10 h-10 ${COLORS.primary.bg} rounded-full flex items-center justify-center text-white font-medium relative`}>
            {userName.charAt(0).toUpperCase()}
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
        </div>
      </div>
    </header>
  );
};