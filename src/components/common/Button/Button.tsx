import React from 'react';
import { COLORS } from '../../../constants/color';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick,
  className = ''
}) => {
  const baseStyles = 'px-6 py-2.5 rounded-lg font-medium transition-colors';
  
  const variants = {
    primary: `${COLORS.primary.bg} text-white ${COLORS.primary.bgHover} shadow-sm`,
    secondary: `${COLORS.secondary.bg} ${COLORS.secondary.text} hover:bg-gray-200`,
    ghost: `${COLORS.secondary.text} ${COLORS.primary.textHover}`
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
