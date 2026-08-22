import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MessageSquare, MapPin, Sparkles, X, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockConnections } from '../data/mockConnections';
import { mockPeople } from '../data/mockPeople';
import type { Person } from '../types';
import { Avatar } from '../components/common/Avatar';
import { Button } from '../components/common/Button';
import { PersonModal } from '../components/people/PersonModal';

export const Connections: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'recent' | 'pending'>('all');
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  const connectionsWithPeople = mockConnections.map((conn) => {
    const person = mockPeople.find((p) => p.id === conn.personId) || {
      id: conn.personId,
      name: 'Ishita Rao',
      role: 'Design Systems Lead',
      company: 'Zepto',
      avatar: 'IR',
      skills: ['Design Tokens', 'Figma', 'React'],
      bio: 'Leading design systems at Zepto.',
      eventIds: [conn.metAtEventId],
      connectionStatus: 'connected' as const,
    };
    return {
      ...conn,
      person: {
        ...person,
        connectionStatus: 'connected' as const,
      },
    };
  });

  const filtered = connectionsWithPeople.filter((conn) => {
    if (activeTab === 'pending') return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        conn.person.name.toLowerCase().includes(q) ||
        conn.person.role.toLowerCase().includes(q) ||
        conn.metAtEventTitle.toLowerCase().includes(q)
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
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] border border-[#10B981]/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              The Living Rolodex
            </span>
            <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              {connectionsWithPeople.length} Permanent Threads
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Connections
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] mt-1 max-w-xl">
            Every person you met in real life, permanently anchored to the exact room and moment.
          </p>
        </div>

        {/* Morning After Synthesis Card */}
        <div className="p-4 rounded-[12px] bg-[#FFFBEB] dark:bg-[#111217] border border-[#F59E0B]/30 max-w-xs text-left shadow-2xs">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#F59E0B] mb-1 flex items-center gap-1">
            <Sparkles size={11} className="text-[#F59E0B]" /> Morning-After Cue
          </p>
          <p className="font-sans text-xs text-[#92400E] dark:text-[#CBD5E1]">
            Follow up with <strong className="text-[#0F172A] dark:text-white">Aarav Mehta</strong> about custom design tokens before the weekend.
          </p>
        </div>
      </motion.div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search connections by name or event..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-8 py-2.5 rounded-[8px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B] shadow-2xs"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-[#F1F5F9] dark:bg-[#111217] p-1 rounded-[8px] border border-[#E2E8F0] dark:border-[#23262F]">
          <button
            onClick={() => setActiveTab('all')}
            className={[
              'px-3.5 py-1 rounded-[6px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
              activeTab === 'all'
                ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-white font-bold shadow-xs'
                : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
            ].join(' ')}
          >
            All ({connectionsWithPeople.length})
          </button>
          <button
            onClick={() => setActiveTab('recent')}
            className={[
              'px-3.5 py-1 rounded-[6px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
              activeTab === 'recent'
                ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-white font-bold shadow-xs'
                : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
            ].join(' ')}
          >
            This Week
          </button>
        </div>
      </div>

      {/* Connections List */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((conn) => (
            <div
              key={conn.id}
              onClick={() => setSelectedPerson(conn.person)}
              className="group cursor-pointer rounded-[14px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:border-[#F59E0B] dark:hover:border-[#F59E0B] hover:shadow-md"
              style={{
                boxShadow:
                  '0 1px 3px rgba(15, 23, 42, 0.03), inset 0 1px 0 rgba(255, 255, 255, 1)',
              }}
            >
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <Avatar
                  initials={conn.person.avatar}
                  name={conn.person.name}
                  size="md"
                  isConnected
                />

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-white group-hover:text-[#F59E0B] transition-colors truncate">
                      {conn.person.name}
                    </h3>
                    <span className="font-mono text-[10px] text-[#94A3B8] uppercase">
                      · {conn.person.company}
                    </span>
                  </div>

                  <p className="font-sans text-xs text-[#475569] dark:text-[#94A3B8] truncate mt-0.5">
                    {conn.person.role}
                  </p>

                  {/* Met At Event Anchor Badge */}
                  <div className="flex items-center gap-1.5 mt-1.5 font-mono text-[11px] text-[#F59E0B]">
                    <MapPin size={11} />
                    <span>Met at {conn.metAtEventTitle}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: View Profile & Message Thread */}
              <div className="flex items-center gap-2.5 self-end sm:self-center">
                <span className="font-mono text-[11px] text-[#94A3B8] hidden md:inline mr-1">
                  {conn.connectedAt}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPerson(conn.person);
                  }}
                  className="hidden sm:inline-flex"
                >
                  <User size={13} />
                  <span>View Profile</span>
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/chat/${conn.person.id}`);
                  }}
                >
                  <MessageSquare size={13} className="text-[#0F172A] dark:text-white" />
                  <span>Message Thread</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 rounded-[14px] bg-white dark:bg-[#111217] border border-dashed border-[#CBD5E1] dark:border-[#23262F] p-8">
          <p className="font-display text-2xl font-bold text-[#0F172A] dark:text-white mb-2">No connections found</p>
          <p className="font-sans text-sm text-[#64748B] dark:text-[#94A3B8] mb-6">
            Join active event rooms to meet and connect with attendees.
          </p>
          <Button variant="primary" onClick={() => navigate('/explore')}>
            Explore Live Rooms
          </Button>
        </div>
      )}

      {/* Person Profile Dossier Modal */}
      <PersonModal
        person={selectedPerson}
        isOpen={Boolean(selectedPerson)}
        onClose={() => setSelectedPerson(null)}
        onOpenChat={(id) => navigate(`/chat/${id}`)}
      />
    </div>
  );
};
export default Connections;
