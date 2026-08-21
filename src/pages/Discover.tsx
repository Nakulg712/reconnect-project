import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users, Filter, Compass } from 'lucide-react';
import { mockPeople } from '../data/mockPeople';
import type { Person } from '../types';
import { PersonCard } from '../components/people/PersonCard';
import { PersonSheet } from '../components/people/PersonSheet';
import { Button } from '../components/common/Button';

export const Discover: React.FC = () => {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [connectedIds, setConnectedIds] = useState<string[]>(['user-ishita']);
  const [pendingIds, setPendingIds] = useState<string[]>([]);
  const [filterSharedOnly, setFilterSharedOnly] = useState(false);

  const peopleWithSharedGround = mockPeople.map((person) => {
    let commonEventsCount = 1;
    let commonEvents = ['Design Systems Summit'];
    if (person.id === 'user-priya') {
      commonEventsCount = 3;
      commonEvents = ['Design Systems Summit', 'AI Builders Meetup', 'React Community Night'];
    } else if (person.id === 'user-rohan') {
      commonEventsCount = 2;
      commonEvents = ['Design Systems Summit', 'AI Builders Meetup'];
    }
    return {
      ...person,
      commonEventsCount,
      commonEvents,
    };
  });

  const displayedPeople = filterSharedOnly
    ? peopleWithSharedGround.filter((p) => p.commonEventsCount > 1)
    : peopleWithSharedGround;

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

        {/* Filter Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterSharedOnly(!filterSharedOnly)}
            className={[
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer border',
              filterSharedOnly
                ? 'bg-[#0F172A] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0E] border-[#0F172A] dark:border-[#F59E0B] font-bold shadow-xs'
                : 'bg-white dark:bg-[#111217] text-[#64748B] dark:text-[#CBD5E1] border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945]',
            ].join(' ')}
          >
            <Filter size={12} className={filterSharedOnly ? 'text-[#F59E0B] dark:text-[#0B0B0E]' : ''} />
            {filterSharedOnly ? 'Multiple Shared Rooms (Active)' : 'Show 2+ Shared Rooms'}
          </button>
        </div>
      </motion.div>

      {/* Narrative Callout Banner */}
      <div className="rounded-[14px] bg-[#F8FAFC] dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-full bg-[#FFFBEB] dark:bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] flex-shrink-0 mt-0.5">
            <Sparkles size={16} />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white leading-tight">
              Shared Ground Illumination
            </h2>
            <p className="font-sans text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5 leading-relaxed">
              Every person below was in a verified room with you. When you reconnect, your shared gatherings are automatically attached to the conversation.
            </p>
          </div>
        </div>
      </div>

      {/* People Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayedPeople.map((person, idx) => {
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
              index={idx}
            />
          );
        })}
      </div>

      {/* Person Sheet / Dossier */}
      <PersonSheet
        person={selectedPerson}
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        onConnect={handleConnect}
        connectionStatus={
          selectedPerson
            ? connectedIds.includes(selectedPerson.id)
              ? 'connected'
              : pendingIds.includes(selectedPerson.id)
              ? 'pending'
              : 'none'
            : 'none'
        }
      />
    </div>
  );
};
