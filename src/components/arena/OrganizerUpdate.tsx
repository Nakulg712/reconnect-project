import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Bell, Info } from 'lucide-react';
import type { OrganizerUpdate } from '../../types';

interface OrganizerUpdateCardProps {
  update: OrganizerUpdate;
  index?: number;
}

const typeConfig = {
  announcement: {
    icon: Megaphone,
    bg: 'bg-[#F5E8E3]',
    border: 'border-[#E39A7C]/40',
    iconColor: 'text-[#C86B4A]',
    label: 'Announcement',
  },
  reminder: {
    icon: Bell,
    bg: 'bg-[#EBF0E8]',
    border: 'border-[#879B7A]/40',
    iconColor: 'text-[#63735C]',
    label: 'Reminder',
  },
  info: {
    icon: Info,
    bg: 'bg-[#F8F0DE]',
    border: 'border-[#D4A24C]/40',
    iconColor: 'text-[#9B7218]',
    label: 'Update',
  },
};

export const OrganizerUpdateCard: React.FC<OrganizerUpdateCardProps> = ({ update, index = 0 }) => {
  const config = typeConfig[update.type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`flex gap-3 items-start p-3 rounded-lg border ${config.bg} ${config.border}`}
    >
      <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 bg-white/50 ${config.iconColor}`}>
        <Icon size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className={`font-sans text-xs font-semibold uppercase tracking-wide ${config.iconColor}`}>
            {config.label}
          </span>
          <span className="font-sans text-xs text-[#A09890]">{update.timestamp}</span>
        </div>
        <p className="font-sans text-sm text-[#55514A]">{update.content}</p>
      </div>
    </motion.div>
  );
};
