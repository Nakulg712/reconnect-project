import React, { useRef, useState } from 'react';
import type { Person } from '../../types';
import { Compass, Sparkles, Users, Layers } from 'lucide-react';

interface SpatialPresenceCanvasProps {
  attendees: Person[];
  currentUserId?: string;
  onSelectPerson: (person: Person) => void;
  selectedPersonId?: string | null;
}

interface ClusterNode {
  person: Person;
  x: number;
  y: number;
  cluster: string;
  color: string;
  glow: string;
  size: number;
}

export const SpatialPresenceCanvas: React.FC<SpatialPresenceCanvasProps> = ({
  attendees,
  currentUserId,
  onSelectPerson,
  selectedPersonId,
}) => {
  const [hoveredPerson, setHoveredPerson] = useState<Person | null>(null);
  const [activeCluster, setActiveCluster] = useState<string>('All');

  const clusters = ['All', 'AI & Models', 'Design & Systems', 'Engineering', 'Founders'];

  const nodes: ClusterNode[] = attendees.map((person, index) => {
    let cluster = 'Founders';
    let color = '#F59E0B'; // Amber
    let glow = 'rgba(245, 158, 11, 0.4)';
    const skillsStr = person.skills.join(' ').toLowerCase();

    if (skillsStr.includes('figma') || skillsStr.includes('design') || skillsStr.includes('ui') || skillsStr.includes('tokens')) {
      cluster = 'Design & Systems';
      color = '#EC4899'; // Rose
      glow = 'rgba(236, 72, 153, 0.4)';
    } else if (skillsStr.includes('ai') || skillsStr.includes('llm') || skillsStr.includes('nlp') || skillsStr.includes('python')) {
      cluster = 'AI & Models';
      color = '#8B5CF6'; // Violet
      glow = 'rgba(139, 92, 246, 0.4)';
    } else if (skillsStr.includes('react') || skillsStr.includes('typescript') || skillsStr.includes('node') || skillsStr.includes('system')) {
      cluster = 'Engineering';
      color = '#06B6D4'; // Cyan
      glow = 'rgba(6, 182, 212, 0.4)';
    }

    // Circular isometric projection
    const angle = (index / attendees.length) * Math.PI * 2 + (index % 2 === 0 ? 0.25 : -0.25);
    const radius = 105 + (index % 3) * 45;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.62;

    return {
      person,
      x,
      y,
      cluster,
      color,
      glow,
      size: person.id === currentUserId ? 44 : 38,
    };
  });

  const filteredNodes =
    activeCluster === 'All' ? nodes : nodes.filter((n) => n.cluster === activeCluster);

  return (
    <div className="relative w-full rounded-[18px] bg-[#111217] border border-[#23262F] overflow-hidden text-white shadow-xl select-none">
      {/* Top Cluster Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#23262F] bg-[#0B0B0E]/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F59E0B] live-beacon" />
          <span className="font-display text-sm font-bold tracking-tight">
            Spatial Presence Arena
          </span>
          <span className="font-mono text-xs text-[#94A3B8]">
            ({attendees.length} active in room)
          </span>
        </div>

        {/* Cluster Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {clusters.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCluster(c)}
              className={[
                'px-3 py-1 rounded-[6px] font-mono text-[11px] transition-all cursor-pointer border',
                activeCluster === c
                  ? 'bg-[#F59E0B] text-[#0B0B0E] border-[#F59E0B] font-bold shadow-xs'
                  : 'bg-[#1A1C23] text-[#94A3B8] border-[#23262F] hover:text-white',
              ].join(' ')}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* 2.5D Spatial Topology Canvas */}
      <div
        className="relative w-full h-[340px] sm:h-[400px] flex items-center justify-center overflow-hidden touch-pan-y"
        style={{
          perspective: '800px',
          backgroundImage:
            'radial-gradient(circle at center, rgba(245, 158, 11, 0.08) 0%, transparent 65%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 36px 36px, 36px 36px',
        }}
      >
        {/* Central Stage Hub */}
        <div
          className="absolute w-28 h-28 rounded-full border border-dashed border-[#F59E0B]/30 flex flex-col items-center justify-center text-center pointer-events-none"
          style={{ transform: 'rotateX(45deg) scale(1.05)' }}
        >
          <Compass className="w-5 h-5 text-[#F59E0B] mb-1 opacity-80" />
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#94A3B8] font-semibold">
            Center Stage
          </span>
        </div>

        {/* Isometric Proximity Rings */}
        <div
          className="absolute w-[290px] h-[290px] rounded-full border border-[#23262F] pointer-events-none"
          style={{ transform: 'rotateX(55deg)' }}
        />
        <div
          className="absolute w-[460px] h-[460px] rounded-full border border-[#23262F]/60 pointer-events-none"
          style={{ transform: 'rotateX(55deg)' }}
        />

        {/* Spatial Presence Nodes */}
        {filteredNodes.map((node) => {
          const isSelected = selectedPersonId === node.person.id;
          const isHovered = hoveredPerson?.id === node.person.id;
          const isSelf = currentUserId === node.person.id;

          return (
            <div
              key={node.person.id}
              onClick={() => onSelectPerson(node.person)}
              onMouseEnter={() => setHoveredPerson(node.person)}
              onMouseLeave={() => setHoveredPerson(null)}
              className="absolute cursor-pointer transition-all duration-300 ease-out group"
              style={{
                transform: `translate(${node.x}px, ${node.y}px) ${
                  isHovered || isSelected ? 'scale(1.22) translateY(-10px)' : 'scale(1)'
                }`,
                zIndex: isHovered || isSelected ? 40 : 10,
              }}
            >
              {/* Radial Topic Glow */}
              <div
                className="absolute -inset-2 rounded-full blur-md opacity-40 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: node.color }}
              />

              {/* Node Avatar */}
              <div
                className={[
                  'relative rounded-full flex items-center justify-center shadow-lg border transition-all',
                  isSelected
                    ? 'ring-4 ring-[#F59E0B] border-white'
                    : 'border-white/30 group-hover:border-white',
                ].join(' ')}
                style={{
                  width: `${node.size}px`,
                  height: `${node.size}px`,
                  backgroundColor: node.color,
                }}
              >
                <span className="font-sans font-bold text-xs text-white">
                  {node.person.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </span>

                {isSelf && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#10B981] ring-2 ring-[#111217]" />
                )}
              </div>

              {/* Mini Hover Dossier Tag */}
              {(isHovered || isSelected) && (
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2.5 px-3 py-1.5 rounded-[8px] bg-[#0B0B0E] border border-[#23262F] whitespace-nowrap shadow-2xl z-50 pointer-events-none">
                  <p className="font-sans text-xs font-bold text-white flex items-center gap-1">
                    <span>{node.person.name}</span>
                    {isSelf && <span className="text-[#10B981] text-[10px]">(You)</span>}
                  </p>
                  <p className="font-mono text-[10px] text-[#F59E0B]">
                    {node.person.role} · {node.cluster}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Instructions */}
      <div className="flex items-center justify-between px-5 py-2.5 bg-[#0B0B0E] border-t border-[#23262F] text-[11px] font-mono text-[#94A3B8]">
        <span>Tap attendee node to view dossier & connect</span>
        <span className="text-[#F59E0B] font-semibold">● Spatial 2.5D Proximity</span>
      </div>
    </div>
  );
};
