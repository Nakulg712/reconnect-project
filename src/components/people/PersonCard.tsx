import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Check, Clock, MessageCircle } from 'lucide-react';
import type { Person } from '../../types';
import { Avatar } from '../common/Avatar';
import { SkillTag } from '../common/SkillTag';
import { Button } from '../common/Button';

interface PersonCardProps {
  person: Person;
  onConnect: (id: string) => void;
  onViewProfile: (person: Person) => void;
  index?: number;
}

export const PersonCard: React.FC<PersonCardProps> = ({
  person,
  onConnect,
  onViewProfile,
  index = 0,
}) => {
  const status = person.connectionStatus ?? 'none';

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl p-4 flex flex-col gap-3 hover:border-[#C5BFB4] hover:shadow-[0_4px_16px_-4px_rgba(36,35,33,0.08)] transition-all duration-200"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <button
          onClick={() => onViewProfile(person)}
          aria-label={`View ${person.name}'s profile`}
          className="flex-shrink-0"
        >
          <Avatar initials={person.avatar} color={person.avatarColor} size="md" />
        </button>
        <div className="min-w-0 flex-1">
          <button
            onClick={() => onViewProfile(person)}
            className="text-left w-full"
            aria-label={`Open ${person.name}'s profile`}
          >
            <p className="font-sans font-semibold text-[#242321] text-sm truncate hover:text-[#C86B4A] transition-colors">
              {person.name}
            </p>
            <p className="font-sans text-xs text-[#7A756D] truncate">{person.role}</p>
            <p className="font-sans text-xs text-[#A09890] truncate">{person.company}</p>
          </button>
        </div>
        {/* Social links */}
        <div className="flex gap-1.5 flex-shrink-0">
          {(person.linkedin || person.github) && (
            <a
              href={`https://${person.linkedin || person.github}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name}'s profile`}
              className="text-[#A09890] hover:text-[#C86B4A] transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {person.skills.slice(0, 3).map((skill) => (
          <SkillTag key={skill} skill={skill} />
        ))}
        {person.skills.length > 3 && (
          <span className="font-sans text-xs text-[#A09890]">+{person.skills.length - 3}</span>
        )}
      </div>

      {/* Connect button */}
      <div className="mt-auto">
        {status === 'none' && (
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => onConnect(person.id)}
            aria-label={`Connect with ${person.name}`}
          >
            Connect
          </Button>
        )}
        {status === 'pending' && (
          <Button variant="secondary" size="sm" fullWidth disabled aria-label="Connection pending">
            <Clock size={13} />
            Pending
          </Button>
        )}
        {status === 'connected' && (
          <Button variant="ghost" size="sm" fullWidth aria-label={`Message ${person.name}`}>
            <MessageCircle size={13} />
            Message
          </Button>
        )}
      </div>
    </motion.article>
  );
};
