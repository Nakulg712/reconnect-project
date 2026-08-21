import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, X, Plus, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EventCard } from '../components/events/EventCard';
import { CitySelector } from '../components/events/CitySelector';
import { Button } from '../components/common/Button';
import { mockEvents } from '../data/mockEvents';
import { SUPPORTED_CITIES, matchesCity } from '../data/cities';
import type { EventCategory, EventStatus } from '../types';

const CATEGORIES: { id: EventCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Fields' },
  { id: 'Design', label: 'Design' },
  { id: 'AI', label: 'AI & Data' },
  { id: 'Tech', label: 'Engineering' },
  { id: 'Startup', label: 'Startups' },
  { id: 'Open Source', label: 'Open Source' },
  { id: 'Community', label: 'Community' },
];

export const Explore: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedCityId, setSelectedCityId] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<EventStatus | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'all'>('all');

  const selectedCityObj = SUPPORTED_CITIES.find((c) => c.id === selectedCityId) || SUPPORTED_CITIES[0];

  const filteredEvents = mockEvents.filter((event) => {
    // Scalable City Filter using aliases and location matching
    if (!matchesCity(event.location, event.city, selectedCityId)) {
      return false;
    }
    if (selectedStatus !== 'all' && event.status !== selectedStatus) {
      return false;
    }
    if (selectedCategory !== 'all' && event.category !== selectedCategory) {
      return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        event.title.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q) ||
        event.location.toLowerCase().includes(q) ||
        event.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen px-6 py-10 max-w-6xl mx-auto select-none">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] live-beacon" />
              Active Hubs
            </span>
            <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              {mockEvents.filter((e) => e.status === 'live').length} Live Rooms Today
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Explore Event Rooms
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] mt-1 max-w-xl">
            Live and upcoming gatherings across Delhi NCR, Bengaluru, Hyderabad, Mumbai, Pune, and expanding cities.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={() => navigate('/create-event')}>
          <Plus size={14} />
          Host a Room
        </Button>
      </motion.div>

      {/* Scalable Multi-City Selection System */}
      <CitySelector
        selectedCityId={selectedCityId}
        onSelectCity={setSelectedCityId}
        events={mockEvents}
      />

      {/* Search & Status Controls Row */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        {/* Search Bar with Clear Button */}
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search by topic, speaker, or venue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-8 py-2.5 rounded-[8px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B] shadow-2xs"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Status Switcher */}
        <div className="flex items-center gap-1 bg-[#F1F5F9] dark:bg-[#111217] p-1 rounded-[8px] border border-[#E2E8F0] dark:border-[#23262F]">
          {(['all', 'live', 'upcoming'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={[
                'px-3 py-1 rounded-[6px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
                selectedStatus === st
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-white font-bold shadow-xs'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              {st === 'all' ? 'All Rooms' : st === 'live' ? '● Live' : 'Upcoming'}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const colorDot =
            cat.id === 'Design'
              ? 'bg-[#EC4899]'
              : cat.id === 'AI'
              ? 'bg-[#8B5CF6]'
              : cat.id === 'Tech'
              ? 'bg-[#6366F1]'
              : cat.id === 'Startup'
              ? 'bg-[#10B981]'
              : cat.id === 'Open Source'
              ? 'bg-[#06B6D4]'
              : cat.id === 'Community'
              ? 'bg-[#F59E0B]'
              : '';

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={[
                'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer border whitespace-nowrap',
                isSelected
                  ? 'bg-[#0F172A] text-white dark:bg-[#1A1C23] dark:text-white dark:border-[#353945] font-bold shadow-xs'
                  : 'bg-white dark:bg-[#111217] text-[#475569] dark:text-[#CBD5E1] border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              {colorDot && (
                <span
                  className={`w-2 h-2 rounded-full ${colorDot} ${isSelected ? 'ring-1 ring-white' : ''}`}
                />
              )}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      ) : (
        /* Sensible Empty State for Selected City / Filters */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 rounded-[18px] bg-white dark:bg-[#111217] border border-dashed border-[#CBD5E1] dark:border-[#23262F] p-8 max-w-xl mx-auto shadow-xs"
        >
          <div className="w-12 h-12 rounded-full bg-[#FFFBEB] dark:bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] mx-auto mb-3.5">
            <MapPin size={22} />
          </div>

          <h3 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white mb-2">
            {selectedCityId !== 'all'
              ? `No active rooms in ${selectedCityObj.name} yet`
              : 'No matching rooms found'}
          </h3>

          <p className="font-sans text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8] mb-6 max-w-md mx-auto leading-relaxed">
            {selectedCityId !== 'all'
              ? `Be the first to host a gathering in ${selectedCityObj.name} and bring local builders together!`
              : 'Try clearing your search query or adjusting your filters.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              variant="accent"
              size="md"
              onClick={() => navigate('/create-event')}
            >
              <Sparkles size={14} />
              <span>Host a Room in {selectedCityId !== 'all' ? selectedCityObj.name : 'Your City'}</span>
            </Button>

            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setSearch('');
                setSelectedCityId('all');
                setSelectedStatus('all');
                setSelectedCategory('all');
              }}
            >
              Reset to All Cities
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
