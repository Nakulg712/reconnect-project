import React from 'react';
import { EventStatus } from '../../types';
import { cn } from '../../lib/utils';

interface EventStatusBadgeProps {
  status: EventStatus;
  className?: string;
}

const statusConfig = {
  live: { label: 'Live', dot: true, cls: 'bg-[#C86B4A]/10 text-[#C86B4A] border border-[#C86B4A]/20' },
  upcoming: { label: 'Upcoming', dot: false, cls: 'bg-[#879B7A]/10 text-[#63735C] border border-[#879B7A]/20' },
  past: { label: 'Past', dot: false, cls: 'bg-[#EFE9DE] text-[#55514A] border border-[#D4CFC6]' },
};

export function EventStatusBadge({ status, className }: EventStatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-sans font-semibold tracking-wider uppercase',
        config.cls,
        className
      )}
      aria-label={`Event status: ${config.label}`}
    >
      {config.dot && (
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#C86B4A] live-dot"
          aria-hidden="true"
        />
      )}
      {config.label}
    </span>
  );
}
