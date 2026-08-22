import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageSquare, ExternalLink, ShieldCheck, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Person, ConnectionStatus } from '../../types';
import { Avatar } from '../common/Avatar';
import { SkillTag } from '../common/SkillTag';
import { Button } from '../common/Button';
import { SharedGroundBadge } from '../common/SharedGroundBadge';
import { QuickNotePopover } from './QuickNotePopover';
import { useMemoryNotes } from '../../lib/memoryNotes';

export interface PersonCardProps {
  person: Person;
  connectionStatus?: ConnectionStatus;
  onConnect?: (id: string) => void;
  onViewProfile?: (person: Person) => void;
  index?: number;
}

export const PersonCard: React.FC<PersonCardProps> = ({
  person,
  connectionStatus = 'none',
  onConnect,
  onViewProfile,
  index = 0,
}) => {
  const navigate = useNavigate();
  const { notes, hasNotes } = useMemoryNotes(person.id);

  const handleCardClick = () => {
    if (onViewProfile) {
      onViewProfile(person);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      onClick={handleCardClick}
      className="group relative rounded-[14px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-5 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#0F172A] dark:hover:border-[#F59E0B] transition-all cursor-pointer select-none"
      style={{
        boxShadow:
          '0 1px 3px rgba(15, 23, 42, 0.03), 0 6px 16px -4px rgba(15, 23, 42, 0.05)',
      }}
    >
      <div>
        {/* Top Meta Row */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar
              initials={person.avatar}
              name={person.name}
              size="md"
              isConnected={connectionStatus === 'connected'}
            />
            <div className="min-w-0">
              <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white group-hover:text-[#F59E0B] transition-colors truncate">
                {person.name}
              </h3>
              <p className="font-sans text-xs text-[#475569] dark:text-[#94A3B8] truncate">
                {person.role}
              </p>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B] truncate">
                {person.company}
              </p>
            </div>
          </div>

          {/* Quick Note Memory Stamp Popover */}
          <div onClick={(e) => e.stopPropagation()}>
            <QuickNotePopover
              personId={person.id}
              personName={person.name}
            />
          </div>
        </div>

        {/* Private Memory Stamp Banner (Visible to Author) */}
        {hasNotes && (
          <div className="mb-3.5 p-2 rounded-[8px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 border border-[#FDE68A] dark:border-[#F59E0B]/30 font-mono text-[11px] text-[#92400E] dark:text-[#F59E0B] flex items-center justify-between gap-2 shadow-2xs">
            <div className="flex items-center gap-1.5 truncate">
              <Lock size={12} className="flex-shrink-0 text-[#F59E0B]" />
              <span className="font-bold truncate">Note: {notes[notes.length - 1]}</span>
            </div>
            {notes.length > 1 && (
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#F59E0B]/20 font-bold flex-shrink-0">
                +{notes.length - 1}
              </span>
            )}
          </div>
        )}

        {/* Bio */}
        {person.bio && (
          <p className="font-sans text-xs text-[#334155] dark:text-[#CBD5E1] line-clamp-2 leading-relaxed mb-3.5">
            {person.bio}
          </p>
        )}

        {/* Shared Ground Serendipity Highlight */}
        {person.commonEventsCount && person.commonEventsCount > 1 ? (
          <div className="mb-3.5">
            <SharedGroundBadge
              count={person.commonEventsCount}
              eventTitle={person.commonEvents?.[0] || 'Design Systems Summit'}
            />
          </div>
        ) : null}

        {/* Focus Topics / Skills */}
        {person.skills && person.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {person.skills.slice(0, 3).map((skill) => (
              <SkillTag key={skill} skill={skill} />
            ))}
            {person.skills.length > 3 && (
              <span className="font-mono text-[10px] text-[#94A3B8] dark:text-[#64748B] self-center">
                +{person.skills.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-[#94A3B8] dark:text-[#64748B]">
          In room now
        </span>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {connectionStatus === 'connected' ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/chat/${person.id}`)}
              aria-label={`Message ${person.name}`}
            >
              <MessageSquare size={13} className="text-[#0F172A] dark:text-white" />
              <span>Message</span>
            </Button>
          ) : connectionStatus === 'pending' ? (
            <div className="px-3 py-1 rounded-[6px] bg-[#F1F5F9] dark:bg-[#1A1C23] border border-[#E2E8F0] dark:border-[#23262F] font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              Request Sent
            </div>
          ) : (
            <Button
              variant="accent"
              size="sm"
              onClick={() => onConnect && onConnect(person.id)}
              aria-label={`Connect with ${person.name}`}
            >
              <Sparkles size={13} />
              <span>Reconnect</span>
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
export default PersonCard;
