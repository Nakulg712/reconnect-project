import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Check, Clock } from 'lucide-react';
import { getDiscoverPeople } from '../data/mockPeople';
import { getEventById } from '../data/mockEvents';
import { Avatar } from '../components/common/Avatar';
import { SkillTag } from '../components/common/SkillTag';
import { Button } from '../components/common/Button';

const currentUserEventIds = ['evt-001', 'evt-002', 'evt-005', 'evt-007'];

export const Discover: React.FC = () => {
  const [connectionStates, setConnectionStates] = useState<Record<string, 'none' | 'pending' | 'connected'>>({});

  const discoverList = getDiscoverPeople('user-current', currentUserEventIds);

  const handleConnect = (personId: string) => {
    setConnectionStates((prev) => ({
      ...prev,
      [personId]: 'pending',
    }));
  };

  return (
    <div className="min-h-screen px-6 py-8 max-w-3xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <h1 className="font-serif text-3xl md:text-4xl text-[#242321] mb-2">
          People you've<br />almost met.
        </h1>
        <p className="font-sans text-sm text-[#7A756D]">
          Based on the events you've both attended.
        </p>
      </motion.div>

      {/* People list */}
      <div className="space-y-4">
        {discoverList.map(({ person, sharedEvents, sharedEventCount }, i) => {
          const status = connectionStates[person.id] ?? person.connectionStatus ?? 'none';
          const sharedEventObjects = sharedEvents.map((eid) => getEventById(eid)).filter(Boolean);

          return (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl overflow-hidden hover:border-[#C5BFB4] transition-colors"
            >
              <div className="p-5 flex items-start gap-4">
                <Avatar initials={person.avatar} color={person.avatarColor} size="lg" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-sans font-semibold text-[#242321] text-base">{person.name}</h2>
                      <p className="font-sans text-sm text-[#7A756D]">{person.role}</p>
                      <p className="font-sans text-xs text-[#A09890]">{person.company}</p>
                    </div>

                    {/* Connect button */}
                    <div className="flex-shrink-0">
                      {status === 'none' && (
                        <Button
                          variant="terracotta"
                          size="sm"
                          onClick={() => handleConnect(person.id)}
                          aria-label={`Connect with ${person.name}`}
                        >
                          Connect
                        </Button>
                      )}
                      {status === 'pending' && (
                        <Button variant="secondary" size="sm" disabled>
                          <Clock size={12} />
                          Pending
                        </Button>
                      )}
                      {status === 'connected' && (
                        <Button variant="ghost" size="sm" disabled>
                          <Check size={12} />
                          Connected
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {person.skills.slice(0, 3).map((skill) => (
                      <SkillTag key={skill} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Shared events — the key differentiator */}
              <div className="px-5 pb-4">
                <div className="bg-[#EFE9DE] rounded-lg px-3 py-2.5">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Users size={12} className="text-[#C86B4A]" />
                    <span className="font-sans text-xs font-semibold text-[#C86B4A]">
                      You both attended {sharedEventCount} {sharedEventCount === 1 ? 'event' : 'events'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {sharedEventObjects.map((event) => event && (
                      <div key={event.id} className="flex items-center gap-1.5">
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: event.coverColor }}
                        />
                        <span className="font-sans text-xs text-[#55514A]">{event.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {discoverList.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="font-serif text-xl text-[#242321] mb-2">No one to discover yet</p>
          <p className="font-sans text-sm text-[#7A756D]">Join more events to meet people with shared interests.</p>
        </motion.div>
      )}
    </div>
  );
};
