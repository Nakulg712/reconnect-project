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
    // Auto-resize
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <motion.div
      animate={{ borderColor: focused ? '#C86B4A' : '#DDD8CF' }}
      transition={{ duration: 0.15 }}
      className="flex items-end gap-3 bg-[#F7F4EE] border rounded-xl px-4 py-3"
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
        className="flex-1 bg-transparent font-sans text-sm text-[#242321] placeholder-[#A09890] resize-none outline-none leading-relaxed"
        style={{ minHeight: '24px', maxHeight: '120px' }}
      />
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleSend}
        disabled={!value.trim()}
        aria-label="Send message"
        className={`
          flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
          transition-colors duration-150
          ${value.trim()
            ? 'bg-[#C86B4A] text-[#F7F4EE] hover:bg-[#b55e3e]'
            : 'bg-[#EFE9DE] text-[#A09890] cursor-not-allowed'
          }
        `}
      >
        <Send size={14} />
      </motion.button>
    </motion.div>
  );
};
