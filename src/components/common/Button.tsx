import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'terracotta' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles = {
  primary: 'bg-[#242321] text-[#F7F4EE] hover:bg-[#3a3834] border border-[#242321]',
  terracotta: 'bg-[#C86B4A] text-[#F7F4EE] hover:bg-[#b55e3e] border border-[#C86B4A]',
  secondary: 'bg-[#EFE9DE] text-[#242321] hover:bg-[#E5DDD0] border border-[#DDD8CF]',
  ghost: 'bg-transparent text-[#55514A] hover:bg-[#EFE9DE] border border-transparent',
  outline: 'bg-transparent text-[#242321] hover:bg-[#F7F4EE] border border-[#DDD8CF] hover:border-[#C5BFB4]',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  className = '',
  ...props
}) => {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`
        inline-flex items-center justify-center gap-2
        font-sans font-medium rounded-md
        transition-colors duration-150
        cursor-pointer select-none
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
};
