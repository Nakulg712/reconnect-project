import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, UserPlus, Check } from 'lucide-react';
import type { Person } from '../../types';
import { Avatar } from '../common/Avatar';

export interface ResonanceClusterProps {
  people: (Person & { commonEventsCount: number; commonEvents: string[] })[];
  onSelectPerson: (person: Person) => void;
  onConnect: (id: string) => void;
  connectedIds: string[];
}

export const ResonanceCluster: React.FC<ResonanceClusterProps> = ({
  people,
  onSelectPerson,
  onConnect,
  connectedIds,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Center user represents the current attendee
  const activeHoveredPerson = people.find((p) => p.id === hoveredId);

  return (
    <div className="relative w-full rounded-[20px] bg-[#0E0F14] text-white border border-[#23262F] p-6 md:p-8 overflow-hidden shadow-2xl my-6">
      {/* Background Radial Light Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #F59E0B 0%, #6366F1 35%, transparent 70%)',
        }}
      />

      {/* Subtle Orbital Ring Markers */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-52 h-52 rounded-full border border-dashed border-[#F59E0B]/20" />
        <div className="absolute w-84 h-84 rounded-full border border-dashed border-white/10" />
        <div className="absolute w-[460px] h-[460px] rounded-full border border-white/5" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs text-[#F59E0B] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
            <Sparkles size={13} />
            Serendipity Resonance Radar
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            Mutual Room Overlap Map
          </h3>
          <p className="font-sans text-xs text-[#94A3B8] max-w-md mt-1 leading-relaxed">
            Attendees positioned by mutual event frequency. Hover nodes to view shared rooms and craft alignment.
          </p>
        </div>

        {/* Selected Hover Tooltip */}
        <AnimatePresence>
          {activeHoveredPerson && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              className="rounded-[12px] bg-[#181A22] border border-[#F59E0B]/50 p-3.5 flex items-center gap-3 text-left shadow-xl max-w-sm backdrop-blur-md"
            >
              <Avatar initials={activeHoveredPerson.avatar} name={activeHoveredPerson.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-xs font-bold text-white leading-tight truncate">
                  {activeHoveredPerson.name}
                </p>
                <p className="font-sans text-[11px] text-[#94A3B8] truncate">
                  {activeHoveredPerson.role} @ {activeHoveredPerson.company}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="font-mono text-[10px] text-[#F59E0B] font-semibold">
                    {activeHoveredPerson.commonEventsCount} shared gathering{activeHoveredPerson.commonEventsCount > 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPerson(activeHoveredPerson);
                  }}
                  className="p-1.5 rounded-[6px] bg-[#242731] hover:bg-[#353945] text-white text-xs font-mono transition-colors cursor-pointer"
                  title="Open Dossier"
                >
                  <ArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Orbit Cluster Arena */}
      <div className="relative h-76 sm:h-88 w-full flex items-center justify-center">
        {/* Central Ego Anchor (Current User) */}
        <div className="relative z-20 flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-[#F59E0B] border-4 border-[#0E0F14] flex items-center justify-center text-[#0B0B0E] font-display font-black text-sm shadow-[0_0_25px_rgba(245,158,11,0.5)]">
            YOU
          </div>
          <span className="font-mono text-[10px] text-white/80 font-bold mt-1 bg-black/60 px-2 py-0.5 rounded-[4px] backdrop-blur-xs">
            Aarav Mehta
          </span>
        </div>

        {/* Orbiting Attendees positioned by resonance angles */}
        {people.slice(0, 8).map((person, idx) => {
          const total = Math.min(people.length, 8);
          const angle = (idx * (360 / total) - 90) * (Math.PI / 180);
          // Distance based on commonEventsCount (closer = more shared rooms)
          const dist = person.commonEventsCount >= 3 ? 90 : person.commonEventsCount === 2 ? 135 : 175;
          const x = Math.cos(angle) * dist;
          const y = Math.sin(angle) * dist;
          const isHovered = hoveredId === person.id;
          const isConnected = connectedIds.includes(person.id);

          return (
            <motion.div
              key={person.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.05, type: 'spring', stiffness: 260 }}
              onMouseEnter={() => setHoveredId(person.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectPerson(person)}
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
              className="absolute z-30 cursor-pointer flex flex-col items-center group"
            >
              {/* Connection Vector Line on Hover */}
              {isHovered && (
                <svg className="absolute inset-0 pointer-events-none overflow-visible w-full h-full">
                  <line
                    x1="0"
                    y1="0"
                    x2={-x}
                    y2={-y}
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    className="opacity-80 animate-pulse"
                  />
                </svg>
              )}

              {/* Node Avatar */}
              <div
                className={[
                  'rounded-full p-0.5 transition-all duration-200 border-2',
                  isHovered
                    ? 'scale-125 border-[#F59E0B] shadow-[0_0_20px_rgba(245,158,11,0.7)]'
                    : person.commonEventsCount > 1
                    ? 'border-[#F59E0B]/80 shadow-md'
                    : 'border-white/20',
                ].join(' ')}
              >
                <Avatar initials={person.avatar} name={person.name} size="sm" isConnected={isConnected} />
              </div>

              <span
                className={[
                  'font-mono text-[9.5px] font-medium mt-1 px-1.5 py-0.5 rounded-[4px] backdrop-blur-xs whitespace-nowrap transition-colors',
                  isHovered
                    ? 'bg-[#F59E0B] text-[#0B0B0E] font-bold'
                    : 'bg-black/60 text-white/90 group-hover:text-[#F59E0B]',
                ].join(' ')}
              >
                {person.name.split(' ')[0]} ({person.commonEventsCount})
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
export default ResonanceCluster;
