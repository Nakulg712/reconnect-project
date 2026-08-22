import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, MessageSquare, Sparkles, MapPin, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Person } from '../../types';
import { Modal } from '../common/Modal';
import { Avatar } from '../common/Avatar';
import { SkillTag } from '../common/SkillTag';
import { Button } from '../common/Button';
import { CardSpotlight } from '../ui/card-spotlight';
import { mockEvents } from '../../data/mockEvents';

interface PersonModalProps {
  person: Person | null;
  isOpen: boolean;
  onClose: () => void;
  onConnect?: (id: string) => void;
  onOpenChat?: (id: string) => void;
}

export const PersonModal: React.FC<PersonModalProps> = ({
  person,
  isOpen,
  onClose,
  onConnect,
  onOpenChat,
}) => {
  const navigate = useNavigate();
  if (!person) return null;

  const status = person.connectionStatus ?? 'connected';
  const sharedEvents = mockEvents.filter((e) => person.eventIds?.includes(e.id));

  const handleMessage = () => {
    onClose();
    if (onOpenChat) {
      onOpenChat(person.id);
    } else {
      navigate(`/chat/${person.id}`);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="md">
      <CardSpotlight
        color="#2b2315"
        radius={340}
        className="p-6 sm:p-7 bg-white dark:bg-[#111217] text-[#0F172A] dark:text-white border-0 rounded-[22px] w-full transition-colors overflow-hidden"
      >
        <div className="relative z-20">
          {/* Header Profile Section */}
          <div className="flex items-start gap-4 mb-6 pr-8 border-b border-[#E2E4E9] dark:border-[#23262F] pb-5">
            <Avatar initials={person.avatar} name={person.name} size="xl" isConnected={status === 'connected'} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white leading-tight">
                  {person.name}
                </h2>
                {status === 'connected' && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] font-mono text-[10px] font-semibold border border-[#10B981]/30">
                    <ShieldCheck size={11} /> Connected
                  </span>
                )}
              </div>

              <p className="font-sans text-sm text-[#475569] dark:text-[#CBD5E1] mt-0.5 font-medium">
                {person.role}
              </p>
              <p className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider mt-0.5">
                {person.company}
              </p>

              {/* Social links */}
              <div className="flex gap-3 mt-2.5 font-mono text-xs">
                {person.linkedin && (
                  <a
                    href={person.linkedin.startsWith('http') ? person.linkedin : `https://${person.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} on LinkedIn`}
                    className="flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors"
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
                    className="flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors"
                  >
                    <ExternalLink size={12} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Bio / Attendee Dossier */}
          {person.bio && (
            <div className="mb-5">
              <h4 className="font-mono text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5">
                Attendee Dossier
              </h4>
              <p className="font-sans text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                {person.bio}
              </p>
            </div>
          )}

          {/* Focus Skills */}
          {person.skills && person.skills.length > 0 && (
            <div className="mb-5">
              <h4 className="font-mono text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2">
                Craft & Discussion Topics
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {person.skills.map((skill) => (
                  <SkillTag
                    key={skill}
                    skill={skill}
                    onClick={(e) => {
                      e.stopPropagation();
                      onClose();
                      navigate(`/skills/${encodeURIComponent(skill)}`);
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Shared Events History */}
          {sharedEvents.length > 0 && (
            <div className="mb-6 p-4 rounded-[12px] bg-[#FFFBEB] dark:bg-[#181A22] border border-[#F59E0B]/30">
              <p className="font-mono text-[10px] font-bold text-[#B45309] dark:text-[#F59E0B] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles size={12} className="text-[#F59E0B]" /> Gatherings Met In Person
              </p>
              <div className="space-y-2">
                {sharedEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between font-mono text-xs text-[#0F172A] dark:text-white">
                    <div className="flex items-center gap-2">
                      <MapPin size={12} className="text-[#F59E0B]" />
                      <span className="font-medium">{event.title}</span>
                    </div>
                    <span className="text-[#64748B] dark:text-[#94A3B8]">{event.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Controls */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={handleMessage}
            >
              <MessageSquare size={14} />
              <span>Open Message Thread</span>
            </Button>

            {status === 'none' && onConnect && (
              <Button
                variant="accent"
                size="md"
                fullWidth
                onClick={() => onConnect(person.id)}
              >
                <Sparkles size={14} />
                <span>Reconnect</span>
              </Button>
            )}
          </div>
        </div>
      </CardSpotlight>
    </Modal>
  );
};
export default PersonModal;
