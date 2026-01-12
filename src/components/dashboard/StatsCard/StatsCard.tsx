import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  variant?: 'default' | 'success' | 'info' | 'teal';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  variant = 'default',
}) => {
  const styles = {
    default: 'bg-gradient-to-br from-blue-500 to-blue-600',
    success: 'bg-gradient-to-br from-blue-700 to-blue-800',
    info: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
    teal: 'bg-gradient-to-br from-teal-500 to-emerald-500',
  };

  return (
    <div
      className={`
        ${styles[variant]}
        rounded-xl shadow-lg p-4
        h-full
        overflow-hidden
      `}
    >
      {/* Title */}
      <h3
        className="
          text-sm font-medium text-white mb-1
          break-words
          whitespace-normal
          line-clamp-2
        "
        title={title}
      >
        {title}
      </h3>

      {/* Value */}
      <p
        className="
          font-bold text-white
          text-xl sm:text-2xl lg:text-3xl
          truncate
          break-all
        "
        title={String(value)}
      >
        {value}
      </p>
    </div>
  );
};
