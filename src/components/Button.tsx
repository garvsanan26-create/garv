import React from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-red-600 text-white hover:bg-red-700 shadow-md active:scale-95 transition-all',
      secondary: 'bg-orange-500 text-white hover:bg-orange-600 shadow-md active:scale-95 transition-all',
      outline: 'border-2 border-red-600 text-red-600 hover:bg-red-50 active:scale-95 transition-all',
      ghost: 'text-gray-600 hover:bg-gray-100 active:scale-95 transition-all',
      accent: 'bg-amber-500 text-black font-bold hover:bg-amber-600 shadow-md active:scale-95 transition-all',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm rounded-lg',
      md: 'px-4 py-2 rounded-xl font-medium',
      lg: 'px-6 py-3 text-lg rounded-2xl font-bold',
      icon: 'p-2 rounded-full',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
