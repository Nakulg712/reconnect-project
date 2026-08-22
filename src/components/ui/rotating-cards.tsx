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
  autoPlaySpeed?: number;
  pauseOnHover?: boolean;
  className?: string;
  onCardClick?: (item: RotatingCardItem, index: number) => void;
}

export const RotatingCards: React.FC<RotatingCardsProps> = ({
  items,
  radius = 260,
  cardWidth = 330,
  cardHeight = 410,
  autoPlay = true,
  autoPlaySpeed = 6,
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

  // Responsive radius adjustment
  const [effectiveRadius, setEffectiveRadius] = useState(radius);

  useEffect(() => {
    const updateRadius = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 640) {
          setEffectiveRadius(Math.min(radius, 180));
        } else if (window.innerWidth < 1024) {
          setEffectiveRadius(Math.min(radius, 220));
        } else {
          setEffectiveRadius(radius);
        }
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [radius]);

  // Continuous auto-rotation & inertia
  useEffect(() => {
    let lastStamp = performance.now();

    const loop = (stamp: number) => {
      const delta = (stamp - lastStamp) / 1000;
      lastStamp = stamp;

      if (!isDragging) {
        if (Math.abs(velocityRef.current) > 0.05) {
          setRotation((prev) => (prev + velocityRef.current) % 360);
          velocityRef.current *= 0.92;
        } else {
          velocityRef.current = 0;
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

  // Pointer drag handlers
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

    const sensitivity = 0.35;
    const totalDx = e.clientX - startXRef.current;
    setRotation(startRotationRef.current + totalDx * sensitivity);

    velocityRef.current = (dx / dt) * 10;
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  const handleCardClick = (item: RotatingCardItem, index: number) => {
    if (Math.abs(velocityRef.current) > 1) return;
    const targetAngle = -index * angleStep;

    let diff = (targetAngle - rotation) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    setRotation((prev) => prev + diff);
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
      className={`relative w-full flex flex-col items-center justify-center select-none py-4 ${className}`}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
    >
      {/* 3D Perspective Stage Viewport with Dedicated Height & Zero Clipping */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none w-full"
        style={{
          perspective: '1400px',
          height: `${cardHeight + 30}px`,
          perspectiveOrigin: '50% 50%',
        }}
      >
        {/* Rotation Axis */}
        <div
          className="relative w-0 h-0 flex items-center justify-center transition-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotation}deg)`,
          }}
        >
          {items.map((item, index) => {
            const itemAngle = index * angleStep;
            
            // Calculate apparent angle relative to camera (0deg is straight in front)
            const apparentAngle = (((itemAngle + rotation) % 360) + 360) % 360;
            // Strict front culling: only show cards within +/- 75 degrees of the front
            const isFacingFront = apparentAngle <= 75 || apparentAngle >= 285;
            const distanceFromFront = Math.min(apparentAngle, 360 - apparentAngle); // 0 (front) to 180
            const isFront = activeItemIndex === index;

            // Smooth opacity falloff
            const cardOpacity = isFacingFront
              ? Math.max(0.2, 1 - (distanceFromFront / 75) * 0.7)
              : 0;

            const scale = isFront ? 1.0 : Math.max(0.88, 1 - (distanceFromFront / 75) * 0.12);

            return (
              <div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(item, index);
                }}
                className="absolute flex items-center justify-center origin-center"
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${itemAngle}deg) translateZ(${effectiveRadius}px)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  pointerEvents: isFacingFront ? 'auto' : 'none',
                  visibility: isFacingFront ? 'visible' : 'hidden',
                  zIndex: isFront ? 30 : Math.round(10 - distanceFromFront / 10),
                }}
              >
                <motion.div
                  animate={{
                    scale,
                    opacity: cardOpacity,
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className={[
                    'w-full h-full rounded-[22px] overflow-hidden transition-all duration-300',
                    'bg-white dark:bg-[#111217] border',
                    isFront
                      ? 'border-[#F59E0B] shadow-[0_20px_50px_-10px_rgba(245,158,11,0.3)] ring-1 ring-[#F59E0B]/40'
                      : 'border-[#E2E4E9] dark:border-[#23262F] shadow-lg',
                  ].join(' ')}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  {item.content}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Control Buttons & Step Pills positioned with ample separation */}
      <div className="flex items-center gap-4 mt-8 z-30">
        <button
          onClick={rotatePrev}
          aria-label="Rotate previous"
          className="px-4 py-2 rounded-[8px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] text-xs font-mono font-bold text-[#0F172A] dark:text-white hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all cursor-pointer shadow-xs"
        >
          ← Prev
        </button>

        {/* Step Indicator Bullets */}
        <div className="flex items-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleCardClick(item, idx)}
              className={[
                'h-2 rounded-full transition-all cursor-pointer',
                activeItemIndex === idx
                  ? 'w-7 bg-[#F59E0B]'
                  : 'w-2 bg-[#CBD5E1] dark:bg-[#23262F] hover:bg-[#94A3B8]',
              ].join(' ')}
              aria-label={`Go to stage ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={rotateNext}
          aria-label="Rotate next"
          className="px-4 py-2 rounded-[8px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] text-xs font-mono font-bold text-[#0F172A] dark:text-white hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all cursor-pointer shadow-xs"
        >
          Next →
        </button>
      </div>
    </div>
  );
};
export default RotatingCards;
