import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { Person, Message } from '../../types';
import { mockEvents } from '../../data/mockEvents';
import { mockDirectMessages } from '../../data/mockMessages';
import { mockConnections } from '../../data/mockConnections';
import { Avatar } from '../common/Avatar';
import { MessageComposer } from '../arena/MessageComposer';
import { messageVariants, pageVariants } from '../../lib/motion';
import { currentUser } from '../../data/mockPeople';

interface ChatViewProps {
  person: Person;
  onBack: () => void;
}

function formatTime(ts: string): string {
  return new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

export function ChatView({ person, onBack }: ChatViewProps) {
  const connection = mockConnections.find(c => c.personId === person.id);
  const event = connection ? mockEvents.find(e => e.id === connection.metAtEventId) : null;

  const [messages, setMessages] = useState<Message[]>(
    mockDirectMessages[person.id] ?? []
  );

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (content: string) => {
    const newMsg: Message = {
      id: `dm-${Date.now()}`,
      senderId: 'me',
      content,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, newMsg]);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-[#E8E3DA] bg-[#F7F4EE] shrink-0">
        <button
          onClick={onBack}
          className="p-1.5 rounded-lg hover:bg-[#EFE9DE] transition-colors text-[#55514A]"
          aria-label="Back to connections"
        >
          <ArrowLeft size={18} />
        </button>
        <Avatar initials={person.avatarInitials} color={person.avatarColor} size="sm" />
        <div className="flex-1">
          <h2 className="font-sans font-semibold text-[#242321] text-sm">{person.name}</h2>
          <p className="text-[#55514A] text-xs">{person.role}</p>
        </div>
        {/* Context label */}
        {event && (
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#879B7A] bg-[#EFE9DE] px-3 py-1.5 rounded-full">
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: event.coverColor }}
            />
            {event.title}
          </div>
        )}
      </div>

      {/* Event context mobile */}
      {event && (
        <div className="sm:hidden px-4 py-2 bg-[#EFE9DE] border-b border-[#E8E3DA] text-xs text-[#879B7A] flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: event.coverColor }} />
          Met at <span className="text-[#C86B4A] font-medium">{event.title}</span>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => {
          const isMe = msg.senderId === 'me';
          const sender = isMe ? currentUser : person;
          return (
            <motion.div
              key={msg.id}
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
                    {isMe ? 'You' : person.name}
                  </span>
                  <span className="text-[10px] text-[#879B7A]">{formatTime(msg.timestamp)}</span>
                </div>
                <div
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-sans leading-relaxed ${
                    isMe
                      ? 'bg-[#242321] text-[#F7F4EE] rounded-tr-sm'
                      : 'bg-white border border-[#E8E3DA] text-[#242321] rounded-tl-sm'
                  }`}
                >
                  {msg.content}
                </div>
                {isMe && (
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-[#879B7A]">
                    <Check size={10} />
                    Seen
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <MessageComposer
        onSend={handleSend}
        placeholder={`Message ${person.name}…`}
      />
    </motion.div>
  );
}
