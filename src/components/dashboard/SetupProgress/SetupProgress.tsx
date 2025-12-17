import React from 'react';
import { COLORS } from '../../../constants/color';

interface SetupProgressProps {
  completedSteps: number;
  totalSteps: number;
}

export const SetupProgress: React.FC<SetupProgressProps> = ({ 
  completedSteps, 
  totalSteps 
}) => {
  // const percentage = Math.round((completedSteps / totalSteps) * 100);
  const percentage = 50;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Setup Progress</h2>
          <p className={`text-sm ${COLORS.secondary.text}`}>{completedSteps} of {totalSteps} steps completed</p>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${COLORS.primary.text}`}>{percentage}%</div>
          <div className={`text-sm ${COLORS.secondary.text}`}>Complete</div>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className="bg-gradient-to-r from-indigo-600 to-blue-500 h-3 rounded-full transition-all duration-500" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};