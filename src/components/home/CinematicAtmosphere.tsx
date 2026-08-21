import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  wobbleSpeed: number;
  wobbleRadius: number;
  wobbleAngle: number;
  color: string;
  zDepth: number; // 0 (far) to 1 (near)
}

export const CinematicAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle Colors in Warm Amber, Golden Spark, & Sunset Rose Spectrum
    const COLORS = [
      'rgba(245, 158, 11, ', // Signal Amber
      'rgba(251, 191, 36, ', // Bright Amber
      'rgba(254, 240, 138, ', // Golden White
      'rgba(249, 115, 22, ',  // Warm Sunset Orange
      'rgba(236, 72, 153, ',  // Soft Rose Spark
    ];

    const particleCount = width < 768 ? 45 : 85;
    const particles: Particle[] = [];

    // Initialize 3D Depth Particles
    for (let i = 0; i < particleCount; i++) {
      const zDepth = Math.random();
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: zDepth * 3.5 + 0.8,
        speedY: zDepth * 0.45 + 0.15,
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.7 + 0.2,
        maxOpacity: Math.random() * 0.6 + 0.4,
        wobbleSpeed: Math.random() * 0.02 + 0.008,
        wobbleRadius: Math.random() * 1.5 + 0.5,
        wobbleAngle: Math.random() * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        zDepth,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = (e.clientX - rect.left - width / 2) / (width / 2);
      mouseRef.current.targetY = (e.clientY - rect.top - height / 2) / (height / 2);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Render Loop
    const render = () => {
      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Render Floating Embers & Stardust with Depth of Field
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Animate position with subtle floating wobble and mouse parallax
        p.wobbleAngle += p.wobbleSpeed;
        p.y -= p.speedY;
        p.x += Math.sin(p.wobbleAngle) * p.wobbleRadius + p.speedX;

        // Apply 3D Parallax offset based on particle depth
        const parallaxX = mouseRef.current.x * (p.zDepth * 25);
        const parallaxY = mouseRef.current.y * (p.zDepth * 20);

        const drawX = p.x + parallaxX;
        const drawY = p.y + parallaxY;

        // Wrap around when particle floats off top or sides
        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        // Draw glowing particle
        const alpha = Math.sin((p.y / height) * Math.PI) * p.maxOpacity;
        
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0.1, alpha)})`;
        ctx.fill();

        // Soft bloom halo for larger foreground particles
        if (p.size > 2) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${alpha * 0.25})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
      {/* ── Layer 1: Atmospheric Deep Twilight Sky & Volumetric Light ──── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 100%, #3B240B 0%, #1A120C 40%, #0B0B0E 80%, #060608 100%)',
        }}
      />

      {/* ── Layer 2: Warm Golden Horizon Light Shafts ─────────────────── */}
      <motion.div
        animate={{
          opacity: [0.45, 0.65, 0.45],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[1200px] h-[550px] rounded-full blur-[140px] opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.45) 0%, rgba(217, 119, 6, 0.25) 45%, rgba(99, 102, 241, 0.1) 75%, transparent 100%)',
        }}
      />

      {/* ── Layer 3: Interactive Canvas Ember & Stardust Particle Engine */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.95 }}
      />

      {/* ── Layer 4: Cinematic Horizon & Gathering Field Silhouettes ─── */}
      <div className="absolute inset-x-0 bottom-0 h-[380px] overflow-hidden pointer-events-none">
        {/* Soft Golden Meadow Horizon & Light Blooms (SVG Vector Depth Layer) */}
        <svg
          className="absolute inset-x-0 bottom-0 w-full h-full opacity-65"
          preserveAspectRatio="none"
          viewBox="0 0 1440 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="horizon-glow" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#78350F" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0B0B0E" stopOpacity="1" />
            </linearGradient>

            <radialGradient id="bloom-radial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Rolling Midground Ridge */}
          <path
            d="M0 240 Q 360 180 720 220 T 1440 200 L 1440 380 L 0 380 Z"
            fill="url(#horizon-glow)"
          />

          {/* Foreground Silhouette Ground Layer */}
          <path
            d="M0 290 Q 280 250 640 275 T 1440 260 L 1440 380 L 0 380 Z"
            fill="#0B0B0E"
          />

          {/* Luminous Gathering Light Blooms across the field */}
          {[
            { cx: 180, cy: 260, r: 8 },
            { cx: 320, cy: 235, r: 12 },
            { cx: 480, cy: 250, r: 9 },
            { cx: 620, cy: 220, r: 14 },
            { cx: 780, cy: 215, r: 16 },
            { cx: 940, cy: 240, r: 11 },
            { cx: 1120, cy: 225, r: 15 },
            { cx: 1280, cy: 255, r: 10 },
            { cx: 1380, cy: 270, r: 7 },
          ].map((bloom, i) => (
            <circle
              key={i}
              cx={bloom.cx}
              cy={bloom.cy}
              r={bloom.r}
              fill="url(#bloom-radial)"
            />
          ))}

          {/* Central Silhouette: The Explorer & Connector */}
          <g transform="translate(705, 175) scale(0.65)" opacity="0.85">
            {/* Head */}
            <circle cx="25" cy="12" r="7" fill="#0B0B0E" />
            {/* Shoulders & Jacket */}
            <path
              d="M12 28 Q 25 21 38 28 L 42 68 Q 25 72 8 68 Z"
              fill="#0B0B0E"
            />
            {/* Legs */}
            <path d="M12 68 L 16 110 L 22 110 L 21 68 Z" fill="#0B0B0E" />
            <path d="M29 68 L 28 110 L 34 110 L 38 68 Z" fill="#0B0B0E" />
            {/* Soft Ambient Rim Light behind character */}
            <circle cx="25" cy="40" r="28" fill="#F59E0B" opacity="0.15" />
          </g>
        </svg>
      </div>

      {/* ── Layer 5: Spatial Grid Texture Layer ──────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* ── Layer 6: Deep Top & Side Vignettes for Extreme Text Contrast (WCAG AAA) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11, 11, 14, 0.85) 0%, rgba(11, 11, 14, 0.35) 45%, rgba(11, 11, 14, 0.8) 85%, #0B0B0E 100%), radial-gradient(circle at 50% 50%, transparent 40%, rgba(11, 11, 14, 0.75) 100%)',
        }}
      />
    </div>
  );
};
