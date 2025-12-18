import React from "react";

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative">
        <div className="w-12 h-12 bg-brand-navy rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xl">L</span>
        </div>
        <div className="absolute -right-1 -bottom-1 w-6 h-6 bg-brand-purple rounded flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xs">L</span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold text-brand-navy">
          Lead<span className="text-brand-purple">manage</span>.in
        </span>
        <span className="text-xs text-muted-foreground">Lead Management System</span>
      </div>
    </div>
  );
};