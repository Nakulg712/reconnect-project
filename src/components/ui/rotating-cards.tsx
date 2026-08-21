import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface RotatingCardItem {
  id: string | number;
  content: React.ReactNode;
}

export interface RotatingCardsProps {
  items: RotatingCardItem[];
  radius?: number;
  cardWidth?: number;
  cardHeight?: number;
  autoPlay?: boolean;
  autoPlaySpeed?: number; // degrees per second
  pauseOnHover?: boolean;
  className?: string;
  onCardClick?: (item: RotatingCardItem, index: number) => void;
}

export const RotatingCards: React.FC<RotatingCardsProps> = ({
  items,
  radius = 360,
  cardWidth = 280,
  cardHeight = 360,
  autoPlay = true,
  autoPlaySpeed = 8,
  pauseOnHover = true,
  className = '',
  onCardClick,
}) => {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const startRotationRef = useRef(0);
  const velocityRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const lastXRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const count = items.length;
  const angleStep = 360 / Math.max(count, 1);

  // Responsive radius adjustment based on viewport
  const [effectiveRadius, setEffectiveRadius] = useState(radius);

  useEffect(() => {
    const updateRadius = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 640) {
          setEffectiveRadius(Math.min(radius, 220));
        } else if (window.innerWidth < 1024) {
          setEffectiveRadius(Math.min(radius, 300));
        } else {
          setEffectiveRadius(radius);
        }
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [radius]);

  // Continuous Auto-rotation & Inertia Engine
  useEffect(() => {
    let lastStamp = performance.now();

    const loop = (stamp: number) => {
      const delta = (stamp - lastStamp) / 1000;
      lastStamp = stamp;

      if (!isDragging) {
        // Inertia decay
        if (Math.abs(velocityRef.current) > 0.05) {
          setRotation((prev) => prev + velocityRef.current);
          velocityRef.current *= 0.94; // friction
        } else {
          velocityRef.current = 0;
          // Auto play if not hovered / reduced motion
          if (autoPlay && !isHovered && !shouldReduceMotion) {
            setRotation((prev) => (prev + autoPlaySpeed * delta) % 360);
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isDragging, isHovered, autoPlay, autoPlaySpeed, shouldReduceMotion]);

  // Track closest front card
  useEffect(() => {
    const normalized = ((-rotation % 360) + 360) % 360;
    const closestIdx = Math.round(normalized / angleStep) % count;
    setActiveItemIndex(closestIdx);
  }, [rotation, angleStep, count]);

  // Pointer Handlers for Drag-to-Rotate
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    startRotationRef.current = rotation;
    velocityRef.current = 0;
    lastTimeRef.current = performance.now();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const now = performance.now();
    const dt = Math.max(now - lastTimeRef.current, 1);
    const dx = e.clientX - lastXRef.current;

    // Sensible drag sensitivity
    const sensitivity = 0.35;
    const totalDx = e.clientX - startXRef.current;
    setRotation(startRotationRef.current + totalDx * sensitivity);

    velocityRef.current = (dx / dt) * 12;
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  // Rotate to specific card on click
  const handleCardClick = (item: RotatingCardItem, index: number) => {
    if (Math.abs(velocityRef.current) > 1) return; // Ignore if dragging with velocity
    const targetAngle = -index * angleStep;

    // Shortest angular path
    const current = rotation;
    let diff = (targetAngle - current) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    setRotation(current + diff);
    onCardClick?.(item, index);
  };

  const rotatePrev = useCallback(() => {
    setRotation((prev) => prev + angleStep);
  }, [angleStep]);

  const rotateNext = useCallback(() => {
    setRotation((prev) => prev - angleStep);
  }, [angleStep]);

  return (
    <div
      className={`relative w-full flex flex-col items-center justify-center select-none overflow-visible py-10 ${className}`}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
    >
      {/* 3D Perspective Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
        style={{
          perspective: '1300px',
          width: '100%',
          height: `${cardHeight + 100}px`,
        }}
      >
        {/* Carousel Rotation Axis */}
        <div
          className="relative w-0 h-0 flex items-center justify-center transition-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotation}deg)`,
          }}
        >
          {items.map((item, index) => {
            const itemAngle = index * angleStep;
            const isFront = activeItemIndex === index;

            return (
              <div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(item, index);
                }}
                className="absolute flex items-center justify-center origin-center transition-all duration-300"
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${itemAngle}deg) translateZ(${effectiveRadius}px)`,
                  backfaceVisibility: 'visible',
                }}
              >
                <motion.div
                  animate={{
                    scale: isFront ? 1.05 : 0.94,
                    opacity: isFront ? 1 : 0.75,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className={[
                    'w-full h-full rounded-[18px] border transition-all duration-300 overflow-hidden',
                    'bg-white dark:bg-[#111217] shadow-xl',
                    isFront
                      ? 'border-[#F59E0B] shadow-[0_20px_50px_-10px_rgba(245,158,11,0.25)] ring-1 ring-[#F59E0B]/30'
                      : 'border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945]',
                  ].join(' ')}
                >
                  {item.content}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Controls & Navigation Pills */}
      <div className="flex items-center gap-4 mt-6 z-20">
        <button
          onClick={rotatePrev}
          aria-label="Rotate previous"
          className="px-3.5 py-1.5 rounded-[8px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] text-xs font-mono font-bold text-[#0F172A] dark:text-white hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all cursor-pointer shadow-xs"
        >
          ← Prev
        </button>

        {/* Step Indicators */}
        <div className="flex items-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleCardClick(item, idx)}
              className={[
                'h-2 rounded-full transition-all cursor-pointer',
                activeItemIndex === idx
                  ? 'w-6 bg-[#F59E0B]'
                  : 'w-2 bg-[#E2E4E9] dark:bg-[#23262F] hover:bg-[#94A3B8]',
              ].join(' ')}
              aria-label={`Go to card ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={rotateNext}
          aria-label="Rotate next"
          className="px-3.5 py-1.5 rounded-[8px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] text-xs font-mono font-bold text-[#0F172A] dark:text-white hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all cursor-pointer shadow-xs"
        >
          Next →
        </button>
      </div>
    </div>
  );
};
export default RotatingCards;
