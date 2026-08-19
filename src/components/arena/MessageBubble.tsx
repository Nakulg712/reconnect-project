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
        color={message.senderAvatarColor}
        size="sm"
        className="flex-shrink-0 mt-0.5"
      />
      <div className={`flex flex-col gap-0.5 max-w-[70%] ${isOwn ? 'items-end' : ''}`}>
        <div className={`flex items-baseline gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="font-sans text-xs font-semibold text-[#242321]">
            {isOwn ? 'You' : message.senderName}
          </span>
          <span className="font-sans text-xs text-[#A09890]">{message.timestamp}</span>
        </div>
        <p
          className={`
            font-sans text-sm text-[#55514A] leading-relaxed
            px-3 py-2 rounded-xl
            ${isOwn
              ? 'bg-[#242321] text-[#F7F4EE] rounded-tr-sm'
              : 'bg-[#EFE9DE] rounded-tl-sm'
            }
          `}
        >
          {message.content}
        </p>
      </div>
    </motion.div>
  );
};
