import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, MessageSquare, Sparkles } from 'lucide-react';
import type { ConnectionStatus } from '../../types';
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
          'inline-flex items-center gap-1.5 font-sans font-medium transition-all duration-200 cursor-pointer',
          compact ? 'px-3 py-1.5 text-xs rounded-[6px]' : 'px-4 py-2 text-sm rounded-[8px]',
          'bg-white text-[#0F172A] border border-[#E2E4E9] hover:border-[#0F172A] shadow-xs'
        )}
        aria-label="Send message"
      >
        <MessageSquare size={compact ? 12 : 13} className="text-[#0F172A]" />
        Message
      </button>
    );
  }

  if (status === 'pending') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 font-mono text-xs',
          compact ? 'px-2.5 py-1 rounded-[4px]' : 'px-3.5 py-1.5 rounded-[6px]',
          'bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0] cursor-default'
        )}
        aria-label="Connection request pending"
      >
        <Clock size={compact ? 11 : 13} className="text-[#F59E0B]" />
        Pending
      </span>
    );
  }

  if (status === 'connected') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 font-mono text-xs',
          compact ? 'px-2.5 py-1 rounded-[4px]' : 'px-3.5 py-1.5 rounded-[6px]',
          'bg-[#ECFDF5] text-[#047857] border border-[#10B981]/30 cursor-default'
        )}
        aria-label="Connected"
      >
        <Check size={compact ? 11 : 13} className="text-[#10B981]" />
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
        'inline-flex items-center gap-1.5 font-sans font-semibold transition-all duration-200 cursor-pointer shadow-xs',
        compact ? 'px-3 py-1.5 text-xs rounded-[6px]' : 'px-4 py-2 text-sm rounded-[8px]',
        'bg-[#F59E0B] text-[#0B0B0E] hover:bg-[#D97706]',
        isAnimating && 'scale-95'
      )}
      aria-label="Send connection request"
    >
      <Sparkles size={compact ? 12 : 14} />
      Reconnect
    </motion.button>
  );
}
