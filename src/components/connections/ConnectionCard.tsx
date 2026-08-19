import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Connection } from '../../types';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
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
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="flex items-center gap-4 p-4 bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl hover:border-[#C5BFB4] transition-colors"
    >
      <Avatar initials={person.avatar} color={person.avatarColor} size="md" />

      <div className="flex-1 min-w-0">
        <p className="font-sans font-semibold text-[#242321] text-sm">{person.name}</p>
        <p className="font-sans text-xs text-[#7A756D] truncate">{person.role} · {person.company}</p>
        {/* Context — the key detail */}
        <p className="font-sans text-xs text-[#C86B4A] mt-0.5 font-medium">
          Met at {connection.metAtEventTitle}
        </p>
        {connection.lastMessage && (
          <p className="font-sans text-xs text-[#A09890] mt-0.5 truncate">
            "{connection.lastMessage}"
          </p>
        )}
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate(`/chat/${connection.personId}`)}
        aria-label={`Message ${person.name}`}
      >
        <MessageCircle size={14} />
        <span className="hidden sm:inline">Message</span>
      </Button>
    </motion.div>
  );
};
