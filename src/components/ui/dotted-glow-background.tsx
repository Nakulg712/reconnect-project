import React, { useEffect, useRef } from 'react';

export interface DottedGlowBackgroundProps {
  className?: string;
  opacity?: number;
  gap?: number;
  radius?: number;
  colorLightVar?: string;
  glowColorLightVar?: string;
  colorDarkVar?: string;
  glowColorDarkVar?: string;
  backgroundOpacity?: number;
  speedMin?: number;
  speedMax?: number;
  speedScale?: number;
  children?: React.ReactNode;
}

function resolveColor(cssVarName?: string, fallback = '#94A3B8'): string {
  if (!cssVarName) return fallback;
  if (!cssVarName.startsWith('--')) return cssVarName; // Already a hex/rgb string

  if (typeof window !== 'undefined') {
    const val = getComputedStyle(document.documentElement).getPropertyValue(cssVarName).trim();
    if (val) return val;
  }
  return fallback;
}

export const DottedGlowBackground: React.FC<DottedGlowBackgroundProps> = ({
  className = '',
  opacity = 1,
  gap = 12,
  radius = 1.6,
  colorLightVar = '--color-border-strong',
  glowColorLightVar = '--color-signal-amber',
  colorDarkVar = '--color-obsidian-700',
  glowColorDarkVar = '--color-signal-amber',
  backgroundOpacity = 0,
  speedMin = 0.3,
  speedMax = 1.6,
  speedScale = 1,
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      time += 0.015 * speedScale;
      const isDark = document.documentElement.classList.contains('dark');

      const baseColor = resolveColor(
        isDark ? colorDarkVar : colorLightVar,
        isDark ? '#2E323D' : '#CBD5E1'
      );
      const glowColor = resolveColor(
        isDark ? glowColorDarkVar : glowColorLightVar,
        isDark ? '#F59E0B' : '#D97706'
      );

      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      if (backgroundOpacity > 0) {
        ctx.fillStyle = isDark ? `rgba(11, 11, 14, ${backgroundOpacity})` : `rgba(250, 250, 252, ${backgroundOpacity})`;
        ctx.fillRect(0, 0, width, height);
      }

      const cols = Math.floor(width / gap);
      const rows = Math.floor(height / gap);
      const startX = (width - cols * gap) / 2;
      const startY = (height - rows * gap) / 2;

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = startX + i * gap;
          const y = startY + j * gap;

          // Multiple sine wave propagation for organic glow field
          const wave1 = Math.sin(x * 0.015 + time * speedMin);
          const wave2 = Math.cos(y * 0.018 - time * speedMax * 0.7);
          const wave3 = Math.sin((x + y) * 0.012 + time * 0.5);

          let glowIntensity = (wave1 + wave2 + wave3) / 3; // -1 to 1
          glowIntensity = Math.max(0, (glowIntensity + 0.3) / 1.3); // 0 to 1

          // Proximity to mouse
          if (mouseRef.current.active) {
            const dx = x - mouseRef.current.x;
            const dy = y - mouseRef.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const mouseRadius = 140;
            if (dist < mouseRadius) {
              const mouseGlow = (1 - dist / mouseRadius);
              glowIntensity = Math.min(1, glowIntensity + mouseGlow * 0.85);
            }
          }

          ctx.beginPath();
          const currentRadius = radius * (1 + glowIntensity * 0.6);
          ctx.arc(x, y, currentRadius, 0, Math.PI * 2);

          if (glowIntensity > 0.45) {
            ctx.fillStyle = glowColor;
            ctx.globalAlpha = opacity * (0.35 + glowIntensity * 0.65);
            ctx.shadowBlur = 8 * glowIntensity;
            ctx.shadowColor = glowColor;
          } else {
            ctx.fillStyle = baseColor;
            ctx.globalAlpha = opacity * (0.2 + glowIntensity * 0.3);
            ctx.shadowBlur = 0;
          }

          ctx.fill();
        }
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      ro.disconnect();
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [
    opacity,
    gap,
    radius,
    colorLightVar,
    glowColorLightVar,
    colorDarkVar,
    glowColorDarkVar,
    backgroundOpacity,
    speedMin,
    speedMax,
    speedScale,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none w-full h-full" />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
};
export default DottedGlowBackground;
