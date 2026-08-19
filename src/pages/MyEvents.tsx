import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EventCard } from '../components/events/EventCard';
import { Button } from '../components/common/Button';
import { mockEvents } from '../data/mockEvents';

const joinedEventIds = ['evt-001', 'evt-002', 'evt-005', 'evt-007'];
const createdEventIds: string[] = [];

const tabs = [
  { id: 'joined', label: 'Joined' },
  { id: 'created', label: 'Created' },
];

export const MyEvents: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'joined' | 'created'>('joined');

  const joinedEvents = mockEvents.filter((e) => joinedEventIds.includes(e.id));
  const createdEvents = mockEvents.filter((e) => createdEventIds.includes(e.id));
  const events = activeTab === 'joined' ? joinedEvents : createdEvents;

  return (
    <div className="min-h-screen px-6 py-8 max-w-5xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start justify-between mb-8"
      >
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-[#242321] mb-2">My Events</h1>
          <p className="font-sans text-sm text-[#7A756D]">The rooms you've been part of.</p>
        </div>
        <Button
          variant="terracotta"
          size="sm"
          onClick={() => navigate('/create-event')}
          aria-label="Create a new event"
        >
          <Plus size={14} />
          New event
        </Button>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#EFE9DE] p-1 rounded-lg w-fit mb-8">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as 'joined' | 'created')}
            aria-pressed={activeTab === id}
            className={`
              relative px-5 py-2 rounded-md font-sans text-sm font-medium transition-colors
              ${activeTab === id ? 'bg-[#F7F4EE] text-[#242321] shadow-sm' : 'text-[#7A756D] hover:text-[#55514A]'}
            `}
          >
            {label}
            {id === 'joined' && (
              <span className="ml-1.5 font-sans text-xs text-[#A09890]">{joinedEvents.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Events */}
      {events.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 border border-dashed border-[#DDD8CF] rounded-xl"
        >
          <p className="font-serif text-xl text-[#242321] mb-2">
            {activeTab === 'created' ? 'No events created yet' : 'No events joined yet'}
          </p>
          <p className="font-sans text-sm text-[#7A756D] mb-6">
            {activeTab === 'created'
              ? 'Create an event for your community.'
              : 'Explore and join events near you.'}
          </p>
          {activeTab === 'created' ? (
            <Button variant="terracotta" size="sm" onClick={() => navigate('/create-event')}>
              <Plus size={14} />
              Create event
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => navigate('/explore')}>
              Explore events
            </Button>
          )}
        </motion.div>
      )}
    </div>
  );
};
