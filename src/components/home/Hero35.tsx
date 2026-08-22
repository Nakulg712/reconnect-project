import React, { useState } from 'react';
import { motion, type Variants, AnimatePresence } from 'framer-motion';
import { ArrowRight, QrCode, Sparkles, Grid, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../common/ThemeToggle';
import { CinematicAtmosphere } from './CinematicAtmosphere';
import { DottedGlowBackground } from '../ui/dotted-glow-background';
import { ThreeHeroMonolith } from './ThreeHeroMonolith';
import { mockEvents } from '../../data/mockEvents';

interface Hero35Props {
  onOpenQRScan: () => void;
}

export default function Hero35({ onOpenQRScan }: Hero35Props) {
  const navigate = useNavigate();
  const [isHeadlineHovered, setIsHeadlineHovered] = useState(false);
  const [bgMode, setBgMode] = useState<'dotted-glow' | 'embers'>('dotted-glow');

  // Compute dynamic stats from mockEvents data
  const uniqueCitiesCount = Array.from(
    new Set(mockEvents.map((e) => e.location.split(',').pop()?.trim() || e.location))
  ).length;

  const STATS_DATA = [
    { value: '< 800ms', label: 'QR Scan-to-Room Entry' },
    { value: '100%', label: 'Context Retention' },
    {
      value: 'Expanding',
      label: `Delhi NCR • BLR • HYD & ${uniqueCitiesCount > 3 ? `${uniqueCitiesCount}+` : 'Beyond'}`,
    },
  ];

  // Nav variants
  const navVariants: Variants = {
    hidden: { opacity: 0, y: -18, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 22, stiffness: 150, delay: 0.1 },
    },
  };

  // Title: word-by-word cascade
  const titleWords = ['Meet', 'in', 'the', 'real', 'world.', 'Keep', 'the', 'context', 'alive.'];
  const titleContainerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.25 },
    },
  };
  const titleWordVariants: Variants = {
    hidden: { opacity: 0, y: 32, filter: 'blur(10px)', rotateX: 8 },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      rotateX: 0,
      transition: { type: 'spring', damping: 26, stiffness: 95, mass: 1.1 },
    },
  };

  // Stats row
  const statsVariants: Variants = {
    hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 24, stiffness: 110, delay: 0.8 },
    },
  };

  // Right column 3D Monolith
  const rightContainerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.4 },
    },
  };

  return (
    <div className="relative min-h-[90vh] lg:min-h-screen w-full overflow-hidden bg-[#0B0B0E] font-sans antialiased text-white selection:bg-[#F59E0B]/30 selection:text-white">
      {/* Background Atmosphere Options */}
      <AnimatePresence mode="wait">
        {bgMode === 'embers' ? (
          <motion.div
            key="embers"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pointer-events-none"
          >
            <CinematicAtmosphere />
          </motion.div>
        ) : (
          <motion.div
            key="dotted-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Radial Vignette Mask */}
            <div
              className="absolute inset-0 z-0 pointer-events-none opacity-40"
              style={{
                background:
                  'radial-gradient(circle at 40% 40%, rgba(245, 158, 11, 0.25) 0%, rgba(99, 102, 241, 0.15) 45%, transparent 75%)',
              }}
            />
            <DottedGlowBackground
              className="pointer-events-none"
              opacity={0.85}
              gap={14}
              radius={1.6}
              colorDarkVar="--color-obsidian-700"
              glowColorDarkVar="--color-signal-amber"
              colorLightVar="--color-border-strong"
              glowColorLightVar="--color-signal-amber"
              backgroundOpacity={0}
              speedMin={0.3}
              speedMax={1.4}
              speedScale={1}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[90vh] lg:min-h-screen w-full max-w-[1600px] flex-col justify-between px-6 py-6 md:px-12">
        {/* Navigation Bar */}
        <motion.nav
          variants={navVariants}
          initial="hidden"
          animate="show"
          className="flex items-center justify-between pt-2 pb-6 border-b border-white/10"
        >
          <div
            onClick={() => navigate('/')}
            className="group flex cursor-pointer items-center gap-3 text-white"
          >
            <div className="w-8 h-8 rounded-[8px] bg-[#F59E0B] text-[#0B0B0E] flex items-center justify-center font-display font-extrabold text-sm shadow-md transition-transform group-hover:scale-105">
              R
            </div>
            <span className="font-display text-xl font-bold tracking-tight">reconnect</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30 font-mono text-[10px] font-semibold uppercase tracking-wider ml-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] live-beacon" />
              Live Room Engine
            </span>
          </div>

          <div className="hidden items-center gap-8 font-mono text-xs tracking-wider text-white/70 md:flex">
            <button
              onClick={() => navigate('/explore')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              EXPLORE ROOMS
            </button>
            <button
              onClick={() => navigate('/discover')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              SHARED GROUND
            </button>
            <button
              onClick={() => navigate('/skills')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              CRAFT & STACK
            </button>
            <button
              onClick={() => navigate('/connections')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              LIVING ROLODEX
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Background Effect Switcher Pill */}
            <div className="hidden sm:inline-flex items-center p-1 rounded-[8px] bg-white/10 border border-white/15 gap-1 text-[11px] font-mono">
              <button
                onClick={() => setBgMode('dotted-glow')}
                className={[
                  'flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] transition-all cursor-pointer font-bold',
                  bgMode === 'dotted-glow'
                    ? 'bg-[#F59E0B] text-[#0B0B0E] shadow-xs'
                    : 'text-white/70 hover:text-white',
                ].join(' ')}
                title="Interactive Dotted Glow Matrix"
              >
                <Grid size={12} />
                <span>Dotted Glow</span>
              </button>

              <button
                onClick={() => setBgMode('embers')}
                className={[
                  'flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] transition-all cursor-pointer font-bold',
                  bgMode === 'embers'
                    ? 'bg-[#F59E0B] text-[#0B0B0E] shadow-xs'
                    : 'text-white/70 hover:text-white',
                ].join(' ')}
                title="Cinematic Ember Atmosphere"
              >
                <Flame size={12} />
                <span>Embers</span>
              </button>
            </div>

            <ThemeToggle size="sm" />
            <button
              onClick={() => navigate('/explore')}
              className="group flex min-h-[38px] items-center gap-2 rounded-[8px] bg-white text-[#0B0B0E] px-4 py-2 text-xs font-semibold shadow-md transition-all hover:bg-[#F59E0B] hover:text-[#0B0B0E] active:scale-[0.97] cursor-pointer"
            >
              <span>Enter Rooms</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.nav>

        {/* 3D Hero Content Area */}
        <div className="flex flex-col items-center justify-between gap-10 py-10 lg:py-14 lg:flex-row">
          {/* Left Column: 3D Word Cascade Title & Action Options Directly Below */}
          <div className="flex w-full flex-col gap-6 lg:w-1/2" style={{ perspective: '900px' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white/5 border border-white/15 font-mono text-xs text-[#F59E0B] w-fit backdrop-blur-xs">
              <Sparkles size={13} className="text-[#F59E0B]" />
              <span>IRL Gathering Context Engine • Delhi • BLR • HYD</span>
            </div>

            <motion.h1
              variants={titleContainerVariants}
              initial="hidden"
              animate="show"
              onMouseEnter={() => setIsHeadlineHovered(true)}
              onMouseLeave={() => setIsHeadlineHovered(false)}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.06] text-white cursor-default"
            >
              {titleWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  variants={titleWordVariants}
                  className={[
                    'inline-block mr-[0.25em] transition-colors duration-200',
                    idx === 3 || idx === 7 || idx === 8
                      ? 'text-[#F59E0B] drop-shadow-[0_0_25px_rgba(245,158,11,0.4)]'
                      : 'text-white',
                  ].join(' ')}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <p className="font-sans text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
              Scan a room code to enter live event spaces, discover who’s around you, and preserve every conversation with permanent context.
            </p>

            {/* Action Buttons directly below the large text */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={onOpenQRScan}
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[12px] bg-[#F59E0B] text-[#0B0B0E] font-display font-bold text-sm shadow-xl hover:bg-[#FBBF24] hover:shadow-[#F59E0B]/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <QrCode size={18} />
                <span>Scan Venue Pass</span>
              </button>

              <button
                onClick={() => navigate('/explore')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer backdrop-blur-xs"
              >
                <span>Browse Gatherings</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: 3D Spatial Monolith Sphere */}
          <motion.div
            variants={rightContainerVariants}
            initial="hidden"
            animate="show"
            className="flex w-full items-center justify-center lg:w-1/2 relative"
          >
            <ThreeHeroMonolith />
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          variants={statsVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 pb-4 border-t border-white/10"
        >
          {STATS_DATA.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#F59E0B]">
                {stat.value}
              </span>
              <span className="font-mono text-xs text-white/70 mt-1 uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
