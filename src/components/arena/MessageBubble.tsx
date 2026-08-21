import React from 'react';
import { motion } from 'framer-motion';
import type { Message } from '../../types';
import { Avatar } from '../common/Avatar';

interface MessageBubbleProps {
  message: Message;
  index?: number;
  isOwn?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  index = 0,
  isOwn = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.03 }}
      className={`flex gap-3 group ${isOwn ? 'flex-row-reverse' : ''}`}
    >
      <Avatar
        initials={message.senderAvatar}
        name={message.senderName}
        size="sm"
        className="flex-shrink-0 mt-0.5"
      />
      <div className={`flex flex-col gap-0.5 max-w-[75%] ${isOwn ? 'items-end' : ''}`}>
        <div className={`flex items-baseline gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="font-sans text-xs font-bold text-[#0F172A]">
            {isOwn ? 'You' : message.senderName}
          </span>
          <span className="font-mono text-[10px] text-[#94A3B8]">{message.timestamp}</span>
        </div>
        <p
          className={`
            font-sans text-xs sm:text-[13px] leading-relaxed
            px-3.5 py-2.5 rounded-[10px] shadow-2xs
            ${
              isOwn
                ? 'bg-[#0F172A] text-white rounded-tr-none'
                : 'bg-white border border-[#E2E4E9] text-[#0F172A] rounded-tl-none'
            }
          `}
        >
          {message.content}
        </p>
      </div>
    </motion.div>
  );
};
