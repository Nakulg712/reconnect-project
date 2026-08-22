import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Send,
  Lock,
  Check,
  CheckCheck,
} from 'lucide-react';
import { mockPeople } from '../data/mockPeople';
import { mockEvents } from '../data/mockEvents';
import { mockConnections } from '../data/mockConnections';
import { Avatar } from '../components/common/Avatar';
import { QuickNotePopover } from '../components/people/QuickNotePopover';
import { Button } from '../components/common/Button';
import { useMemoryNotes } from '../lib/memoryNotes';

interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  seen: boolean;
}

const CONVERSATION_STARTERS = [
  'Great connecting at the summit! Would love to follow up.',
  'Could you share the link to that architecture repo you mentioned?',
  'Let me know when you are next in Gurugram / Delhi for coffee.',
  'Let’s collaborate on the open-source token generator.',
];

export const Chat: React.FC = () => {
  const { personId } = useParams<{ personId: string }>();
  const navigate = useNavigate();

  const person = mockPeople.find((p) => p.id === personId) || mockPeople[0];
  const connection = mockConnections.find((c) => c.personId === person.id);
  const event = connection
    ? mockEvents.find((e) => e.id === connection.metAtEventId)
    : mockEvents[0];

  const { notes, hasNotes } = useMemoryNotes(person.id);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init-1',
      senderId: person.id,
      text: `Hey Aarav! Really enjoyed our discussion on design system tokens at ${
        event ? event.title : 'the gathering'
      }.`,
      timestamp: '11:42 AM',
      seen: true,
    },
    {
      id: 'msg-init-2',
      senderId: 'usr-current',
      text: 'Same here! Loved the points you made about zero-runtime overhead in React 19.',
      timestamp: '11:44 AM',
      seen: true,
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'usr-current',
      text,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      seen: false,
    };

    setMessages((prev) => [...prev, newMsg]);
    if (!textToSend) setInput('');

    // Trigger simulated typing reply
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const replyMsg: ChatMessage = {
          id: `msg-reply-${Date.now()}`,
          senderId: person.id,
          text: `Sounds like a great plan! Let's sync up over calendar or drop by the next meetup room.`,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          seen: true,
        };
        setMessages((prev) => [...prev, replyMsg]);
      }, 1600);
    }, 700);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#FAFAFC] dark:bg-[#0B0B0E] text-[#0F172A] dark:text-[#F8FAFC] select-none transition-colors">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white dark:bg-[#111217] border-b border-[#E2E4E9] dark:border-[#23262F] shadow-2xs z-30">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => navigate('/connections')}
            className="p-1.5 rounded-[6px] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1C23] text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Back to connections"
          >
            <ArrowLeft size={18} />
          </button>

          <Avatar initials={person.avatar} name={person.name} size="sm" isConnected />

          <div className="min-w-0">
            <h2 className="font-display text-sm font-bold text-[#0F172A] dark:text-white truncate leading-tight">
              {person.name}
            </h2>
            <p className="font-sans text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
              {person.role} • {person.company}
            </p>
          </div>
        </div>

        <QuickNotePopover
          personId={person.id}
          personName={person.name}
          triggerLabel={hasNotes ? `Notes (${notes.length})` : '+ Add Note'}
        />
      </div>

      {/* Permanent Context Masthead with Private Notes */}
      <div className="bg-[#FFFBEB] dark:bg-[#181A22] border-b border-[#FDE68A] dark:border-[#23262F] px-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono text-xs text-[#92400E] dark:text-[#F59E0B]">
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0 animate-pulse" />
          <span className="font-bold truncate">Connected at: {event ? event.title : 'Event Room'}</span>
          <span className="text-[#B45309] dark:text-[#94A3B8] hidden sm:inline">• {event?.date}</span>
        </div>

        {hasNotes ? (
          <div className="flex items-center gap-1.5 text-[11px] truncate">
            <Lock size={11} className="text-[#F59E0B] shrink-0" />
            <span className="truncate font-semibold">Your Note: "{notes[notes.length - 1]}"</span>
            {notes.length > 1 && <span className="opacity-75">+{notes.length - 1}</span>}
          </div>
        ) : (
          <span className="text-[10.5px] uppercase font-bold tracking-wider opacity-80 hidden md:inline">
            Context-Permanent Thread
          </span>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {/* Timestamp Stamp */}
        <div className="text-center my-2">
          <span className="font-mono text-[11px] text-[#94A3B8] dark:text-[#64748B] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] px-3 py-1 rounded-full shadow-2xs">
            Met in person at {event ? event.title : 'Room'}
          </span>
        </div>

        {/* Messages */}
        {messages.map((msg) => {
          const isMe = msg.senderId === 'usr-current' || msg.senderId === 'me';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-xl ${
                isMe ? 'ml-auto' : 'mr-auto'
              }`}
            >
              <div
                className={[
                  'px-4 py-3 rounded-[14px] text-xs sm:text-[13.5px] font-sans leading-relaxed shadow-2xs whitespace-pre-wrap',
                  isMe
                    ? 'bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] font-medium rounded-tr-none'
                    : 'bg-white dark:bg-[#111217] text-[#0F172A] dark:text-[#F8FAFC] border border-[#E2E4E9] dark:border-[#23262F] rounded-tl-none',
                ].join(' ')}
              >
                {msg.text}
              </div>

              <div className="flex items-center gap-1.5 mt-1 font-mono text-[10px] text-[#94A3B8]">
                <span>{msg.timestamp}</span>
                {isMe && (
                  <span className="flex items-center gap-0.5 text-[#10B981]">
                    <CheckCheck size={11} /> Read
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Live Typing Presence Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-2 text-xs font-mono text-[#64748B] dark:text-[#94A3B8]"
            >
              <div className="px-3.5 py-2.5 rounded-[12px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] flex items-center gap-1.5 shadow-2xs">
                <span className="text-xs font-sans text-[#475569] dark:text-[#CBD5E1] mr-1">
                  {person.name.split(' ')[0]} is typing
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse [animation-delay:200ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse [animation-delay:400ms]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Starters Chips */}
      <div className="px-4 py-2 bg-white dark:bg-[#111217] border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center gap-2 overflow-x-auto">
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#94A3B8] whitespace-nowrap">
          Prompts:
        </span>
        {CONVERSATION_STARTERS.map((starter) => (
          <button
            key={starter}
            onClick={() => handleSend(starter)}
            className="px-2.5 py-1 rounded-[6px] bg-[#F8FAFC] dark:bg-[#1A1C23] hover:bg-[#F1F5F9] dark:hover:bg-[#242731] border border-[#E2E4E9] dark:border-[#23262F] text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-white font-mono text-[11px] whitespace-nowrap transition-colors cursor-pointer"
          >
            {starter}
          </button>
        ))}
      </div>

      {/* Input Composer */}
      <div className="p-4 bg-white dark:bg-[#111217] border-t border-[#E2E4E9] dark:border-[#23262F]">
        <div className="flex items-end gap-2.5 max-w-4xl mx-auto">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${person.name}... (Press Enter to send, Shift+Enter for new line)`}
            className="flex-1 px-4 py-2.5 rounded-[10px] bg-[#FAFAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B] resize-none max-h-32 leading-relaxed"
          />
          <Button
            variant="primary"
            size="md"
            onClick={() => handleSend()}
            disabled={!input.trim()}
          >
            <Send size={14} /> Send
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Chat;
