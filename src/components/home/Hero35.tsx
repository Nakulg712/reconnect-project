import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, QrCode, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../common/ThemeToggle';
import { CinematicAtmosphere } from './CinematicAtmosphere';
import { mockEvents } from '../../data/mockEvents';

interface Hero35Props {
  onOpenQRScan: () => void;
}

export default function Hero35({ onOpenQRScan }: Hero35Props) {
  const navigate = useNavigate();
  const [isHeadlineHovered, setIsHeadlineHovered] = useState(false);

  // Compute dynamic stats from mockEvents data to ensure scalable figures
  const uniqueCitiesCount = Array.from(
    new Set(mockEvents.map((e) => e.location.split(',').pop()?.trim() || e.location))
  ).length;

  const STATS_DATA = [
    { value: '< 800ms', label: 'QR Scan-to-Room Entry' },
    { value: '100%', label: 'Context Retention' },
    {
      value: 'Expanding',
      label: `Delhi NCR · BLR · HYD & ${uniqueCitiesCount > 3 ? `${uniqueCitiesCount}+` : 'Beyond'}`,
    },
  ];

  // Nav: slides down from top with blur, fast spring
  const navVariants: Variants = {
    hidden: { opacity: 0, y: -18, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 22, stiffness: 150, delay: 0.1 },
    },
  };

  // Title: word-by-word cascade — each word rises from below with 3D tilt & blur
  const titleWords = ['Meet', 'in', 'the', 'real', 'world.', 'Keep', 'the', 'context', 'alive.'];
  const titleContainerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.35 },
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

  // Stats row: fades in from bottom, delayed after title
  const statsVariants: Variants = {
    hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 24, stiffness: 110, delay: 1.0 },
    },
  };

  // Right column: body text then CTA, staggered
  const rightContainerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.14, delayChildren: 0.7 },
    },
  };
  const rightItemVariants: Variants = {
    hidden: { opacity: 0, x: 20, filter: 'blur(5px)' },
    show: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 20, stiffness: 100, mass: 0.9 },
    },
  };

  return (
    <div className="relative min-h-[90vh] lg:min-h-screen w-full overflow-hidden bg-[#0B0B0E] font-sans antialiased text-white selection:bg-[#F59E0B]/30 selection:text-white">
      {/* ═════════════════════════════════════════════════════════════════════
          1. CINEMATIC 3D HERO ATMOSPHERE (Golden Lighting, Floating Embers, Depth)
         ═════════════════════════════════════════════════════════════════════ */}
      <CinematicAtmosphere />

      {/* ── Content Container ─────────────────────────────────────────── */}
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
              onClick={() => navigate('/connections')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              LIVING ROLODEX
            </button>
          </div>

          <div className="flex items-center gap-3">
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
        <div className="flex flex-col items-end justify-between gap-12 py-12 lg:py-16 lg:flex-row">
          {/* Left Column: 3D Word Cascade Title with Interactive Animated Hover */}
          <div className="flex w-full flex-col gap-8 lg:w-3/5" style={{ perspective: '900px' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white/5 border border-white/15 font-mono text-xs text-[#F59E0B] w-fit backdrop-blur-xs">
              <Sparkles size={13} className="text-[#F59E0B]" />
              <span>IRL Gathering Context Engine · Expanding Across Indian Tech Hubs</span>
            </div>

            {/* Headline with Interactive Hover Radiance */}
            <motion.h1
              variants={titleContainerVariants}
              initial="hidden"
              animate="show"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onHoverStart={() => setIsHeadlineHovered(true)}
              onHoverEnd={() => setIsHeadlineHovered(false)}
              className="font-display text-[2.75rem] leading-[1.06] font-extrabold tracking-tight text-white sm:text-[4.25rem] lg:text-[5rem] cursor-default select-none drop-shadow-md"
            >
              {titleWords.map((word, i) => {
                const isSpecial = word === 'context' || word === 'alive.';
                return (
                  <motion.span
                    key={i}
                    variants={titleWordVariants}
                    animate={
                      isHeadlineHovered && isSpecial
                        ? {
                            color: '#FBBF24',
                            textShadow: '0 0 24px rgba(245, 158, 11, 0.75)',
                            y: -2,
                            transition: { duration: 0.22 },
                          }
                        : isSpecial
                        ? {
                            color: '#F59E0B',
                            textShadow: '0 0 10px rgba(245, 158, 11, 0.25)',
                            y: 0,
                            transition: { duration: 0.3 },
                          }
                        : isHeadlineHovered
                        ? {
                            color: '#FFFFFF',
                            textShadow: '0 0 16px rgba(255, 255, 255, 0.3)',
                            y: -1,
                            transition: { duration: 0.22 },
                          }
                        : {
                            color: '#FFFFFF',
                            textShadow: '0 0 0px transparent',
                            y: 0,
                            transition: { duration: 0.3 },
                          }
                    }
                    className={`mr-[0.22em] inline-block last:mr-0 transition-all duration-200 ${
                      isSpecial ? 'text-[#F59E0B]' : 'text-white'
                    }`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </motion.h1>

            {/* Stats Row */}
            <motion.div
              variants={statsVariants}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-8 sm:gap-14 pt-2 border-t border-white/10"
            >
              {STATS_DATA.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-white">
                    <span className="font-display text-[1.4rem] sm:text-[1.75rem] font-bold text-white tracking-tight tabular-nums drop-shadow-sm">
                      {value}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/70">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Narrative & CTA Buttons */}
          <motion.div
            variants={rightContainerVariants}
            initial="hidden"
            animate="show"
            className="flex w-full flex-col items-start gap-6 lg:w-[440px]"
          >
            <motion.p
              variants={rightItemVariants}
              className="font-sans text-base sm:text-lg leading-[1.6] text-white/85 font-normal drop-shadow-xs"
            >
              Reconnect turns in-person event serendipity into permanent conversation threads.
              Scan the room pass, see who's here, and maintain threads that permanently remember{' '}
              <strong className="text-white font-semibold">where and why you met</strong>.
            </motion.p>

            <motion.div variants={rightItemVariants} className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                onClick={onOpenQRScan}
                className="group flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0B0B0E] shadow-xl transition-all hover:bg-[#D97706] active:scale-[0.97] cursor-pointer"
              >
                <QrCode size={16} />
                <span>Scan Room Pass</span>
              </button>

              <button
                onClick={() => navigate('/explore')}
                className="group flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-white/10 border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20 active:scale-[0.97] cursor-pointer backdrop-blur-xs"
              >
                <span>Browse Rooms</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
