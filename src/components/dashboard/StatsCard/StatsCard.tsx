import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  variant?: 'default' | 'success' | 'info' | 'teal';
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value,
  variant = 'default' 
}) => {
  const styles = {
    default: 'bg-gradient-to-br from-blue-500 to-blue-600',
    success: 'bg-gradient-to-br from-blue-700 to-blue-800',
    info: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
    teal: 'bg-gradient-to-br from-teal-500 to-emerald-500',
  };

  return (
    <div className={`${styles[variant]} rounded-xl shadow-lg p-4`}>
      <h3 className="text-sm font-medium text-white mb-1">{title}</h3>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
};