import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, Sparkles, MapPin, Calendar, Check, Lock } from 'lucide-react';
import { mockPeople, currentUser } from '../data/mockPeople';
import { mockConnections } from '../data/mockConnections';
import { mockEvents } from '../data/mockEvents';
import { Avatar } from '../components/common/Avatar';
import { Button } from '../components/common/Button';
import { QuickNotePopover } from '../components/people/QuickNotePopover';

interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  seen?: boolean;
}

const CONVERSATION_STARTERS = [
  'Share the design token repo you mentioned',
  'Grab coffee in Cyber Hub next Tuesday',
  'Introduce you to our founding engineer',
  'Compare notes on Figma to code workflow',
];

export const Chat: React.FC = () => {
  const { personId } = useParams<{ personId: string }>();
  const navigate = useNavigate();

  const person = mockPeople.find((p) => p.id === personId) || mockPeople[0];
  const connection = mockConnections.find((c) => c.personId === person.id);
  const event = connection ? mockEvents.find((e) => e.id === connection.metAtEventId) : mockEvents[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'dm-1',
      senderId: person.id,
      text: `Hey! Great catching up at ${event ? event.title : 'the summit'}. Really liked your perspective on component API design.`,
      timestamp: '11:30 AM',
      seen: true,
    },
    {
      id: 'dm-2',
      senderId: 'usr-current',
      text: "Thanks! Same here. Let's definitely sync up on how you guys handled token distribution across web and mobile.",
      timestamp: '11:34 AM',
      seen: true,
    },
  ]);

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const newMsg: ChatMessage = {
      id: `dm-${Date.now()}`,
      senderId: 'usr-current',
      text,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      seen: false,
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput('');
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
              {person.role} · {person.company}
            </p>
          </div>
        </div>

        <QuickNotePopover
          personName={person.name}
          onSaveNote={(n) => console.log(`Note saved: ${n}`)}
        />
      </div>

      {/* Permanent Event Context Banner */}
      <div className="bg-[#FFFBEB] dark:bg-[#181A22] border-b border-[#F59E0B]/25 dark:border-[#23262F] px-6 py-2 flex items-center justify-between font-mono text-xs text-[#92400E] dark:text-[#F59E0B]">
        <div className="flex items-center gap-2 truncate">
          <MapPin size={12} className="text-[#F59E0B] flex-shrink-0" />
          <span className="truncate">
            Met in person at <strong>{event?.title || 'Design Systems Summit'}</strong>
          </span>
        </div>
        <span className="text-[#B45309] dark:text-[#94A3B8] hidden sm:inline">{event?.date}</span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {/* Memory Anchor Intro Card */}
        <div className="rounded-[14px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-5 max-w-lg mx-auto text-center shadow-xs">
          <div className="w-10 h-10 rounded-full bg-[#FFFBEB] dark:bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] mx-auto mb-2.5">
            <Sparkles size={18} />
          </div>
          <p className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
            You connected with {person.name}
          </p>
          <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
            Encounter anchored to {event?.title}
          </p>
        </div>

        {/* Messages */}
        {messages.map((msg) => {
          const isMe = msg.senderId === 'usr-current' || msg.senderId === 'me';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-xl ${
                isMe ? 'ml-auto' : 'mr-auto'
              }`}
            >
              <div
                className={[
                  'px-4 py-3 rounded-[12px] text-xs sm:text-[13.5px] font-sans leading-relaxed shadow-2xs',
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
                    <Check size={10} /> Seen
                  </span>
                )}
              </div>
            </div>
          );
        })}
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

      {/* Message Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-4 bg-white dark:bg-[#111217] border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center gap-2.5 shadow-md"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Message ${person.name}...`}
          className="flex-1 px-4 py-2.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs sm:text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
        />
        <Button variant="primary" size="md" type="submit" disabled={!input.trim()}>
          <Send size={14} />
          <span>Send</span>
        </Button>
      </form>
    </div>
  );
};
