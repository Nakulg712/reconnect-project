import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Check, Clock, MessageCircle } from 'lucide-react';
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
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6 pr-6">
          <Avatar initials={person.avatar} color={person.avatarColor} size="xl" />
          <div className="flex-1 min-w-0">
            <h2 className="font-serif text-2xl text-[#242321] leading-tight">{person.name}</h2>
            <p className="font-sans text-sm text-[#55514A] mt-0.5">{person.role}</p>
            <p className="font-sans text-xs text-[#7A756D]">{person.company}</p>

            {/* Social links */}
            <div className="flex gap-3 mt-2">
              {person.linkedin && (
                <a
                  href={`https://${person.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on LinkedIn`}
                  className="flex items-center gap-1 text-xs text-[#7A756D] hover:text-[#C86B4A] transition-colors font-sans"
                >
                  <ExternalLink size={12} />
                  LinkedIn
                </a>
              )}
              {person.github && (
                <a
                  href={`https://${person.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on GitHub`}
                  className="flex items-center gap-1 text-xs text-[#7A756D] hover:text-[#C86B4A] transition-colors font-sans"
                >
                  <ExternalLink size={12} />
                  GitHub
                </a>
              )}
              {person.twitter && (
                <a
                  href={`https://${person.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on Twitter`}
                  className="flex items-center gap-1 text-xs text-[#7A756D] hover:text-[#C86B4A] transition-colors font-sans"
                >
                  <ExternalLink size={12} />
                  Twitter
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mb-5">
          <p className="font-sans text-sm text-[#55514A] leading-relaxed">{person.bio}</p>
        </div>

        {/* Skills */}
        <div className="mb-5">
          <p className="font-sans text-xs font-semibold text-[#7A756D] uppercase tracking-wider mb-2">Skills</p>
          <div className="flex flex-wrap gap-1.5">
            {person.skills.map((skill) => (
              <SkillTag key={skill} skill={skill} />
            ))}
          </div>
        </div>

        {/* Shared events */}
        {sharedEvents.length > 0 && (
          <div className="mb-6">
            <p className="font-sans text-xs font-semibold text-[#7A756D] uppercase tracking-wider mb-2">
              Events attended
            </p>
            <div className="space-y-1.5">
              {sharedEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: event.coverColor }}
                  />
                  <span className="font-sans text-xs text-[#55514A]">{event.title}</span>
                  <span className="font-sans text-xs text-[#A09890]">· {event.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Connect action */}
        <div>
          <AnimatePresence mode="wait">
            {status === 'none' && (
              <motion.div
                key="connect"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Button
                  variant="terracotta"
                  size="md"
                  fullWidth
                  onClick={() => onConnect(person.id)}
                  aria-label={`Send connection request to ${person.name}`}
                >
                  Connect with {person.name.split(' ')[0]}
                </Button>
              </motion.div>
            )}
            {status === 'pending' && (
              <motion.div
                key="pending"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Button variant="secondary" size="md" fullWidth disabled>
                  <Clock size={14} />
                  Request sent
                </Button>
              </motion.div>
            )}
            {status === 'connected' && (
              <motion.div
                key="connected"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-center gap-2 py-2 text-[#63735C]">
                  <Check size={14} />
                  <span className="font-sans text-sm font-medium">Connected</span>
                </div>
                <Button variant="outline" size="md" fullWidth>
                  <MessageCircle size={14} />
                  Send a message
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Modal>
  );
};
