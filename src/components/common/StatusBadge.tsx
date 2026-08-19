import React from 'react';
import type { EventStatus } from '../../types';

interface StatusBadgeProps {
  status: EventStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  if (status === 'live') {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-sans font-semibold tracking-wide bg-[#C86B4A] text-[#F7F4EE]"
        aria-label="Event is live"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#F7F4EE] live-dot" aria-hidden="true" />
        LIVE
      </span>
    );
  }

  if (status === 'upcoming') {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-sans font-semibold tracking-wide bg-[#EBF0E8] text-[#63735C] border border-[#879B7A]/30"
        aria-label="Event is upcoming"
      >
        UPCOMING
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-sans font-semibold tracking-wide bg-[#EFE9DE] text-[#7A756D] border border-[#DDD8CF]"
      aria-label="Event is past"
    >
      PAST
    </span>
  );
};
