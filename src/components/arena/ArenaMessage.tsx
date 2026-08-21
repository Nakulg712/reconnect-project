import React from 'react';
import { motion } from 'framer-motion';
import type { Message } from '../../types';
import { Avatar } from '../common/Avatar';
import { mockPeople, currentUser } from '../../data/mockPeople';

interface ArenaMessageProps {
  message: Message;
}

export function ArenaMessage({ message }: ArenaMessageProps) {
  const isMe = message.senderId === 'usr-current' || message.senderId === 'me';
  const sender = isMe
    ? currentUser
    : mockPeople.find((p) => p.id === message.senderId);

  if (!sender) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <Avatar
        initials={sender.avatar}
        name={sender.name}
        size="sm"
        className="mt-0.5 shrink-0"
      />
      <div className={`flex flex-col max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
        <div className={`flex items-baseline gap-2 mb-1 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
          <span className="text-xs font-bold text-[#0F172A] font-sans">
            {isMe ? 'You' : sender.name}
          </span>
          <span className="font-mono text-[10px] text-[#94A3B8]">{message.timestamp}</span>
        </div>
        <div
          className={`px-3.5 py-2.5 rounded-[10px] text-xs sm:text-sm font-sans leading-relaxed ${
            isMe
              ? 'bg-[#0F172A] text-white rounded-tr-none shadow-xs'
              : 'bg-white border border-[#E2E4E9] text-[#0F172A] rounded-tl-none shadow-2xs'
          }`}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
}
