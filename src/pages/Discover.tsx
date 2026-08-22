import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Filter,
  Users,
  Orbit,
  Grid,
  Search,
} from 'lucide-react';
import { mockPeople } from '../data/mockPeople';
import type { Person } from '../types';
import { PersonCard } from '../components/people/PersonCard';
import { PersonSheet } from '../components/people/PersonSheet';
import { ResonanceCluster } from '../components/discover/ResonanceCluster';

export const Discover: React.FC = () => {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [connectedIds, setConnectedIds] = useState<string[]>(['user-ishita']);
  const [pendingIds, setPendingIds] = useState<string[]>([]);
  const [filterSharedOnly, setFilterSharedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'radar' | 'grid'>('radar');

  const peopleWithSharedGround = useMemo(() => {
    return mockPeople.map((person) => {
      let commonEventsCount = 1;
      let commonEvents = ['Design Systems Summit'];
      if (person.id === 'user-priya') {
        commonEventsCount = 3;
        commonEvents = ['Design Systems Summit', 'AI Builders Meetup', 'React Community Night'];
      } else if (person.id === 'user-rohan') {
        commonEventsCount = 2;
        commonEvents = ['Design Systems Summit', 'AI Builders Meetup'];
      } else if (person.id === 'user-kabir') {
        commonEventsCount = 2;
        commonEvents = ['Design Systems Summit', 'Founders & Funders Mixer'];
      }
      return {
        ...person,
        commonEventsCount,
        commonEvents,
      };
    });
  }, []);

  const filteredPeople = useMemo(() => {
    return peopleWithSharedGround.filter((person) => {
      const matchesShared = !filterSharedOnly || person.commonEventsCount >= 2;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        person.name.toLowerCase().includes(q) ||
        person.role.toLowerCase().includes(q) ||
        person.company.toLowerCase().includes(q) ||
        person.skills.some((s) => s.toLowerCase().includes(q));

      return matchesShared && matchesSearch;
    });
  }, [peopleWithSharedGround, filterSharedOnly, searchQuery]);

  const highOverlapCount = peopleWithSharedGround.filter((p) => p.commonEventsCount >= 2).length;

  const handleConnect = (id: string) => {
    if (connectedIds.includes(id) || pendingIds.includes(id)) return;
    setPendingIds((prev) => [...prev, id]);
  };

  const handleOpenProfile = (person: Person) => {
    setSelectedPerson(person);
    setIsSheetOpen(true);
  };

  return (
    <div className="min-h-screen px-6 py-10 max-w-6xl mx-auto select-none">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <Sparkles size={11} className="text-[#F59E0B]" />
              Shared Ground Engine
            </span>
            <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              Serendipity across rooms
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Discover
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] mt-1 max-w-xl">
            People you've been in the same room with across gatherings in Delhi, Bengaluru, and Hyderabad.
          </p>
        </div>

        {/* View Mode & Filter Toggles */}
        <div className="flex items-center gap-2.5">
          {/* Radar vs Grid Switcher */}
          <div className="inline-flex items-center p-1 rounded-[8px] bg-[#F1F5F9] dark:bg-[#111217] border border-[#E2E8F0] dark:border-[#23262F] gap-1">
            <button
              onClick={() => setViewMode('radar')}
              className={[
                'flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] font-mono text-xs font-bold transition-all cursor-pointer',
                viewMode === 'radar'
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F59E0B] shadow-2xs'
                  : 'text-[#64748B] dark:text-[#94A3B8]',
              ].join(' ')}
            >
              <Orbit size={12} className={viewMode === 'radar' ? 'text-[#F59E0B]' : ''} />
              <span>Radar</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={[
                'flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] font-mono text-xs font-bold transition-all cursor-pointer',
                viewMode === 'grid'
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F59E0B] shadow-2xs'
                  : 'text-[#64748B] dark:text-[#94A3B8]',
              ].join(' ')}
            >
              <Grid size={12} className={viewMode === 'grid' ? 'text-[#F59E0B]' : ''} />
              <span>Grid</span>
            </button>
          </div>

          <button
            onClick={() => setFilterSharedOnly(!filterSharedOnly)}
            className={[
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer border',
              filterSharedOnly
                ? 'bg-[#0F172A] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0E] border-[#0F172A] dark:border-[#F59E0B] font-bold shadow-xs'
                : 'bg-white dark:bg-[#111217] text-[#64748B] dark:text-[#CBD5E1] border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945]',
            ].join(' ')}
          >
            <Filter size={12} className={filterSharedOnly ? 'text-[#F59E0B] dark:text-[#0B0B0E]' : ''} />
            {filterSharedOnly ? '2+ Shared (Active)' : 'Filter 2+ Shared'}
          </button>
        </div>
      </motion.div>

      {/* Search Input Filter */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, craft, company, or skill..."
            className="w-full pl-10 pr-4 py-2 rounded-[10px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B] shadow-2xs"
          />
        </div>
      </div>

      {/* Interactive Serendipity Resonance Radar */}
      {viewMode === 'radar' && (
        <ResonanceCluster
          people={filteredPeople}
          onSelectPerson={handleOpenProfile}
          onConnect={handleConnect}
          connectedIds={connectedIds}
        />
      )}

      {/* Narrative Callout Banner */}
      <div className="rounded-[14px] bg-[#F8FAFC] dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-full bg-[#FFFBEB] dark:bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] shrink-0 mt-0.5">
            <Sparkles size={16} />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white leading-tight">
              {highOverlapCount} attendees share 2 or more event rooms with you
            </h2>
            <p className="font-sans text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              High-overlap connections are 4.8x more likely to convert into active collaborators.
            </p>
          </div>
        </div>
      </div>

      {/* People Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPeople.map((person, index) => {
          const status = connectedIds.includes(person.id)
            ? 'connected'
            : pendingIds.includes(person.id)
            ? 'pending'
            : 'none';

          return (
            <PersonCard
              key={person.id}
              person={person}
              connectionStatus={status}
              onConnect={handleConnect}
              onViewProfile={handleOpenProfile}
              index={index}
            />
          );
        })}
      </div>

      {filteredPeople.length === 0 && (
        <div className="py-16 text-center rounded-[14px] bg-[#F8FAFC] dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-8">
          <Users size={32} className="mx-auto text-[#94A3B8] mb-3" />
          <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-white mb-1">
            No matching attendees found
          </h3>
          <p className="font-sans text-xs text-[#64748B] dark:text-[#94A3B8] mb-4">
            Try adjusting your search query or reset the 2+ shared rooms filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setFilterSharedOnly(false);
            }}
            className="px-4 py-2 rounded-[8px] bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] font-mono text-xs font-bold transition-all cursor-pointer shadow-xs"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Slide-over Profile Dossier */}
      <PersonSheet
        person={selectedPerson}
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        connectionStatus={
          selectedPerson
            ? connectedIds.includes(selectedPerson.id)
              ? 'connected'
              : pendingIds.includes(selectedPerson.id)
              ? 'pending'
              : 'none'
            : 'none'
        }
        onConnect={(id) => handleConnect(id)}
      />
    </div>
  );
};
export default Discover;
