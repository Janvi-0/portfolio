import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gradient' | 'glass' | 'outline' | 'purple' | 'cyan';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'glass',
  className = ''
}) => {
  const variants = {
    glass: 'bg-slate-900/80 text-slate-300 border border-slate-700/50 hover:border-purple-500/40',
    gradient: 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-blue-200 border border-blue-500/30',
    outline: 'bg-transparent text-slate-400 border border-slate-800',
    purple: 'bg-purple-900/30 text-purple-300 border border-purple-500/30',
    cyan: 'bg-cyan-900/30 text-cyan-300 border border-cyan-500/30'
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
