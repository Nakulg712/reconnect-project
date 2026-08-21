import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Calendar, MapPin, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Connection } from '../../types';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { QuickNotePopover } from '../people/QuickNotePopover';
import { getPersonById } from '../../data/mockPeople';

interface ConnectionCardProps {
  connection: Connection;
  index?: number;
}

export const ConnectionCard: React.FC<ConnectionCardProps> = ({ connection, index = 0 }) => {
  const navigate = useNavigate();
  const person = getPersonById(connection.personId);

  if (!person) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 p-4 sm:p-5 rounded-[14px] bg-white border border-[#E2E4E9] shadow-xs hover:border-[#0F172A] hover:shadow-sm transition-all select-none group"
      style={{
        boxShadow:
          '0 1px 3px rgba(15, 23, 42, 0.03), inset 0 1px 0 rgba(255, 255, 255, 1)',
      }}
    >
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <Avatar
          initials={person.avatar}
          name={person.name}
          size="md"
          isConnected={connection.status === 'connected'}
        />

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-[15px] font-bold text-[#0F172A] group-hover:text-[#F59E0B] transition-colors truncate">
              {person.name}
            </h3>
            <span className="font-mono text-[10px] text-[#94A3B8] bg-[#F1F5F9] border border-[#E2E8F0] px-2 py-0.5 rounded-[4px]">
              {connection.connectedAt}
            </span>
          </div>

          <p className="font-sans text-xs text-[#475569] truncate mt-0.5">
            {person.role} · {person.company}
          </p>

          {/* Event Context Anchor */}
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#F59E0B] mt-1 font-medium">
            <MapPin size={12} className="text-[#F59E0B]" />
            <span>Met at {connection.metAtEventTitle}</span>
          </div>

          {connection.lastMessage && (
            <p className="font-sans text-xs text-[#64748B] italic mt-0.5 truncate max-w-md">
              "{connection.lastMessage}"
            </p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 self-end sm:self-center">
        <QuickNotePopover
          personName={person.name}
          onSaveNote={(n) => console.log(`Note for ${person.name}: ${n}`)}
        />

        {connection.status === 'connected' ? (
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate(`/chat/${connection.personId}`)}
            aria-label={`Message ${person.name}`}
          >
            <MessageSquare size={13} />
            <span>Message</span>
          </Button>
        ) : (
          <div className="px-3 py-1 rounded-[6px] bg-[#F1F5F9] border border-[#E2E8F0] font-mono text-xs text-[#64748B]">
            Pending
          </div>
        )}
      </div>
    </motion.div>
  );
};
