import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Check, Clock, MessageSquare, Sparkles } from 'lucide-react';
import type { Person } from '../../types';
import { Modal } from '../common/Modal';
import { Avatar } from '../common/Avatar';
import { SkillTag } from '../common/SkillTag';
import { Button } from '../common/Button';
import { mockEvents } from '../../data/mockEvents';

interface PersonModalProps {
  person: Person | null;
  isOpen: boolean;
  onClose: () => void;
  onConnect: (id: string) => void;
}

export const PersonModal: React.FC<PersonModalProps> = ({
  person,
  isOpen,
  onClose,
  onConnect,
}) => {
  if (!person) return null;

  const status = person.connectionStatus ?? 'none';
  const sharedEvents = mockEvents.filter((e) => person.eventIds.includes(e.id));

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="md">
      <div className="p-6 bg-white text-[#0F172A]">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6 pr-6 border-b border-[#E2E4E9] pb-5">
          <Avatar initials={person.avatar} name={person.name} size="xl" />
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] leading-tight">
              {person.name}
            </h2>
            <p className="font-sans text-sm text-[#475569] mt-0.5">{person.role}</p>
            <p className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider">
              {person.company}
            </p>

            {/* Social links */}
            <div className="flex gap-3 mt-2 font-mono text-xs">
              {person.linkedin && (
                <a
                  href={person.linkedin.startsWith('http') ? person.linkedin : `https://${person.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on LinkedIn`}
                  className="flex items-center gap-1 text-[#64748B] hover:text-[#0F172A] transition-colors"
                >
                  <ExternalLink size={12} />
                  LinkedIn
                </a>
              )}
              {person.github && (
                <a
                  href={person.github.startsWith('http') ? person.github : `https://${person.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on GitHub`}
                  className="flex items-center gap-1 text-[#64748B] hover:text-[#0F172A] transition-colors"
                >
                  <ExternalLink size={12} />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        {person.bio && (
          <div className="mb-5">
            <p className="font-sans text-sm text-[#334155] leading-relaxed">{person.bio}</p>
          </div>
        )}

        {/* Skills */}
        {person.skills.length > 0 && (
          <div className="mb-5">
            <p className="font-mono text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2">
              Focus Areas
            </p>
            <div className="flex flex-wrap gap-1.5">
              {person.skills.map((skill) => (
                <SkillTag key={skill} skill={skill} />
              ))}
            </div>
          </div>
        )}

        {/* Shared events */}
        {sharedEvents.length > 0 && (
          <div className="mb-6 p-3.5 rounded-[10px] bg-[#FFFBEB] border border-[#F59E0B]/30">
            <p className="font-mono text-[10px] font-bold text-[#B45309] uppercase tracking-wider mb-2 flex items-center gap-1">
              <Sparkles size={11} className="text-[#F59E0B]" /> Events Attended Together
            </p>
            <div className="space-y-1.5">
              {sharedEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-2 font-mono text-xs text-[#0F172A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  <span>{event.title}</span>
                  <span className="text-[#64748B]">· {event.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Connect action */}
        <div>
          <AnimatePresence mode="wait">
            {status === 'none' && (
              <Button
                variant="accent"
                size="md"
                fullWidth
                onClick={() => onConnect(person.id)}
              >
                <Sparkles size={14} />
                Reconnect with {person.name.split(' ')[0]}
              </Button>
            )}
            {status === 'pending' && (
              <div className="flex items-center justify-center gap-2 h-10 rounded-[8px] bg-[#F1F5F9] border border-[#E2E8F0] font-mono text-xs text-[#64748B]">
                <Clock size={14} className="text-[#F59E0B]" />
                Request sent
              </div>
            )}
            {status === 'connected' && (
              <Button variant="secondary" size="md" fullWidth>
                <MessageSquare size={14} />
                Send a message
              </Button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Modal>
  );
};
