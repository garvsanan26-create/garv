import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card = ({ children, className, onClick }: CardProps) => {
  return (
    <motion.div
      whileHover={onClick ? { y: -4 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={cn(
        'bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden',
        onClick && 'cursor-pointer hover:shadow-md transition-shadow',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const Badge = ({ children, variant = 'default', className }: { children: React.ReactNode, variant?: 'default' | 'veg' | 'non-veg' | 'bestseller' | 'accent', className?: string }) => {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    veg: 'bg-green-100 text-green-800 border border-green-200',
    'non-veg': 'bg-red-100 text-red-800 border border-red-200',
    bestseller: 'bg-amber-100 text-amber-800 border border-amber-200',
    accent: 'bg-red-600 text-white shadow-sm',
  };

  return (
    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight', variants[variant], className)}>
      {children}
    </span>
  );
};
