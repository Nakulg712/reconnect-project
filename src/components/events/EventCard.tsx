import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Event } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { Avatar } from '../common/Avatar';
import { mockPeople } from '../../data/mockPeople';

interface EventCardProps {
  event: Event;
  index?: number;
}

const patternStyles: Record<string, string> = {
  terracotta: 'bg-[#C86B4A]',
  sage: 'bg-[#879B7A]',
  mustard: 'bg-[#D4A24C]',
  lavender: 'bg-[#A9A3B8]',
  moss: 'bg-[#63735C]',
  graphite: 'bg-[#55514A]',
  coral: 'bg-[#E39A7C]',
};

export const EventCard: React.FC<EventCardProps> = ({ event, index = 0 }) => {
  const navigate = useNavigate();
  const attendees = mockPeople.filter((p) => p.eventIds.includes(event.id)).slice(0, 4);

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -3 }}
      onClick={() => navigate(`/events/${event.id}`)}
      className="group cursor-pointer bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl overflow-hidden hover:border-[#C5BFB4] hover:shadow-[0_8px_24px_-4px_rgba(36,35,33,0.1)] transition-all duration-200"
      aria-label={`View event: ${event.title}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/events/${event.id}`); }}
    >
      {/* Cover */}
      <div
        className={`relative h-36 ${patternStyles[event.coverPattern] || 'bg-[#879B7A]'} overflow-hidden`}
      >
        {/* Subtle texture pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, rgba(247,244,238,0.4) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(247,244,238,0.3) 0%, transparent 40%)`,
          }}
        />
        {/* Status badge */}
        <div className="absolute top-3 left-3">
          <StatusBadge status={event.status} />
        </div>
        {/* Category */}
        <div className="absolute bottom-3 right-3">
          <span className="font-sans text-xs font-medium text-white/80 bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded">
            {event.category}
          </span>
        </div>
        {/* Private indicator */}
        {event.isPrivate && (
          <div className="absolute top-3 right-3">
            <span className="font-sans text-xs font-medium text-white/80 bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded">
              Private
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif text-[#242321] text-lg leading-snug mb-3 group-hover:text-[#C86B4A] transition-colors">
          {event.title}
        </h3>

        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-[#7A756D]">
            <Calendar size={13} strokeWidth={1.5} className="flex-shrink-0" />
            <span className="font-sans text-xs">{event.date} · {event.startTime}</span>
          </div>
          <div className="flex items-center gap-2 text-[#7A756D]">
            <MapPin size={13} strokeWidth={1.5} className="flex-shrink-0" />
            <span className="font-sans text-xs truncate">{event.location}</span>
          </div>
        </div>

        {/* Attendees */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {attendees.map((person) => (
                <Avatar
                  key={person.id}
                  initials={person.avatar}
                  color={person.avatarColor}
                  size="xs"
                  className="ring-2 ring-[#F7F4EE]"
                />
              ))}
            </div>
            <div className="flex items-center gap-1 ml-2.5 text-[#7A756D]">
              <Users size={12} strokeWidth={1.5} />
              <span className="font-sans text-xs">{event.attendeeCount}</span>
            </div>
          </div>
          <span className="font-sans text-xs text-[#C86B4A] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Enter →
          </span>
        </div>
      </div>
    </motion.article>
  );
};
