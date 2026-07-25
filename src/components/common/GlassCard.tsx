import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'indigo';
  hoverEffect?: boolean;
  delay?: number;
  id?: string;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glowColor = 'indigo',
  hoverEffect = true,
  delay = 0,
  id,
  onClick
}) => {
  const glowStyles = {
    indigo: 'hover:border-indigo-500/50 hover:shadow-indigo-500/10',
    purple: 'hover:border-purple-500/50 hover:shadow-purple-500/10',
    blue: 'hover:border-blue-500/50 hover:shadow-blue-500/10',
    cyan: 'hover:border-cyan-500/50 hover:shadow-cyan-500/10',
    emerald: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10',
  };

  return (
    <motion.div
      id={id}
      onClick={onClick}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-300 shadow-md dark:shadow-xl bg-white/90 dark:bg-[#111827]/80 border-gray-200 dark:border-gray-800/80 text-slate-900 dark:text-white",
        hoverEffect && `glass-panel-hover ${glowStyles[glowColor]}`,
        className
      )}
    >
      {/* Ambient background glow blob */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      {children}
    </motion.div>
  );
};
