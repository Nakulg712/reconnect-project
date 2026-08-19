import React from 'react';
import { motion } from 'framer-motion';
import { Message } from '../../types';
import { Avatar } from '../common/Avatar';
import { mockPeople, currentUser } from '../../data/mockPeople';
import { messageVariants } from '../../lib/motion';

interface ArenaMessageProps {
  message: Message;
}

function formatTime(ts: string): string {
  return new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

export function ArenaMessage({ message }: ArenaMessageProps) {
  const isMe = message.senderId === 'me';
  const sender = isMe
    ? currentUser
    : mockPeople.find(p => p.id === message.senderId);

  if (!sender) return null;

  return (
    <motion.div
      variants={messageVariants}
      initial="initial"
      animate="animate"
      className={`flex gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <Avatar
        initials={sender.avatarInitials}
        color={sender.avatarColor}
        size="sm"
        className="mt-0.5 shrink-0"
      />
      <div className={`flex flex-col max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
        <div className={`flex items-baseline gap-2 mb-1 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
          <span className="text-xs font-semibold text-[#242321] font-sans">
            {isMe ? 'You' : sender.name}
          </span>
          <span className="text-[10px] text-[#879B7A]">{formatTime(message.timestamp)}</span>
        </div>
        <div
          className={`px-3.5 py-2.5 rounded-xl text-sm font-sans leading-relaxed ${
            isMe
              ? 'bg-[#242321] text-[#F7F4EE] rounded-tr-sm'
              : 'bg-white border border-[#E8E3DA] text-[#242321] rounded-tl-sm'
          }`}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
}
