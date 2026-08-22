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
  Grid as GridIcon,
  Layers,
  Lock,
} from 'lucide-react';
import Hero35 from '../components/home/Hero35';
import { ShaderCard } from '../components/ui/shader-card';
import { RotatingCards, type RotatingCardItem } from '../components/ui/rotating-cards';
import { CardSpotlight } from '../components/ui/card-spotlight';
import {
  DraggableCardContainer,
  DraggableCardBody,
} from '../components/ui/draggable-card';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import { QRPortalModal } from '../components/events/QRPortalModal';
import { ShapeGrid } from '../components/ui/ShapeGrid';
import { mockEvents } from '../data/mockEvents';

interface JourneyStepData {
  step: string;
  stamp: string;
  headline: string;
  body: string;
  icon: React.ElementType;
  accent: string;
  accentBg: string;
  accentBorder: string;
  spotlightColor: string;
  footerLabel: string;
  draggableClassName: string;
  renderVisual: () => React.ReactNode;
}

const JOURNEY_STEPS: JourneyStepData[] = [
  {
    step: '01',
    stamp: 'AT THE GATHERING',
    headline: 'Zero-Friction Scan In',
    body: 'Walk up to any screen or badge, point your camera, and enter the active room in < 800ms. No app downloads, no password walls.',
    icon: QrCode,
    accent: 'text-[#F59E0B]',
    accentBg: 'bg-[#FFFBEB] dark:bg-[#F59E0B]/10',
    accentBorder: 'border-[#FDE68A] dark:border-[#F59E0B]/30',
    spotlightColor: '#3d2806',
    footerLabel: 'PHYSICAL APERTURE • INSTANT GATEWAY',
    draggableClassName: 'absolute top-6 left-[6%] sm:left-[10%] rotate-[-4deg] w-72 sm:w-80',
    renderVisual: () => (
      <div className="relative z-20 w-full h-24 rounded-[12px] bg-[#F8FAFC] dark:bg-[#181A22] border border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between px-4 overflow-hidden mb-4 shadow-inner">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-[10px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-center text-[#F59E0B] shadow-xs">
            <QrCode size={24} />
            <div className="absolute inset-x-0 h-0.5 bg-[#F59E0B] animate-pulse top-1/2 -translate-y-1/2" />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase font-bold text-[#F59E0B] block">
              ⚡ Gate Aperture
            </span>
            <span className="font-display text-xs font-bold text-[#0F172A] dark:text-white">
              Room PIN #849201
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="font-mono text-[11px] font-bold text-[#10B981] bg-[#ECFDF5] dark:bg-[#10B981]/15 px-2 py-0.5 rounded-[4px] border border-[#10B981]/30">
            &lt; 800ms
          </span>
        </div>
      </div>
    ),
  },
  {
    step: '02',
    stamp: 'IN THE ROOM',
    headline: 'Spatial Proximity Discovery',
    body: 'See who is in the room clustered by topic and craft. Instantly discover attendees with shared interests and mutual acquaintances.',
    icon: Users,
    accent: 'text-[#8B5CF6]',
    accentBg: 'bg-[#F5F3FF] dark:bg-[#8B5CF6]/10',
    accentBorder: 'border-[#DDD6FE] dark:border-[#8B5CF6]/30',
    spotlightColor: '#2b1b4d',
    footerLabel: 'SERENDIPITY ENGINE • TOPIC RADAR',
    draggableClassName: 'absolute top-16 left-[28%] sm:left-[32%] rotate-[5deg] w-72 sm:w-80',
    renderVisual: () => (
      <div className="relative z-20 w-full h-24 rounded-[12px] bg-[#F8FAFC] dark:bg-[#181A22] border border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-around px-2 overflow-hidden mb-4 shadow-inner">
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center font-display text-[10px] font-bold shadow-xs">
            AM
          </div>
          <span className="font-mono text-[9px] text-[#64748B] dark:text-[#94A3B8] mt-1">Design</span>
        </div>
        <div className="h-0.5 w-10 border-t border-dashed border-[#8B5CF6]/50" />
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-[#0F172A] dark:bg-[#1A1C23] border border-[#8B5CF6] text-[#8B5CF6] flex items-center justify-center font-display text-[10px] font-bold shadow-xs">
            IR
          </div>
          <span className="font-mono text-[9px] text-[#64748B] dark:text-[#94A3B8] mt-1">AI & ML</span>
        </div>
        <div className="h-0.5 w-10 border-t border-dashed border-[#8B5CF6]/50" />
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-[#F59E0B] text-[#0B0B0E] flex items-center justify-center font-display text-[10px] font-bold shadow-xs">
            DP
          </div>
          <span className="font-mono text-[9px] text-[#64748B] dark:text-[#94A3B8] mt-1">Founders</span>
        </div>
      </div>
    ),
  },
  {
    step: '03',
    stamp: 'THE IRL SPARK',
    headline: '1-Second Memory Stamp',
    body: 'Met someone great? Attach a private memory note so you never lose the context of why and where you connected.',
    icon: Sparkles,
    accent: 'text-[#EC4899]',
    accentBg: 'bg-[#FDF2F8] dark:bg-[#EC4899]/10',
    accentBorder: 'border-[#FBCFE8] dark:border-[#EC4899]/30',
    spotlightColor: '#45122e',
    footerLabel: 'CONTEXT MEMORY • ZERO LEAKAGE',
    draggableClassName: 'absolute top-10 right-[25%] sm:right-[30%] rotate-[-3deg] w-72 sm:w-80',
    renderVisual: () => (
      <div className="relative z-20 w-full h-24 rounded-[12px] bg-[#F8FAFC] dark:bg-[#181A22] border border-[#E2E4E9] dark:border-[#23262F] flex flex-col justify-center px-4 overflow-hidden mb-4 shadow-inner">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-[#EC4899] font-mono text-[10px] font-bold">
            <Lock size={10} />
            <span>Private Memory Note</span>
          </div>
          <span className="font-mono text-[9.5px] text-[#94A3B8]">Auto-saved</span>
        </div>
        <p className="font-sans text-[11px] font-medium text-[#0F172A] dark:text-white truncate bg-white dark:bg-[#111217] px-2.5 py-1 rounded-[6px] border border-[#E2E4E9] dark:border-[#23262F]">
          "Discussed Series A funding & token generator"
        </p>
      </div>
    ),
  },
  {
    step: '04',
    stamp: 'AFTER THE EVENT',
    headline: 'Context-Permanent Threads',
    body: 'When you open your messages days or months later, the room, timestamp, and context remain permanently anchored.',
    icon: MessageCircle,
    accent: 'text-[#10B981]',
    accentBg: 'bg-[#ECFDF5] dark:bg-[#10B981]/10',
    accentBorder: 'border-[#A7F3D0] dark:border-[#10B981]/30',
    spotlightColor: '#0a3826',
    footerLabel: 'PERMANENT ANCHOR • LIVING THREAD',
    draggableClassName: 'absolute top-28 right-[5%] sm:right-[10%] rotate-[4deg] w-72 sm:w-80',
    renderVisual: () => (
      <div className="relative z-20 w-full h-24 rounded-[12px] bg-[#F8FAFC] dark:bg-[#181A22] border border-[#E2E4E9] dark:border-[#23262F] flex flex-col justify-center px-4 overflow-hidden mb-4 shadow-inner">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#10B981] font-bold mb-1.5 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping shrink-0" />
          <span className="truncate">Connected at: Design Systems Summit</span>
        </div>
        <div className="bg-white dark:bg-[#111217] rounded-[6px] p-2 border border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between">
          <span className="font-sans text-[11px] text-[#334155] dark:text-[#CBD5E1] truncate">
            "Sounds like a plan! Let's follow up."
          </span>
          <span className="font-mono text-[9px] text-[#10B981] shrink-0 ml-2">✓✓ Seen</span>
        </div>
      </div>
    ),
  },
];

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [stageViewMode, setStageViewMode] = useState<'grid' | '3d-orbit' | 'draggable'>('grid');
  const [roomCode, setRoomCode] = useState('');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const liveEvent = mockEvents[0]; // Design Systems Summit

  const handleJoinByCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomCode.trim()) return;
    navigate(`/events/evt-001`);
  };

  // High-craft Rotating Card Items
  const rotatingStageItems: RotatingCardItem[] = JOURNEY_STEPS.map((step) => {
    const Icon = step.icon;
    return {
      id: step.step,
      content: (
        <CardSpotlight
          color={step.spotlightColor}
          radius={280}
          className="p-6 flex flex-col justify-between h-full bg-white dark:bg-[#111217] rounded-[22px] border border-[#E2E4E9] dark:border-[#23262F] select-none"
        >
          <div className="relative z-20">
            {/* Stage Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-[#1A1C23] px-2.5 py-1 rounded-[6px] border border-[#E2E8F0] dark:border-[#23262F]">
                STAGE {step.step}
              </span>
              <div
                className={`w-9 h-9 rounded-[10px] ${step.accentBg} ${step.accentBorder} border flex items-center justify-center shadow-xs`}
              >
                <Icon className={`w-4 h-4 ${step.accent}`} />
              </div>
            </div>

            {/* Visual Mini Graphic */}
            {step.renderVisual()}

            <span className="font-mono text-[10px] uppercase tracking-widest text-[#94A3B8] font-bold block mb-1">
              {step.stamp}
            </span>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white mb-2 leading-snug">
              {step.headline}
            </h3>
            <p className="font-sans text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {step.body}
            </p>
          </div>

          <div className="relative z-20 pt-3 border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
            <span>{step.footerLabel}</span>
            <ArrowRight size={12} className={step.accent} />
          </div>
        </CardSpotlight>
      ),
    };
  });

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#0B0B0E] text-[#0F172A] dark:text-[#F8FAFC] transition-colors overflow-x-hidden">
      {/* 3D Atmospheric Hero Section */}
      <Hero35 onOpenQRScan={() => setIsQRModalOpen(true)} />

      {/* Sections Below Hero with Interactive ShapeGrid Background */}
      <div className="relative overflow-hidden">
        {/* React Bits ShapeGrid Canvas Background */}
        <div className="absolute inset-0 z-0 pointer-events-auto opacity-35 dark:opacity-40">
          <ShapeGrid
            speed={0.5}
            squareSize={42}
            direction="diagonal"
            borderColor="rgba(245, 158, 11, 0.12)"
            hoverFillColor="rgba(245, 158, 11, 0.28)"
            shape="hexagon"
            hoverTrailAmount={6}
          />
        </div>

        <div className="relative z-10">
          {/* Fast-Track Room Entry Banner */}
          <section className="py-8 bg-white/85 dark:bg-[#111217]/85 backdrop-blur-xs border-y border-[#E2E4E9] dark:border-[#23262F]">
            <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-bold block mb-1">
                  ⚡ Fast-Track Room Check-in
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

      {/* The 4-Stage Visual Narrative Section */}
      <section className="py-20 max-w-6xl mx-auto px-6 md:px-10 overflow-visible">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[6px] bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#475569] dark:text-[#94A3B8] font-mono text-xs uppercase tracking-wider font-semibold border border-[#E2E8F0] dark:border-[#23262F] mb-3">
            The Architecture of Connection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white leading-tight mb-4">
            Designed for the energy of the room and the clarity of the morning after.
          </h2>

          {/* Interactive Mode Switcher: Grid, 3D Orbit, Draggable Stack */}
          <div className="inline-flex flex-wrap items-center justify-center p-1 rounded-[10px] bg-[#F1F5F9] dark:bg-[#111217] border border-[#E2E8F0] dark:border-[#23262F] gap-1">
            <button
              onClick={() => setStageViewMode('grid')}
              className={[
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] font-mono text-xs font-bold transition-all cursor-pointer',
                stageViewMode === 'grid'
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F59E0B] shadow-xs'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              <GridIcon size={13} className={stageViewMode === 'grid' ? 'text-[#F59E0B]' : ''} />
              <span>Full Grid</span>
            </button>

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
              <span>3D Orbit</span>
            </button>

            <button
              onClick={() => setStageViewMode('draggable')}
              className={[
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] font-mono text-xs font-bold transition-all cursor-pointer',
                stageViewMode === 'draggable'
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F59E0B] shadow-xs'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              <Layers size={13} className={stageViewMode === 'draggable' ? 'text-[#F59E0B]' : ''} />
              <span>Draggable Stack</span>
            </button>
          </div>
        </div>

        {/* View Mode 1: Full Grid View with CardSpotlight Hover */}
        {stageViewMode === 'grid' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 py-4">
            {JOURNEY_STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <CardSpotlight
                  key={step.step}
                  color={step.spotlightColor}
                  radius={300}
                  className="rounded-[22px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-6 flex flex-col justify-between shadow-xs hover:border-[#F59E0B] dark:hover:border-[#F59E0B] transition-all select-none relative"
                >
                  <div className="relative z-20">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-[#1A1C23] px-2.5 py-1 rounded-[6px] border border-[#E2E8F0] dark:border-[#23262F]">
                        STAGE {step.step}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-[10px] ${step.accentBg} ${step.accentBorder} border flex items-center justify-center shadow-xs`}
                      >
                        <Icon className={`w-4 h-4 ${step.accent}`} />
                      </div>
                    </div>

                    {step.renderVisual()}

                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#94A3B8] font-bold block mb-1">
                      {step.stamp}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-white mb-2 leading-snug">
                      {step.headline}
                    </h3>
                    <p className="font-sans text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                      {step.body}
                    </p>
                  </div>

                  <div className="relative z-20 pt-4 border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] mt-4">
                    <span>{step.footerLabel}</span>
                    <ArrowRight size={12} className={step.accent} />
                  </div>
                </CardSpotlight>
              );
            })}
          </div>
        )}

        {/* View Mode 2: 3D Orbit Carousel */}
        {stageViewMode === '3d-orbit' && (
          <div className="py-6 flex justify-center">
            <RotatingCards
              items={rotatingStageItems}
              radius={260}
              cardWidth={330}
              cardHeight={410}
              autoPlay={true}
              autoPlaySpeed={6}
              pauseOnHover={true}
            />
          </div>
        )}

        {/* View Mode 3: Interactive Draggable Loose Stack */}
        {stageViewMode === 'draggable' && (
          <DraggableCardContainer className="relative min-h-[580px] w-full items-center justify-center rounded-[24px] border border-[#E2E4E9] dark:border-[#23262F] bg-white/50 dark:bg-[#111217]/50 p-6 overflow-hidden">
            <p className="absolute top-8 left-1/2 -translate-x-1/2 text-center text-xs font-mono text-[#94A3B8] pointer-events-none select-none z-0 uppercase tracking-widest font-semibold">
              ✦ Grab, drag, and toss the cards around the canvas
            </p>
            {JOURNEY_STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <DraggableCardBody
                  key={step.step}
                  id={step.step}
                  className={`${step.draggableClassName} bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] rounded-[22px] p-6 shadow-2xl flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-[#1A1C23] px-2.5 py-1 rounded-[6px] border border-[#E2E8F0] dark:border-[#23262F]">
                        STAGE {step.step}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-[8px] ${step.accentBg} ${step.accentBorder} border flex items-center justify-center shadow-xs`}
                      >
                        <Icon className={`w-4 h-4 ${step.accent}`} />
                      </div>
                    </div>

                    {step.renderVisual()}

                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#94A3B8] font-bold block mb-1">
                      {step.stamp}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0F172A] dark:text-white mb-1.5 leading-snug">
                      {step.headline}
                    </h3>
                    <p className="font-sans text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                      {step.body}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] mt-3">
                    <span>{step.footerLabel}</span>
                    <ArrowRight size={12} className={step.accent} />
                  </div>
                </DraggableCardBody>
              );
            })}
          </DraggableCardContainer>
        )}
      </section>

      {/* Featured Rooms Showcase with React Bits ShaderCard */}
      <section className="py-16 bg-white/85 dark:bg-[#111217]/85 backdrop-blur-xs border-t border-[#E2E4E9] dark:border-[#23262F]">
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
            {/* Event 1 */}
            <ShaderCard
              shaderVariant="amber-glow"
              className="cursor-pointer min-h-[220px]"
              onClick={() => navigate(`/events/${mockEvents[0].id}`)}
            >
              <div className="flex items-center justify-between mb-3">
                <StatusBadge status={mockEvents[0].status} size="sm" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold">
                  {mockEvents[0].category} • Live Room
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
      <footer className="py-12 border-t border-[#E2E4E9] dark:border-[#23262F] bg-white/85 dark:bg-[#0B0B0E]/85 backdrop-blur-xs text-center font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
        <p className="mb-2 font-semibold">
          reconnect • Event-Scoped Spatial Presence Engine
        </p>
        <p className="opacity-75">
          Built for in-person tech and design communities across India.
        </p>
      </footer>
    </div>
  </div>

  {/* QR Pass Modal */}
  <QRPortalModal
    isOpen={isQRModalOpen}
    onClose={() => setIsQRModalOpen(false)}
    event={liveEvent}
    onCheckInSuccess={() => navigate(`/events/${liveEvent.id}`)}
  />
</div>
  );
};
export default Landing;
