import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ConnectionCard } from '../components/connections/ConnectionCard';
import type { Connection } from '../types';

const mockConnections: Connection[] = [
  {
    id: 'conn-001',
    personId: 'user-aarav',
    metAtEventId: 'evt-001',
    metAtEventTitle: 'Design Systems Summit',
    status: 'connected',
    connectedAt: 'Aug 18, 2026',
    lastMessageAt: 'Aug 18, 2026',
    lastMessage: 'Happy to share the token architecture we use at Groww.',
    thread: [],
  },
  {
    id: 'conn-002',
    personId: 'user-ishita',
    metAtEventId: 'evt-001',
    metAtEventTitle: 'Design Systems Summit',
    status: 'connected',
    connectedAt: 'Aug 18, 2026',
    lastMessage: 'The talk on semantic tokens was excellent!',
    thread: [],
  },
  {
    id: 'conn-003',
    personId: 'user-priya',
    metAtEventId: 'evt-001',
    metAtEventTitle: 'Design Systems Summit',
    status: 'connected',
    connectedAt: 'Aug 18, 2026',
    thread: [],
  },
  {
    id: 'conn-004',
    personId: 'user-rohan',
    metAtEventId: 'evt-005',
    metAtEventTitle: 'Open Source India Night',
    status: 'pending',
    connectedAt: 'Aug 10, 2026',
    thread: [],
  },
];

const tabs = [
  { id: 'connected', label: 'Connected' },
  { id: 'pending', label: 'Pending' },
];

export const Connections: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'connected' | 'pending'>('connected');

  const connected = mockConnections.filter((c) => c.status === 'connected');
  const pending = mockConnections.filter((c) => c.status === 'pending');
  const displayed = activeTab === 'connected' ? connected : pending;

  return (
    <div className="min-h-screen px-6 py-8 max-w-3xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="font-serif text-3xl md:text-4xl text-[#242321] mb-2">Connections</h1>
        <p className="font-sans text-sm text-[#7A756D]">
          People you met — and where you met them.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#EFE9DE] p-1 rounded-lg w-fit mb-8">
        {tabs.map(({ id, label }) => {
          const count = id === 'connected' ? connected.length : pending.length;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id as 'connected' | 'pending')}
              aria-pressed={activeTab === id}
              className={`
                relative px-5 py-2 rounded-md font-sans text-sm font-medium transition-colors
                ${activeTab === id ? 'bg-[#F7F4EE] text-[#242321] shadow-sm' : 'text-[#7A756D] hover:text-[#55514A]'}
              `}
            >
              {label}
              {count > 0 && (
                <span className="ml-1.5 font-sans text-xs text-[#A09890]">{count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* List */}
      {displayed.length > 0 ? (
        <div className="space-y-3">
          {displayed.map((connection, i) => (
            <ConnectionCard key={connection.id} connection={connection} index={i} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="font-serif text-xl text-[#242321] mb-2">
            {activeTab === 'pending' ? 'No pending requests' : 'No connections yet'}
          </p>
          <p className="font-sans text-sm text-[#7A756D]">
            {activeTab === 'pending'
              ? 'Your sent requests will appear here.'
              : 'Connect with people at events to see them here.'}
          </p>
        </motion.div>
      )}
    </div>
  );
};
