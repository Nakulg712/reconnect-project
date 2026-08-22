import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  MessageSquare,
  Sparkles,
  MapPin,
  Calendar,
  Lock,
  Check,
  Tag,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Person, ConnectionStatus } from '../../types';
import { Avatar } from '../common/Avatar';
import { SkillTag } from '../common/SkillTag';
import { Button } from '../common/Button';
import { QuickNotePopover } from './QuickNotePopover';
import { useMemoryNotes } from '../../lib/memoryNotes';

interface PersonSheetProps {
  person: Person | null;
  isOpen: boolean;
  onClose: () => void;
  onConnect: (id: string) => void;
  connectionStatus?: ConnectionStatus;
  sharedEventTitle?: string;
}

export const PersonSheet: React.FC<PersonSheetProps> = ({
  person,
  isOpen,
  onClose,
  onConnect,
  connectionStatus = 'none',
  sharedEventTitle = 'Design Systems Summit',
}) => {
  const navigate = useNavigate();
  const personId = person?.id || '';
  const { notes, hasNotes } = useMemoryNotes(personId);

  if (!person) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden select-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-over Drawer Panel */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-screen max-w-md bg-white dark:bg-[#111217] border-l border-[#E2E4E9] dark:border-[#23262F] shadow-2xl flex flex-col justify-between"
            >
              {/* Top Header */}
              <div className="p-6 border-b border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-bold">
                  ● Attendee Dossier
                </span>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1A1C23] transition-colors cursor-pointer"
                  aria-label="Close dossier"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Profile Body */}
              <div className="flex-1 overflow-y-auto p-6">
                {/* Avatar & Title */}
                <div className="flex items-center gap-4 mb-6">
                  <Avatar
                    initials={person.avatar}
                    name={person.name}
                    size="xl"
                    isConnected={connectionStatus === 'connected'}
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight truncate">
                      {person.name}
                    </h2>
                    <p className="font-sans text-sm text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                      {person.role}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mt-0.5">
                      {person.company}
                    </p>
                  </div>
                </div>

                {/* Private Memory Stamp Section */}
                <div className="mb-6 p-4 rounded-[14px] bg-[#FFFBEB] dark:bg-[#181A22] border border-[#FDE68A] dark:border-[#F59E0B]/30 shadow-2xs">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#92400E] dark:text-[#F59E0B]">
                      <Lock size={13} className="text-[#F59E0B]" />
                      <span>Private Memory Stamp</span>
                    </div>
                    <QuickNotePopover
                      personId={person.id}
                      personName={person.name}
                      triggerLabel={hasNotes ? 'Edit Notes' : '+ Add Note'}
                    />
                  </div>

                  {hasNotes ? (
                    <div className="space-y-1.5 mt-2.5">
                      {notes.map((n, i) => (
                        <div
                          key={i}
                          className="px-2.5 py-1.5 rounded-[6px] bg-white/80 dark:bg-[#111217] border border-[#FDE68A] dark:border-[#F59E0B]/20 text-xs font-sans text-[#78350F] dark:text-white"
                        >
                          "{n}"
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="font-sans text-xs text-[#92400E]/80 dark:text-[#94A3B8] italic mt-1">
                      No private notes yet. Attach private context to remember what you discussed.
                    </p>
                  )}
                </div>

                {/* Shared Ground Callout */}
                <div className="rounded-[12px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] p-4 mb-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F59E0B] mb-1 flex items-center gap-1">
                    <Sparkles size={12} className="text-[#F59E0B]" /> Shared Room Context
                  </p>
                  <p className="font-sans text-xs text-[#475569] dark:text-[#CBD5E1]">
                    You are both present in <strong>{sharedEventTitle}</strong>.
                  </p>
                </div>

                {/* Bio */}
                {person.bio && (
                  <div className="mb-6">
                    <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2">
                      About & Craft
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      {person.bio}
                    </p>
                  </div>
                )}

                {/* Skills */}
                {person.skills && person.skills.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2">
                      Focus Areas
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {person.skills.map((skill) => (
                        <SkillTag key={skill} skill={skill} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Social Links */}
                <div className="space-y-2 mb-6">
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2">
                    Verified Profiles
                  </h3>
                  {person.linkedin && (
                    <a
                      href={`https://${person.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945] transition-colors"
                    >
                      <span className="font-sans text-xs text-[#0F172A] dark:text-white font-medium">
                        LinkedIn Profile
                      </span>
                      <ExternalLink size={13} className="text-[#94A3B8]" />
                    </a>
                  )}
                  {person.twitter && (
                    <a
                      href={`https://${person.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945] transition-colors"
                    >
                      <span className="font-sans text-xs text-[#0F172A] dark:text-white font-medium">
                        X / Twitter
                      </span>
                      <ExternalLink size={13} className="text-[#94A3B8]" />
                    </a>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 border-t border-[#E2E4E9] dark:border-[#23262F] bg-white dark:bg-[#111217]">
                {connectionStatus === 'connected' ? (
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      onClose();
                      navigate(`/chat/${person.id}`);
                    }}
                  >
                    <MessageSquare size={16} />
                    <span>Open Permanent Message Thread</span>
                  </Button>
                ) : connectionStatus === 'pending' ? (
                  <div className="w-full py-2.5 rounded-[8px] bg-[#F1F5F9] dark:bg-[#1A1C23] border border-[#E2E8F0] dark:border-[#23262F] font-mono text-xs text-center text-[#64748B] dark:text-[#94A3B8]">
                    Connection Request Pending
                  </div>
                ) : (
                  <Button
                    variant="accent"
                    size="lg"
                    className="w-full"
                    onClick={() => onConnect(person.id)}
                  >
                    <Sparkles size={16} />
                    <span>Connect & Stamp Shared Context</span>
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default PersonSheet;
