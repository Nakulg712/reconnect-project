import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Users,
  MessageCircle,
  MapPin,
  Sparkles,
  QrCode,
  Orbit,
  Layers,
} from 'lucide-react';
import Hero35 from '../components/home/Hero35';
import { ShaderCard } from '../components/ui/shader-card';
import { RotatingCards, type RotatingCardItem } from '../components/ui/rotating-cards';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import { QRPortalModal } from '../components/events/QRPortalModal';
import { mockEvents } from '../data/mockEvents';

const JOURNEY_STEPS = [
  {
    step: '01',
    stamp: 'AT THE GATHERING',
    headline: 'Zero-Friction Scan In',
    body: 'Walk up to any screen or badge, point your camera, and enter the active room in < 800ms. No app downloads, no password walls.',
    icon: QrCode,
    accent: 'text-[#F59E0B]',
    bg: 'bg-[#FFFBEB] dark:bg-[#F59E0B]/10',
    border: 'border-[#FDE68A] dark:border-[#F59E0B]/30',
    restingTilt: -2.2,
    restingY: 6,
    paddingClass: 'p-6 pb-7',
  },
  {
    step: '02',
    stamp: 'IN THE ROOM',
    headline: 'Spatial Proximity Discovery',
    body: 'See who is in the room clustered by topic and craft. Instantly discover attendees with shared interests and mutual acquaintances.',
    icon: Users,
    accent: 'text-[#8B5CF6]',
    bg: 'bg-[#F5F3FF] dark:bg-[#8B5CF6]/10',
    border: 'border-[#DDD6FE] dark:border-[#8B5CF6]/30',
    restingTilt: 1.8,
    restingY: -10,
    paddingClass: 'p-6 pt-7 pb-6',
  },
  {
    step: '03',
    stamp: 'THE IRL SPARK',
    headline: '1-Second Memory Stamp',
    body: 'Met someone great? Attach a private memory note so you never forget why you connected.',
    icon: Sparkles,
    accent: 'text-[#EC4899]',
    bg: 'bg-[#FDF2F8] dark:bg-[#EC4899]/10',
    border: 'border-[#FBCFE8] dark:border-[#EC4899]/30',
    restingTilt: -1.6,
    restingY: 10,
    paddingClass: 'p-6 pb-8',
  },
  {
    step: '04',
    stamp: 'AFTER THE EVENT',
    headline: 'Context-Permanent Threads',
    body: 'When you open your messages days later, the event, timestamp, and discussion topics remain permanently embedded.',
    icon: MessageCircle,
    accent: 'text-[#10B981]',
    bg: 'bg-[#ECFDF5] dark:bg-[#10B981]/10',
    border: 'border-[#A7F3D0] dark:border-[#10B981]/30',
    restingTilt: 2.4,
    restingY: -6,
    paddingClass: 'p-6 pt-8 pb-6',
  },
];

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [hoveredStage, setHoveredStage] = useState<string | null>(null);
  const [stageViewMode, setStageViewMode] = useState<'3d-orbit' | 'loose-stack'>('3d-orbit');
  const [roomCode, setRoomCode] = useState('');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const liveEvent = mockEvents[0]; // Design Systems Summit

  const handleJoinByCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomCode.trim()) return;
    navigate(`/events/evt-001`);
  };

  // 3D Rotating Card Items
  const rotatingStageItems: RotatingCardItem[] = JOURNEY_STEPS.map((step) => {
    const Icon = step.icon;
    return {
      id: step.step,
      content: (
        <div className="p-6 flex flex-col justify-between h-full bg-white dark:bg-[#111217] rounded-[18px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-[#1A1C23] px-2.5 py-0.5 rounded-[4px] border border-[#E2E8F0] dark:border-[#23262F]">
                STAGE {step.step}
              </span>
              <div className={`w-8 h-8 rounded-[8px] ${step.bg} ${step.border} border flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${step.accent}`} />
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] font-bold block mb-1">
              {step.stamp}
            </span>
            <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-white mb-2 leading-snug">
              {step.headline}
            </h3>
            <p className="font-sans text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {step.body}
            </p>
          </div>
        </div>
      ),
    };
  });

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#0B0B0E] text-[#0F172A] dark:text-[#F8FAFC] selection:bg-[#F59E0B]/20 selection:text-[#B45309] overflow-x-hidden transition-colors">
      {/* 3D Animated Hero (Watermelon UI Hero35 Component with Cinematic Atmosphere) */}
      <Hero35 onOpenQRScan={() => setIsQRModalOpen(true)} />

      {/* 6-Digit Room PIN Fast-Track Entry Section with ShaderCard Spotlight */}
      <section className="py-12 bg-white dark:bg-[#111217] border-y border-[#E2E4E9] dark:border-[#23262F]">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-bold block mb-1">
              ● Fast-Track Room Check-in
            </span>
            <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-white">
              Already at an event? Enter your 6-digit room PIN
            </h3>
          </div>

          <form onSubmit={handleJoinByCode} className="flex items-center gap-2.5 w-full md:w-auto">
            <input
              type="text"
              placeholder="e.g. 849201"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              className="w-full md:w-56 px-4 py-2.5 rounded-[8px] bg-[#FAFAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-mono text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B] shadow-2xs"
            />
            <Button variant="primary" size="md" type="submit">
              Join Room
            </Button>
          </form>
        </div>
      </section>

      {/* The 4-Stage Visual Narrative Section — React Bits 3D Rotating Cards Carousel & Loose Stack */}
      <section className="py-24 max-w-6xl mx-auto px-6 md:px-10 overflow-visible">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[6px] bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#475569] dark:text-[#94A3B8] font-mono text-xs uppercase tracking-wider font-semibold border border-[#E2E8F0] dark:border-[#23262F] mb-3">
            The Architecture of Connection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white leading-tight mb-4">
            Designed for the energy of the room and the clarity of the morning after.
          </h2>

          {/* Interactive Mode Switcher: 3D Orbit vs Loose Stack */}
          <div className="inline-flex items-center p-1 rounded-[10px] bg-[#F1F5F9] dark:bg-[#111217] border border-[#E2E8F0] dark:border-[#23262F] gap-1">
            <button
              onClick={() => setStageViewMode('3d-orbit')}
              className={[
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] font-mono text-xs font-bold transition-all cursor-pointer',
                stageViewMode === '3d-orbit'
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F59E0B] shadow-xs'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              <Orbit size={13} className={stageViewMode === '3d-orbit' ? 'text-[#F59E0B]' : ''} />
              <span>3D Circular Orbit</span>
            </button>

            <button
              onClick={() => setStageViewMode('loose-stack')}
              className={[
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] font-mono text-xs font-bold transition-all cursor-pointer',
                stageViewMode === 'loose-stack'
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F59E0B] shadow-xs'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              <Layers size={13} className={stageViewMode === 'loose-stack' ? 'text-[#F59E0B]' : ''} />
              <span>Loose Card Stack</span>
            </button>
          </div>
        </div>

        {/* View Mode 1: 3D Draggable Rotating Cards Carousel */}
        {stageViewMode === '3d-orbit' ? (
          <div className="w-full flex justify-center py-2">
            <RotatingCards
              items={rotatingStageItems}
              radius={380}
              cardWidth={300}
              cardHeight={320}
              autoPlay={true}
              autoPlaySpeed={10}
              pauseOnHover={true}
            />
          </div>
        ) : (
          /* View Mode 2: 4 Stage Cards Scattered Stack with Tilt-Resolution Hover Motion */
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 py-4 items-start relative"
            onMouseLeave={() => setHoveredStage(null)}
          >
            {JOURNEY_STEPS.map((step) => {
              const Icon = step.icon;
              const isHovered = hoveredStage === step.step;
              const isDimmed = hoveredStage !== null && !isHovered;

              return (
                <motion.div
                  key={step.step}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredStage(step.step)}
                  onFocus={() => setHoveredStage(step.step)}
                  onBlur={() => setHoveredStage(null)}
                  animate={
                    shouldReduceMotion
                      ? {
                          opacity: isDimmed ? 0.6 : 1,
                          borderColor: isHovered ? '#F59E0B' : undefined,
                        }
                      : {
                          rotate: isHovered ? 0 : isDimmed ? step.restingTilt * 1.15 : step.restingTilt,
                          y: isHovered ? -18 : isDimmed ? step.restingY + 4 : step.restingY,
                          scale: isHovered ? 1.05 : isDimmed ? 0.96 : 1,
                          opacity: isDimmed ? 0.6 : 1,
                          zIndex: isHovered ? 30 : 10,
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 22,
                    mass: 0.9,
                  }}
                  className={[
                    'rounded-[16px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F]',
                    'flex flex-col justify-between shadow-xs cursor-pointer select-none',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]',
                    'transition-colors relative origin-center',
                    step.paddingClass,
                  ].join(' ')}
                  style={{
                    boxShadow: isHovered
                      ? '0 25px 50px -12px rgba(15, 23, 42, 0.28), 0 0 0 1px rgba(245, 158, 11, 0.35), inset 0 1px 0 rgba(255, 255, 255, 1)'
                      : '0 4px 14px -3px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-[#1A1C23] px-2.5 py-0.5 rounded-[4px] border border-[#E2E8F0] dark:border-[#23262F]">
                        STAGE {step.step}
                      </span>
                      <motion.div
                        animate={{
                          scale: isHovered && !shouldReduceMotion ? 1.2 : 1,
                          rotate: isHovered && !shouldReduceMotion ? -step.restingTilt : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className={`w-8 h-8 rounded-[8px] ${step.bg} ${step.border} border flex items-center justify-center`}
                      >
                        <Icon className={`w-4 h-4 ${step.accent}`} />
                      </motion.div>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#94A3B8] font-bold block mb-1">
                      {step.stamp}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-white mb-2 leading-snug">
                      {step.headline}
                    </h3>
                    <p className="font-sans text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Rooms Showcase with React Bits ShaderCard */}
      <section className="py-16 bg-white dark:bg-[#111217] border-t border-[#E2E4E9] dark:border-[#23262F]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] font-mono text-xs font-semibold border border-[#F59E0B]/30 mb-2">
                Featured Rooms
              </span>
              <h2 className="font-display text-3xl font-extrabold text-[#0F172A] dark:text-white">
                Gatherings happening this week
              </h2>
            </div>
            <Button variant="secondary" onClick={() => navigate('/explore')}>
              View All Rooms ({mockEvents.length}) <ArrowRight size={14} />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Top Event 1 rendered with animated ShaderCard */}
            <ShaderCard
              shaderVariant="amber-glow"
              className="cursor-pointer min-h-[220px]"
              onClick={() => navigate(`/events/${mockEvents[0].id}`)}
            >
              <div className="flex items-center justify-between mb-3">
                <StatusBadge status={mockEvents[0].status} size="sm" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold">
                  {mockEvents[0].category} · Live Shader Room
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2 line-clamp-1">
                {mockEvents[0].title}
              </h3>
              <p className="font-mono text-xs text-white/75 flex items-center gap-1.5 mb-4">
                <MapPin size={12} className="text-[#F59E0B]" />
                <span className="truncate">{mockEvents[0].location}</span>
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-white/15 font-mono text-xs text-white/80">
                <span>{mockEvents[0].date}</span>
                <span className="text-[#F59E0B] font-bold">Enter Room →</span>
              </div>
            </ShaderCard>

            {/* Event 2 */}
            <ShaderCard
              shaderVariant="indigo-wave"
              className="cursor-pointer min-h-[220px]"
              onClick={() => navigate(`/events/${mockEvents[1].id}`)}
            >
              <div className="flex items-center justify-between mb-3">
                <StatusBadge status={mockEvents[1].status} size="sm" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A5B4FC] font-bold">
                  {mockEvents[1].category}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2 line-clamp-1">
                {mockEvents[1].title}
              </h3>
              <p className="font-mono text-xs text-white/75 flex items-center gap-1.5 mb-4">
                <MapPin size={12} className="text-[#6366F1]" />
                <span className="truncate">{mockEvents[1].location}</span>
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-white/15 font-mono text-xs text-white/80">
                <span>{mockEvents[1].date}</span>
                <span className="text-[#A5B4FC] font-bold">Enter Room →</span>
              </div>
            </ShaderCard>

            {/* Event 3 */}
            <ShaderCard
              shaderVariant="emerald-spark"
              className="cursor-pointer min-h-[220px]"
              onClick={() => navigate(`/events/${mockEvents[2].id}`)}
            >
              <div className="flex items-center justify-between mb-3">
                <StatusBadge status={mockEvents[2].status} size="sm" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#6EE7B7] font-bold">
                  {mockEvents[2].category}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2 line-clamp-1">
                {mockEvents[2].title}
              </h3>
              <p className="font-mono text-xs text-white/75 flex items-center gap-1.5 mb-4">
                <MapPin size={12} className="text-[#10B981]" />
                <span className="truncate">{mockEvents[2].location}</span>
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-white/15 font-mono text-xs text-white/80">
                <span>{mockEvents[2].date}</span>
                <span className="text-[#6EE7B7] font-bold">Enter Room →</span>
              </div>
            </ShaderCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#E2E4E9] dark:border-[#23262F] bg-white dark:bg-[#0B0B0E] text-center font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
        <p className="mb-2 font-semibold">
          Reconnect — Built for Indian Tech, Design & Founder Gatherings.
        </p>
        <p className="text-[11px] text-[#94A3B8] dark:text-[#64748B]">
          Context is the product. Scoped to the room, not the ego.
        </p>
      </footer>

      {/* QR Simulation Modal */}
      <QRPortalModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        event={liveEvent}
        onCheckInSuccess={() => navigate(`/events/${liveEvent.id}`)}
      />
    </div>
  );
};
