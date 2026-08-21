import React from 'react';
import { motion } from 'framer-motion';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'emerald' | 'stamp' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0F172A] text-white hover:bg-[#1E293B] active:bg-[#020617] border border-[#0F172A] shadow-sm hover:shadow',
  accent:
    'bg-[#F59E0B] text-[#0B0B0E] hover:bg-[#D97706] active:bg-[#B45309] font-semibold border border-[#D97706]/40 shadow-sm hover:shadow-[0_0_16px_rgba(245,158,11,0.35)]',
  secondary:
    'bg-white text-[#0F172A] hover:bg-[#F8FAFC] active:bg-[#F1F5F9] border border-[#E2E4E9] shadow-xs hover:border-[#CBD5E1]',
  emerald:
    'bg-[#10B981] text-white hover:bg-[#059669] active:bg-[#047857] border border-[#059669]/40 shadow-sm',
  stamp:
    'bg-[#F1F5F9] text-[#0F172A] font-mono uppercase tracking-wider text-xs hover:bg-[#E2E8F0] border border-[#CBD5E1]',
  ghost:
    'bg-transparent text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] border border-transparent',
  danger:
    'bg-[#EF4444] text-white hover:bg-[#DC2626] active:bg-[#B91C1C] border border-transparent shadow-sm',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3.5 text-[12.5px] font-medium gap-1.5 rounded-[6px]',
  md: 'h-10 px-4 text-[13.5px] font-semibold gap-2 rounded-[8px]',
  lg: 'h-12 px-6 text-[15px] font-semibold gap-2.5 rounded-[10px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled,
  children,
  className = '',
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      whileTap={{ scale: isDisabled ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      disabled={isDisabled}
      className={[
        'inline-flex items-center justify-center',
        'font-sans transition-all duration-150',
        'cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]/50',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? 'w-full' : '',
        className,
      ].filter(Boolean).join(' ')}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {loading ? (
        <span
          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
          aria-label="Loading"
        />
      ) : (
        children
      )}
    </motion.button>
  );
};
