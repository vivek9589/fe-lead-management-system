import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  variant?: 'default' | 'success' | 'info';
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  variant = 'default' 
}) => {
  const colors = {
    default: 'text-teal-700',
    success: 'text-red-600',
    info: 'text-red-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <p className={`text-5xl font-bold ${colors[variant]}`}>{value}</p>
    </div>
  );
};