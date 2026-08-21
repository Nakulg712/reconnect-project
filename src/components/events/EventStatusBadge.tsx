import React from 'react';
import type { EventStatus } from '../../types';
import { cn } from '../../lib/utils';

interface EventStatusBadgeProps {
  status: EventStatus;
  className?: string;
}

const statusConfig = {
  live: { label: 'Live', dot: true, cls: 'bg-[#FEF6EA] text-[#944F07] border border-[#E5851E]/40' },
  upcoming: { label: 'Upcoming', dot: false, cls: 'bg-[#FAF9F5] text-[#4A4742] border border-[#E5E1DA]' },
  past: { label: 'Past', dot: false, cls: 'bg-[#EFECE4] text-[#78756F] border border-[#E5E1DA]' },
};

export function EventStatusBadge({ status, className }: EventStatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] font-mono text-[10px] uppercase tracking-wider',
        config.cls,
        className
      )}
      aria-label={`Event status: ${config.label}`}
    >
      {config.dot && (
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#E5851E] live-beacon"
          aria-hidden="true"
        />
      )}
      {config.label}
    </span>
  );
}
