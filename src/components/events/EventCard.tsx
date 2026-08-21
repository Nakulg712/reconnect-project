import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Event } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { Avatar } from '../common/Avatar';
import { ShaderHeader } from '../ui/ShaderHeader';
import { mockPeople } from '../../data/mockPeople';

interface EventCardProps {
  event: Event;
  index?: number;
}

export const EventCard: React.FC<EventCardProps> = ({ event, index = 0 }) => {
  const navigate = useNavigate();
  const attendees = mockPeople.filter((p) => p.eventIds.includes(event.id)).slice(0, 4);

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.2) }}
      whileHover={{ y: -5 }}
      onClick={() => navigate(`/events/${event.id}`)}
      className="group cursor-pointer rounded-[16px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] overflow-hidden select-none transition-all duration-200 shadow-xs hover:shadow-xl hover:border-[#CBD0D8] dark:hover:border-[#F59E0B]/40"
      style={{
        boxShadow:
          '0 1px 3px rgba(15, 23, 42, 0.03), 0 6px 16px -4px rgba(15, 23, 42, 0.05)',
      }}
      aria-label={`View event: ${event.title}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') navigate(`/events/${event.id}`);
      }}
    >
      {/* ── Animated WebGL Shader Header Banner ──────────────────────── */}
      <div className="relative h-28 p-4 flex flex-col justify-between overflow-hidden bg-[#0B0B0E]">
        {/* Animated WebGL Shader Canvas */}
        <ShaderHeader category={event.category} />

        {/* Subtle Frosted Vignette for Depth & Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between">
          <StatusBadge status={event.status} size="sm" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-white bg-black/40 backdrop-blur-xs px-2.5 py-0.5 rounded-[4px] font-bold border border-white/10">
            {event.category}
          </span>
        </div>

        {/* Time & Attendance */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-white/95 font-medium drop-shadow-xs">
          <span>{event.startTime || event.time}</span>
          <span className="bg-black/30 backdrop-blur-xs px-2 py-0.5 rounded-[4px] border border-white/10 text-[10px]">
            {event.attendeeCount} present
          </span>
        </div>
      </div>

      {/* ── Card Body with Full Dark & Light Mode Theme Support ──────── */}
      <div className="p-4 bg-white dark:bg-[#111217]">
        <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white leading-snug mb-3 group-hover:text-[#F59E0B] transition-colors line-clamp-2">
          {event.title}
        </h3>

        <div className="space-y-1.5 mb-4 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-[#F59E0B] flex-shrink-0" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={13} className="text-[#F59E0B] flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        {/* Footer: Attendees + Enter Cue */}
        <div className="flex items-center justify-between pt-3 border-t border-[#E2E4E9] dark:border-[#23262F]">
          <div className="flex items-center">
            <div className="flex -space-x-1.5">
              {attendees.map((person) => (
                <Avatar
                  key={person.id}
                  initials={person.avatar}
                  name={person.name}
                  size="xs"
                  className="ring-2 ring-white dark:ring-[#111217]"
                />
              ))}
            </div>
            <div className="flex items-center gap-1 ml-2.5 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              <Users size={12} />
              <span>{event.attendeeCount}</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#F59E0B] group-hover:translate-x-0.5 transition-all">
            Enter Room <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </motion.article>
  );
};
