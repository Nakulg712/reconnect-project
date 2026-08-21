import React from 'react';
import type { EventStatus } from '../../types';

interface StatusBadgeProps {
  status: EventStatus;
  size?: 'sm' | 'md';
  className?: string;
}

const baseStyles = {
  sm: 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] font-mono text-[10px] font-semibold tracking-wider uppercase border',
  md: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] font-mono text-[11px] font-semibold tracking-wider uppercase border',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', className = '' }) => {
  const sizeCls = baseStyles[size];

  if (status === 'live') {
    return (
      <span
        className={`${sizeCls} bg-[#FFFBEB] text-[#B45309] border-[#F59E0B]/40 shadow-xs ${className}`}
        aria-label="Event is live now"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
        </span>
        Live Room
      </span>
    );
  }

  if (status === 'upcoming') {
    return (
      <span
        className={`${sizeCls} bg-white text-[#475569] border-[#E2E4E9] shadow-2xs ${className}`}
        aria-label="Event is upcoming"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8]" />
        Upcoming
      </span>
    );
  }

  return (
    <span
      className={`${sizeCls} bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0] ${className}`}
      aria-label="Event has ended"
    >
      Past Event
    </span>
  );
};
