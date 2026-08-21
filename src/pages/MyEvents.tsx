import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EventCard } from '../components/events/EventCard';
import { Button } from '../components/common/Button';
import { mockEvents } from '../data/mockEvents';

const joinedEventIds = ['evt-001', 'evt-002', 'evt-005', 'evt-007'];
const createdEventIds: string[] = [];

export const MyEvents: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'joined' | 'created'>('joined');

  const joinedEvents = mockEvents.filter((e) => joinedEventIds.includes(e.id));
  const createdEvents = mockEvents.filter((e) => createdEventIds.includes(e.id));
  const events = activeTab === 'joined' ? joinedEvents : createdEvents;

  return (
    <div className="min-h-screen px-6 py-10 max-w-6xl mx-auto select-none">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#475569] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#23262F] font-mono text-[10px] font-semibold uppercase tracking-wider">
              Your Gathering History
            </span>
            <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              {joinedEvents.length} Verified Rooms
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            My Events
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] mt-1">
            The rooms you've been part of — and the network threads tied to them.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => navigate('/create-event')}
          aria-label="Create a new event"
        >
          <Plus size={14} />
          <span>Host a Room</span>
        </Button>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#F1F5F9] dark:bg-[#111217] p-1 rounded-[8px] border border-[#E2E8F0] dark:border-[#23262F] w-fit mb-8 shadow-2xs">
        <button
          onClick={() => setActiveTab('joined')}
          className={[
            'px-4 py-1.5 rounded-[6px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
            activeTab === 'joined'
              ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-white font-bold shadow-xs'
              : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
          ].join(' ')}
        >
          Rooms Joined ({joinedEvents.length})
        </button>
        <button
          onClick={() => setActiveTab('created')}
          className={[
            'px-4 py-1.5 rounded-[6px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
            activeTab === 'created'
              ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-white font-bold shadow-xs'
              : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
          ].join(' ')}
        >
          Rooms Hosted ({createdEvents.length})
        </button>
      </div>

      {/* Events Grid */}
      {events.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 rounded-[14px] bg-white dark:bg-[#111217] border border-dashed border-[#CBD5E1] dark:border-[#23262F] p-8">
          <p className="font-display text-2xl font-bold text-[#0F172A] dark:text-white mb-2">
            {activeTab === 'created' ? 'No rooms hosted yet' : 'No rooms joined yet'}
          </p>
          <p className="font-sans text-sm text-[#64748B] dark:text-[#94A3B8] mb-6">
            {activeTab === 'created'
              ? 'Create a room for your next meetup or conference in minutes.'
              : 'Explore live and upcoming gatherings happening near you.'}
          </p>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate(activeTab === 'created' ? '/create-event' : '/explore')}
          >
            {activeTab === 'created' ? 'Host an Event' : 'Explore Events'}
          </Button>
        </div>
      )}
    </div>
  );
};
