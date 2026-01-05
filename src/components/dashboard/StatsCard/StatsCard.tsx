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
    default: 'text-orange-500',
    success: 'text-green-600',
    info: 'text-blue-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="text-sm font-medium text-black mb-2">{title}</h3>
      <p className={`text-3xl font-bold ${colors[variant]}`}>{value}</p>
    </div>
  );
};