import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, MessageCircle, UserPlus } from 'lucide-react';
import { ConnectionStatus } from '../../types';
import { cn } from '../../lib/utils';
import { springTransition } from '../../lib/motion';

interface ConnectButtonProps {
  status: ConnectionStatus;
  onConnect: () => void;
  onMessage?: () => void;
  compact?: boolean;
}

export function ConnectButton({ status, onConnect, onMessage, compact = false }: ConnectButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleConnect = () => {
    if (status !== 'none') return;
    setIsAnimating(true);
    onConnect();
    setTimeout(() => setIsAnimating(false), 600);
  };

  if (status === 'connected' && onMessage) {
    return (
      <button
        onClick={onMessage}
        className={cn(
          'inline-flex items-center gap-2 font-sans font-medium transition-all duration-200',
          compact
            ? 'px-3 py-1.5 text-xs rounded'
            : 'px-4 py-2 text-sm rounded',
          'bg-[#F7F4EE] text-[#242321] border border-[#D4CFC6] hover:border-[#55514A] hover:bg-[#EFE9DE]'
        )}
        aria-label="Send message"
      >
        <MessageCircle size={compact ? 12 : 14} />
        Message
      </button>
    );
  }

  if (status === 'pending') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-2 font-sans font-medium',
          compact
            ? 'px-3 py-1.5 text-xs rounded'
            : 'px-4 py-2 text-sm rounded',
          'bg-[#EFE9DE] text-[#879B7A] border border-[#D4CFC6] cursor-default'
        )}
        aria-label="Connection request pending"
      >
        <Clock size={compact ? 12 : 14} />
        Pending
      </span>
    );
  }

  if (status === 'connected') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-2 font-sans font-medium',
          compact
            ? 'px-3 py-1.5 text-xs rounded'
            : 'px-4 py-2 text-sm rounded',
          'bg-[#879B7A]/10 text-[#63735C] border border-[#879B7A]/30 cursor-default'
        )}
        aria-label="Connected"
      >
        <Check size={compact ? 12 : 14} />
        Connected
      </span>
    );
  }

  return (
    <motion.button
      onClick={handleConnect}
      whileTap={{ scale: 0.96 }}
      transition={springTransition}
      className={cn(
        'inline-flex items-center gap-2 font-sans font-medium transition-all duration-200',
        compact
          ? 'px-3 py-1.5 text-xs rounded'
          : 'px-4 py-2 text-sm rounded',
        'bg-[#242321] text-[#F7F4EE] hover:bg-[#3A3834]',
        isAnimating && 'scale-95'
      )}
      aria-label="Send connection request"
    >
      <AnimatePresence mode="wait">
        {isAnimating ? (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Check size={compact ? 12 : 14} />
          </motion.span>
        ) : (
          <motion.span
            key="plus"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <UserPlus size={compact ? 12 : 14} />
          </motion.span>
        )}
      </AnimatePresence>
      Connect
    </motion.button>
  );
}
