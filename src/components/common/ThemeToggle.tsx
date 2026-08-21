import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  size?: 'sm' | 'md';
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  size = 'md',
  className = '',
  showLabel = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      onClick={toggleTheme}
      className={[
        'inline-flex items-center justify-center transition-all cursor-pointer select-none rounded-[8px]',
        'border border-[#E2E4E9] dark:border-[#23262F]',
        'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F8FAFC]',
        'hover:bg-[#F8FAFC] dark:hover:bg-[#242731] hover:border-[#CBD5E1] dark:hover:border-[#353945]',
        'shadow-2xs',
        size === 'sm' ? 'w-8 h-8 p-0' : showLabel ? 'px-3 py-1.5 gap-2 text-xs' : 'w-9 h-9 p-0',
        className,
      ].join(' ')}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Moon size={14} className="text-[#F59E0B]" />
        ) : (
          <Sun size={14} className="text-[#F59E0B]" />
        )}
      </div>
      {showLabel && (
        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
      )}
    </motion.button>
  );
};
