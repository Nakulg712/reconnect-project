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
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Person, ConnectionStatus } from '../../types';
import { Avatar } from '../common/Avatar';
import { SkillTag } from '../common/SkillTag';
import { Button } from '../common/Button';
import { QuickNotePopover } from './QuickNotePopover';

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

  if (!person) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with dark frosted blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0B0E]/60 backdrop-blur-xs z-50 select-none"
          />

          {/* Slide-over Drawer / Sheet */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-[#111217] border-l border-[#E2E4E9] dark:border-[#23262F] z-50 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto select-none shadow-2xl"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E2E4E9] dark:border-[#23262F]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-bold">
                  ● Attendee Dossier
                </span>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1A1C23] transition-colors cursor-pointer"
                  aria-label="Close dossier"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Profile Card */}
              <div className="flex items-start gap-4 mb-6">
                <Avatar
                  initials={person.avatar}
                  name={person.name}
                  size="xl"
                  isConnected={connectionStatus === 'connected'}
                />
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white leading-tight">
                    {person.name}
                  </h2>
                  <p className="font-sans text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
                    {person.role}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mt-0.5">
                    {person.company}
                  </p>
                </div>
              </div>

              {/* Memory Note Trigger */}
              <div className="mb-6">
                <QuickNotePopover
                  personName={person.name}
                  onSaveNote={(n) => console.log(`Note for ${person.name}: ${n}`)}
                />
              </div>

              {/* Shared Ground Callout */}
              <div className="rounded-[12px] bg-[#FFFBEB] dark:bg-[#181A22] border border-[#F59E0B]/30 p-4 mb-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F59E0B] mb-1 flex items-center gap-1">
                  <Sparkles size={12} className="text-[#F59E0B]" /> Shared Room Context
                </p>
                <p className="font-sans text-xs text-[#92400E] dark:text-[#CBD5E1]">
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
                    rel="noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-mono text-xs text-[#475569] dark:text-[#CBD5E1] hover:border-[#0F172A] dark:hover:border-[#F59E0B] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink size={12} className="text-[#94A3B8]" />
                  </a>
                )}
                {person.github && (
                  <a
                    href={`https://${person.github}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-mono text-xs text-[#475569] dark:text-[#CBD5E1] hover:border-[#0F172A] dark:hover:border-[#F59E0B] transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink size={12} className="text-[#94A3B8]" />
                  </a>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E2E4E9] dark:border-[#23262F]">
              {connectionStatus === 'connected' ? (
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    onClose();
                    navigate(`/chat/${person.id}`);
                  }}
                >
                  <MessageSquare size={15} />
                  <span>Open Direct Context Thread</span>
                </Button>
              ) : connectionStatus === 'pending' ? (
                <div className="py-3 rounded-[8px] bg-[#F1F5F9] dark:bg-[#1A1C23] border border-[#E2E8F0] dark:border-[#23262F] font-mono text-xs text-[#64748B] dark:text-[#94A3B8] text-center font-bold">
                  Connection Request Pending
                </div>
              ) : (
                <Button
                  variant="accent"
                  size="lg"
                  fullWidth
                  onClick={() => onConnect(person.id)}
                >
                  <Sparkles size={15} />
                  <span>Reconnect with {person.name.split(' ')[0]}</span>
                </Button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
