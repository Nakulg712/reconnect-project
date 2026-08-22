import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCheck, MapPin } from 'lucide-react';
import type { Person, Message } from '../../types';
import { mockEvents } from '../../data/mockEvents';
import { mockConnections } from '../../data/mockConnections';
import { Avatar } from '../common/Avatar';
import { MessageComposer } from '../arena/MessageComposer';
import { currentUser } from '../../data/mockPeople';

interface ChatViewProps {
  person: Person;
  onBack: () => void;
}

export function ChatView({ person, onBack }: ChatViewProps) {
  const connection = mockConnections.find((c) => c.personId === person.id);
  const event = connection ? mockEvents.find((e) => e.id === connection.metAtEventId) : null;

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'dm-1',
      senderId: person.id,
      senderName: person.name,
      senderAvatar: person.avatar,
      senderAvatarColor: person.avatarColor || '#F59E0B',
      content: `Hey! Great connecting at ${event ? event.title : 'the event'}.`,
      timestamp: '11:30 AM',
      eventId: event ? event.id : '',
      type: 'message',
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (content: string) => {
    if (!content.trim()) return;

    const newMsg: Message = {
      id: `dm-${Date.now()}`,
      senderId: 'me',
      senderName: 'You',
      senderAvatar: 'YO',
      senderAvatarColor: '#0F172A',
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      eventId: event ? event.id : '',
      type: 'message',
    };
    setMessages((prev) => [...prev, newMsg]);

    // Simulate reply with typing indicator
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const replyMsg: Message = {
          id: `dm-reply-${Date.now()}`,
          senderId: person.id,
          senderName: person.name,
          senderAvatar: person.avatar,
          senderAvatarColor: person.avatarColor || '#F59E0B',
          content: `Sounds fantastic! Let's follow up on this soon.`,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          eventId: event ? event.id : '',
          type: 'message',
        };
        setMessages((prev) => [...prev, replyMsg]);
      }, 1500);
    }, 600);
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFC] dark:bg-[#0B0B0E] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-[#E2E4E9] dark:border-[#23262F] bg-white dark:bg-[#111217] shrink-0 shadow-2xs">
        <button
          onClick={onBack}
          className="p-1.5 rounded-[6px] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1C23] transition-colors text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
          aria-label="Back to connections"
        >
          <ArrowLeft size={18} />
        </button>
        <Avatar initials={person.avatar} name={person.name} size="sm" isConnected />
        <div className="flex-1 min-w-0">
          <h2 className="font-display font-bold text-[#0F172A] dark:text-white text-sm truncate">
            {person.name}
          </h2>
          <p className="text-[#64748B] dark:text-[#94A3B8] font-sans text-xs truncate">
            {person.role} • {person.company}
          </p>
        </div>
        {event && (
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#B45309] dark:text-[#F59E0B] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 border border-[#F59E0B]/30 px-3 py-1 rounded-[6px]">
            <MapPin size={11} className="text-[#F59E0B]" />
            <span>Met at {event.title}</span>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isMe = msg.senderId === 'me' || msg.senderId === 'usr-current';
          const sender = isMe ? currentUser : person;
          return (
            <motion.div
              key={msg.id}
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
              <div className={`flex flex-col max-w-[75%] ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`flex items-baseline gap-2 mb-1 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="text-xs font-bold text-[#0F172A] dark:text-white font-sans">
                    {isMe ? 'You' : person.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#94A3B8]">{msg.timestamp}</span>
                </div>
                <div
                  className={`px-3.5 py-2.5 rounded-[12px] text-xs sm:text-[13.5px] font-sans leading-relaxed whitespace-pre-wrap ${
                    isMe
                      ? 'bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] rounded-tr-none shadow-xs font-medium'
                      : 'bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] text-[#0F172A] dark:text-[#F8FAFC] rounded-tl-none shadow-2xs'
                  }`}
                >
                  {msg.content}
                </div>
                {isMe && (
                  <span className="flex items-center gap-1 font-mono text-[9.5px] text-[#10B981] mt-0.5">
                    <CheckCheck size={10} /> Read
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
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-2 text-xs font-mono text-[#64748B] dark:text-[#94A3B8]"
            >
              <div className="px-3.5 py-2 rounded-[10px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] flex items-center gap-1.5 shadow-2xs">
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

        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <div className="p-3 border-t border-[#E2E4E9] dark:border-[#23262F] bg-white dark:bg-[#111217]">
        <MessageComposer
          onSend={handleSend}
          placeholder={`Message ${person.name}...`}
        />
      </div>
    </div>
  );
}
export default ChatView;
