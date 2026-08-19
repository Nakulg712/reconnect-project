import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Clock, Users, ExternalLink } from 'lucide-react';
import { getEventById } from '../data/mockEvents';
import { getPeopleByEvent, mockPeople } from '../data/mockPeople';
import { getMessagesByEvent, getUpdatesByEvent } from '../data/mockMessages';
import type { Person, Message } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import { PersonCard } from '../components/people/PersonCard';
import { PersonModal } from '../components/people/PersonModal';
import { MessageBubble } from '../components/arena/MessageBubble';
import { MessageComposer } from '../components/arena/MessageComposer';
import { OrganizerUpdateCard } from '../components/arena/OrganizerUpdate';
import { Avatar } from '../components/common/Avatar';
import { SkillTag } from '../components/common/SkillTag';

type Tab = 'people' | 'arena' | 'details';

export const EventSpace: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const event = getEventById(id ?? '');
  const [activeTab, setActiveTab] = useState<Tab>('people');
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [people, setPeople] = useState(() => getPeopleByEvent(id ?? ''));
  const [messages, setMessages] = useState<Message[]>(() => getMessagesByEvent(id ?? ''));
  const updates = getUpdatesByEvent(id ?? '');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!event) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="font-serif text-2xl text-[#242321] mb-2">Event not found</p>
          <button onClick={() => navigate('/explore')} className="font-sans text-sm text-[#C86B4A] hover:underline">
            Back to Explore
          </button>
        </div>
      </div>
    );
  }

  const handleConnect = (personId: string) => {
    setPeople((prev) =>
      prev.map((p) =>
        p.id === personId
          ? { ...p, connectionStatus: p.connectionStatus === 'none' ? 'pending' : p.connectionStatus }
          : p
      )
    );
    if (selectedPerson?.id === personId) {
      setSelectedPerson((prev) => prev ? { ...prev, connectionStatus: 'pending' } : null);
    }
  };

  const handleSendMessage = (content: string) => {
    const newMsg: Message = {
      id: `msg-new-${Date.now()}`,
      senderId: 'user-current',
      senderName: 'You',
      senderAvatar: 'YO',
      senderAvatarColor: '#C86B4A',
      content,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      eventId: event.id,
      type: 'message',
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: 'people', label: `People (${people.length})` },
    { id: 'arena', label: 'Arena' },
    { id: 'details', label: 'Details' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-[#F7F4EE] border-b border-[#DDD8CF]">
        <div className="px-4 md:px-6 py-4">
          <div className="flex items-start gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="mt-0.5 text-[#7A756D] hover:text-[#242321] transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-serif text-xl md:text-2xl text-[#242321] leading-tight">{event.title}</h1>
                <StatusBadge status={event.status} />
              </div>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1.5 text-[#7A756D]">
                  <MapPin size={12} strokeWidth={1.5} />
                  <span className="font-sans text-xs">{event.city}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#7A756D]">
                  <Users size={12} strokeWidth={1.5} />
                  <span className="font-sans text-xs">{event.attendeeCount} attending</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tab nav */}
          <div className="flex gap-1 relative">
            {tabs.map(({ id: tabId, label }) => (
              <button
                key={tabId}
                onClick={() => setActiveTab(tabId)}
                aria-selected={activeTab === tabId}
                role="tab"
                className={`
                  relative px-4 py-2 font-sans text-sm font-medium rounded-md transition-colors
                  ${activeTab === tabId
                    ? 'text-[#242321]'
                    : 'text-[#7A756D] hover:text-[#55514A] hover:bg-[#EFE9DE]'
                  }
                `}
              >
                {activeTab === tabId && (
                  <motion.span
                    layoutId="tab-indicator"
                    className="absolute inset-0 bg-[#EFE9DE] rounded-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Tab content */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          {/* PEOPLE TAB */}
          {activeTab === 'people' && (
            <motion.div
              key="people"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="px-4 md:px-6 py-6"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {people.map((person, i) => (
                  <PersonCard
                    key={person.id}
                    person={person}
                    onConnect={handleConnect}
                    onViewProfile={(p) => {
                      setSelectedPerson(p);
                      setIsModalOpen(true);
                    }}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* ARENA TAB */}
          {activeTab === 'arena' && (
            <motion.div
              key="arena"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col h-[calc(100vh-160px)]"
            >
              {/* Messages area */}
              <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4">
                <div className="max-w-2xl mx-auto space-y-4">
                  {/* Organizer updates */}
                  {updates.length > 0 && (
                    <div className="space-y-2 mb-6">
                      <p className="font-sans text-xs font-semibold text-[#A09890] uppercase tracking-wider">
                        From the organizer
                      </p>
                      {updates.map((update, i) => (
                        <OrganizerUpdateCard key={update.id} update={update} index={i} />
                      ))}
                    </div>
                  )}

                  {/* Messages */}
                  <div className="space-y-4">
                    {messages.map((msg, i) => (
                      <MessageBubble
                        key={msg.id}
                        message={msg}
                        index={i}
                        isOwn={msg.senderId === 'user-current'}
                      />
                    ))}
                  </div>
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Composer */}
              <div className="px-4 md:px-6 py-3 border-t border-[#EFE9DE] bg-[#F7F4EE]">
                <div className="max-w-2xl mx-auto">
                  <MessageComposer onSend={handleSendMessage} />
                </div>
              </div>
            </motion.div>
          )}

          {/* DETAILS TAB */}
          {activeTab === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="px-4 md:px-6 py-6 max-w-2xl"
            >
              {/* Cover color block */}
              <div
                className="h-24 rounded-xl mb-6 relative overflow-hidden"
                style={{ backgroundColor: event.coverColor }}
              >
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(247,244,238,0.5) 0%, transparent 60%)' }} />
              </div>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-[#EFE9DE] rounded-xl">
                <div>
                  <p className="font-sans text-xs text-[#A09890] uppercase tracking-wider mb-1">Date</p>
                  <p className="font-sans text-sm font-medium text-[#242321]">{event.date}</p>
                </div>
                <div>
                  <p className="font-sans text-xs text-[#A09890] uppercase tracking-wider mb-1">Time</p>
                  <p className="font-sans text-sm font-medium text-[#242321]">{event.startTime} – {event.endTime}</p>
                </div>
                <div>
                  <p className="font-sans text-xs text-[#A09890] uppercase tracking-wider mb-1">Location</p>
                  <p className="font-sans text-sm font-medium text-[#242321]">{event.location}</p>
                </div>
                <div>
                  <p className="font-sans text-xs text-[#A09890] uppercase tracking-wider mb-1">Attendees</p>
                  <p className="font-sans text-sm font-medium text-[#242321]">
                    {event.attendeeCount}{event.maxAttendees ? ` / ${event.maxAttendees}` : ''}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-serif text-xl text-[#242321] mb-3">About</h2>
                <p className="font-sans text-sm text-[#55514A] leading-relaxed">{event.description}</p>
              </div>

              {/* Tags */}
              <div className="mb-8">
                <h3 className="font-sans text-xs font-semibold text-[#A09890] uppercase tracking-wider mb-3">Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <SkillTag key={tag} skill={tag} />
                  ))}
                </div>
              </div>

              {/* Organizer */}
              <div className="border-t border-[#EFE9DE] pt-6">
                <h3 className="font-sans text-xs font-semibold text-[#A09890] uppercase tracking-wider mb-3">Organizer</h3>
                <div className="flex items-center gap-3">
                  <Avatar
                    initials={event.organizerName.split(' ').map((n) => n[0]).join('')}
                    color="#C86B4A"
                    size="md"
                  />
                  <div>
                    <p className="font-sans text-sm font-semibold text-[#242321]">{event.organizerName}</p>
                    <p className="font-sans text-xs text-[#7A756D]">{event.category} events</p>
                  </div>
                </div>
              </div>

              {/* Private / Access code */}
              {event.isPrivate && event.accessCode && (
                <div className="mt-6 p-4 bg-[#F8F0DE] border border-[#D4A24C]/30 rounded-xl">
                  <p className="font-sans text-xs font-semibold text-[#9B7218] uppercase tracking-wider mb-1">Access Code</p>
                  <p className="font-serif text-2xl text-[#242321] tracking-widest">{event.accessCode}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Person profile modal */}
      <PersonModal
        person={selectedPerson}
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedPerson(null); }}
        onConnect={handleConnect}
      />
    </div>
  );
};
