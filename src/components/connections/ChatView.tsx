import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, MapPin } from 'lucide-react';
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

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (content: string) => {
    const newMsg: Message = {
      id: `dm-${Date.now()}`,
      senderId: 'me',
      senderName: 'You',
      senderAvatar: 'YO',
      senderAvatarColor: '#0F172A',
      content,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      eventId: event ? event.id : '',
      type: 'message',
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFC] text-[#0F172A]">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-[#E2E4E9] bg-white shrink-0 shadow-2xs">
        <button
          onClick={onBack}
          className="p-1.5 rounded-[6px] hover:bg-[#F1F5F9] transition-colors text-[#64748B] hover:text-[#0F172A] cursor-pointer"
          aria-label="Back to connections"
        >
          <ArrowLeft size={18} />
        </button>
        <Avatar initials={person.avatar} name={person.name} size="sm" isConnected />
        <div className="flex-1 min-w-0">
          <h2 className="font-display font-bold text-[#0F172A] text-sm truncate">{person.name}</h2>
          <p className="text-[#64748B] font-sans text-xs truncate">{person.role}</p>
        </div>
        {event && (
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#B45309] bg-[#FFFBEB] border border-[#F59E0B]/30 px-3 py-1 rounded-[6px]">
            <MapPin size={11} className="text-[#F59E0B]" />
            <span>Met at {event.title}</span>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isMe = msg.senderId === 'me';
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
              <div className={`flex flex-col max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`flex items-baseline gap-2 mb-1 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="text-xs font-bold text-[#0F172A] font-sans">
                    {isMe ? 'You' : person.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#94A3B8]">{msg.timestamp}</span>
                </div>
                <div
                  className={`px-3.5 py-2.5 rounded-[10px] text-xs sm:text-sm font-sans leading-relaxed ${
                    isMe
                      ? 'bg-[#0F172A] text-white rounded-tr-none shadow-xs'
                      : 'bg-white border border-[#E2E4E9] text-[#0F172A] rounded-tl-none shadow-2xs'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            </motion.div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <div className="p-3 border-t border-[#E2E4E9] bg-white">
        <MessageComposer
          onSend={handleSend}
          placeholder={`Message ${person.name}...`}
        />
      </div>
    </div>
  );
}
