import React from 'react';
import { motion } from 'framer-motion';
import type { EventCategory, EventStatus } from '../../types';

interface EventFiltersProps {
  activeStatus: EventStatus | 'all';
  onStatusChange: (status: EventStatus | 'all') => void;
  activeCategory: EventCategory | 'all';
  onCategoryChange: (cat: EventCategory | 'all') => void;
}

const statuses: Array<{ value: EventStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'live', label: 'Live' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past', label: 'Past' },
];

const categories: Array<{ value: EventCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All categories' },
  { value: 'Tech', label: 'Tech' },
  { value: 'Design', label: 'Design' },
  { value: 'AI', label: 'AI' },
  { value: 'Startup', label: 'Startup' },
  { value: 'Open Source', label: 'Open Source' },
  { value: 'Cybersecurity', label: 'Cybersecurity' },
  { value: 'Community', label: 'Community' },
];

export const EventFilters: React.FC<EventFiltersProps> = ({
  activeStatus,
  onStatusChange,
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div className="space-y-4">
      {/* Status tabs */}
      <div className="flex gap-1 bg-[#EFE9DE] p-1 rounded-lg w-fit">
        {statuses.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onStatusChange(value)}
            aria-pressed={activeStatus === value}
            className={`
              relative px-4 py-1.5 rounded-md font-sans text-sm font-medium transition-colors duration-150
              ${activeStatus === value
                ? 'text-[#242321]'
                : 'text-[#7A756D] hover:text-[#55514A]'
              }
            `}
          >
            {activeStatus === value && (
              <motion.span
                layoutId="status-indicator"
                className="absolute inset-0 bg-[#F7F4EE] rounded-md shadow-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2">
        {categories.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onCategoryChange(value)}
            aria-pressed={activeCategory === value}
            className={`
              px-3 py-1 rounded-full font-sans text-xs font-medium border transition-colors duration-150
              ${activeCategory === value
                ? 'bg-[#242321] text-[#F7F4EE] border-[#242321]'
                : 'bg-transparent text-[#55514A] border-[#DDD8CF] hover:border-[#C5BFB4] hover:text-[#242321]'
              }
            `}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
