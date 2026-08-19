import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { EventCard } from '../components/events/EventCard';
import { EventFilters } from '../components/events/EventFilters';
import { mockEvents } from '../data/mockEvents';
import type { EventCategory, EventStatus } from '../types';

export const Explore: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStatus, setActiveStatus] = useState<EventStatus | 'all'>('all');
  const [activeCategory, setActiveCategory] = useState<EventCategory | 'all'>('all');

  const filteredEvents = useMemo(() => {
    return mockEvents.filter((event) => {
      const matchesSearch =
        !searchQuery ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus = activeStatus === 'all' || event.status === activeStatus;
      const matchesCategory = activeCategory === 'all' || event.category === activeCategory;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [searchQuery, activeStatus, activeCategory]);

  return (
    <div className="min-h-screen px-6 py-8 max-w-5xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="font-serif text-3xl md:text-4xl text-[#242321] mb-2">
          Find your next room.
        </h1>
        <p className="font-sans text-sm text-[#7A756D]">
          Events worth showing up for — and people worth meeting.
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="relative mb-6"
      >
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A09890]"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search events, locations, topics..."
          aria-label="Search events"
          className="w-full pl-10 pr-4 py-3 bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl font-sans text-sm text-[#242321] placeholder-[#A09890] focus:outline-none focus:border-[#C86B4A] transition-colors"
        />
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-8"
      >
        <EventFilters
          activeStatus={activeStatus}
          onStatusChange={setActiveStatus}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </motion.div>

      {/* Results count */}
      <div className="mb-5 flex items-center justify-between">
        <p className="font-sans text-xs text-[#7A756D]">
          {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} found
        </p>
      </div>

      {/* Event grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="font-serif text-xl text-[#242321] mb-2">No events found</p>
          <p className="font-sans text-sm text-[#7A756D]">Try adjusting your search or filters.</p>
        </motion.div>
      )}
    </div>
  );
};
