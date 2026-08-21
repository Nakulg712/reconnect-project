import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

interface MessageComposerProps {
  onSend: (content: string) => void;
  placeholder?: string;
}

export const MessageComposer: React.FC<MessageComposerProps> = ({
  onSend,
  placeholder = 'Say something to the room...',
}) => {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <motion.div
      animate={{ borderColor: focused ? '#0F172A' : '#E2E4E9' }}
      transition={{ duration: 0.15 }}
      className="flex items-end gap-2.5 bg-white border rounded-[10px] px-3.5 py-2.5 shadow-2xs"
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        rows={1}
        aria-label="Compose message"
        className="flex-1 bg-transparent font-sans text-xs sm:text-sm text-[#0F172A] placeholder-[#94A3B8] resize-none outline-none leading-relaxed"
        style={{ minHeight: '22px', maxHeight: '120px' }}
      />
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={handleSend}
        disabled={!value.trim()}
        aria-label="Send message"
        className={[
          'flex-shrink-0 w-8 h-8 rounded-[6px] flex items-center justify-center transition-all cursor-pointer',
          value.trim()
            ? 'bg-[#0F172A] text-white hover:bg-[#1E293B] shadow-xs'
            : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed',
        ].join(' ')}
      >
        <Send size={13} />
      </motion.button>
    </motion.div>
  );
};
