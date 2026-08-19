import React from 'react';

interface AvatarProps {
  initials: string;
  color: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl',
};

export const Avatar: React.FC<AvatarProps> = ({ initials, color, size = 'md', className = '' }) => {
  return (
    <div
      className={`
        ${sizeClasses[size]}
        rounded-full flex items-center justify-center
        font-sans font-medium tracking-wide select-none flex-shrink-0
        ${className}
      `}
      style={{ backgroundColor: color, color: '#F7F4EE' }}
      aria-label={`Avatar for ${initials}`}
    >
      {initials}
    </div>
  );
};
