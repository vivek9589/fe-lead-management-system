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

  // 🔑 SMART NUMBER FORMATTER
  const formatValue = (val: string | number) => {
    if (typeof val !== 'number') return val;

    const abs = Math.abs(val);

    if (abs >= 1_000_000_000_000) {
      return `${(val / 1_000_000_000_000).toFixed(2)}T`;
    }
    if (abs >= 1_000_000_000) {
      return `${(val / 1_000_000_000).toFixed(2)}B`;
    }
    if (abs >= 1_000_000) {
      return `${(val / 1_000_000).toFixed(2)}M`;
    }
    if (abs >= 1_000) {
      return `${(val / 1_000).toFixed(1)}K`;
    }

    return val.toString();
  };

  return (
    <div className={`${styles[variant]} rounded-xl shadow-lg p-4`}>
      <h3
        className="
          text-sm font-medium text-white mb-1
          break-words whitespace-normal line-clamp-2
        "
        title={title}
      >
        {title}
      </h3>

      <p
        className="
          text-2xl sm:text-3xl font-bold text-white
          truncate
        "
        title={typeof value === 'number' ? value.toLocaleString() : value}
      >
        {formatValue(value)}
      </p>
    </div>
  );
};
