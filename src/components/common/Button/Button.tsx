import React from 'react';
import { COLORS } from '../../../constants/color';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '',
  type = 'button', 
  ...props
}) => {
  const baseStyles = 'px-6 py-2.5 rounded-lg font-medium transition-colors';
  
  const variants = {
    primary: `${COLORS.primary.bg} text-white ${COLORS.primary.bgHover} shadow-sm`,
    secondary: `${COLORS.secondary.bg} ${COLORS.secondary.text} hover:bg-gray-200`,
    ghost: `${COLORS.secondary.text} ${COLORS.primary.textHover}`
  };

  return (
    <button 
      type={type} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};