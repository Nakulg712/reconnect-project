import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { getPersonById } from '../data/mockPeople';
import { Avatar } from '../components/common/Avatar';
import { MessageBubble } from '../components/arena/MessageBubble';
import { MessageComposer } from '../components/arena/MessageComposer';
import type { Message } from '../types';

const metAtContext: Record<string, string> = {
  'user-aarav': 'Design Systems Summit',
  'user-ishita': 'Design Systems Summit',
  'user-priya': 'Design Systems Summit',
};

const initialThreads: Record<string, Message[]> = {
  'user-aarav': [
    {
      id: 'dm-001',
      senderId: 'user-aarav',
      senderName: 'Aarav Mehta',
      senderAvatar: 'AM',
      senderAvatarColor: '#C86B4A',
      content: 'Hey! Great to connect — that talk on component tokens was really relevant to what we\'re building.',
      timestamp: '11:30 AM',
      eventId: 'evt-001',
      type: 'message',
    },
    {
      id: 'dm-002',
      senderId: 'user-current',
      senderName: 'You',
      senderAvatar: 'YO',
      senderAvatarColor: '#C86B4A',
      content: 'Totally agree! How are you handling the dark mode token split at Groww?',
      timestamp: '11:35 AM',
      eventId: 'evt-001',
      type: 'message',
    },
    {
      id: 'dm-003',
      senderId: 'user-aarav',
      senderName: 'Aarav Mehta',
      senderAvatar: 'AM',
      senderAvatarColor: '#C86B4A',
      content: 'We\'re using semantic layers — base → semantic → component. Happy to share the token architecture we use at Groww.',
      timestamp: '11:42 AM',
      eventId: 'evt-001',
      type: 'message',
    },
  ],
  'user-ishita': [
    {
      id: 'dm-010',
      senderId: 'user-ishita',
      senderName: 'Ishita Rao',
      senderAvatar: 'IR',
      senderAvatarColor: '#879B7A',
      content: 'Thanks for coming! Did you get a chance to see the Figma library walkthrough?',
      timestamp: '4:00 PM',
      eventId: 'evt-001',
      type: 'message',
    },
  ],
};

export const Chat: React.FC = () => {
  const { personId } = useParams<{ personId: string }>();
  const navigate = useNavigate();
  const person = getPersonById(personId ?? '');
  const metAt = metAtContext[personId ?? ''] ?? 'a recent event';

  const [messages, setMessages] = useState<Message[]>(
    initialThreads[personId ?? ''] ?? []
  );

  if (!person) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="font-sans text-[#7A756D]">Person not found.</p>
      </div>
    );
  }

  const handleSend = (content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `dm-new-${Date.now()}`,
        senderId: 'user-current',
        senderName: 'You',
        senderAvatar: 'YO',
        senderAvatarColor: '#C86B4A',
        content,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        eventId: '',
        type: 'message',
      },
    ]);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-[#F7F4EE] border-b border-[#DDD8CF] px-4 md:px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="text-[#7A756D] hover:text-[#242321] transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <Avatar initials={person.avatar} color={person.avatarColor} size="md" />
          <div className="flex-1 min-w-0">
            <p className="font-sans font-semibold text-[#242321] text-sm">{person.name}</p>
            <p className="font-sans text-xs text-[#7A756D]">{person.role} · {person.company}</p>
            {/* Key context — event where they met */}
            <p className="font-sans text-xs text-[#C86B4A] font-medium">
              Met at {metAt}
            </p>
          </div>
          {/* Seen indicator */}
          <div className="flex items-center gap-1 text-[#63735C]">
            <Check size={12} />
            <Check size={12} className="-ml-1.5" />
            <span className="font-sans text-xs">Seen</span>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-6 px-4 md:px-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Context reminder */}
          <div className="text-center py-2">
            <span className="font-sans text-xs text-[#A09890] bg-[#EFE9DE] px-3 py-1 rounded-full">
              You connected at {metAt}
            </span>
          </div>

          {messages.map((msg, i) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              index={i}
              isOwn={msg.senderId === 'user-current'}
            />
          ))}
        </div>
      </div>

      {/* Composer */}
      <div className="px-4 md:px-6 py-3 border-t border-[#EFE9DE] bg-[#F7F4EE]">
        <div className="max-w-2xl mx-auto">
          <MessageComposer
            onSend={handleSend}
            placeholder={`Message ${person.name.split(' ')[0]}...`}
          />
        </div>
      </div>
    </div>
  );
};
