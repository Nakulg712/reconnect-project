import React from 'react';
import { DottedGlowBackground } from '@/components/ui/dotted-glow-background';

export function DottedGlowBackgroundDemo() {
  return (
    <div className="relative flex w-full max-w-md h-72 sm:h-80 items-end justify-end overflow-hidden rounded-[20px] border border-[#E2E4E9] dark:border-[#23262F] px-4 shadow-xl ring-1 shadow-black/10 ring-black/5 dark:shadow-white/10 dark:ring-white/5 bg-white dark:bg-[#0B0B0E]">
      <div className="absolute inset-0 z-20 m-auto flex flex-col items-center justify-center pointer-events-none text-center px-6">
        <div className="w-14 h-14 rounded-2xl bg-[#0F172A] dark:bg-[#1A1C23] text-white flex items-center justify-center font-display font-black text-2xl mb-3 shadow-lg border border-white/10">
          R
        </div>
        <h4 className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
          reconnect
        </h4>
        <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
          Event-Scoped Spatial Presence Engine
        </p>
      </div>

      <div className="relative z-20 flex w-full justify-between px-3 py-3 backdrop-blur-xs rounded-[12px] bg-white/60 dark:bg-black/40 border border-white/20 dark:border-white/10 mb-3">
        <p className="text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
          Interactive Dotted Glow Matrix
        </p>
        <p className="text-xs font-mono text-[#F59E0B] font-bold">
          Live &rarr;
        </p>
      </div>

      <DottedGlowBackground
        className="pointer-events-none"
        opacity={1}
        gap={12}
        radius={1.6}
        colorLightVar="--color-border-strong"
        glowColorLightVar="--color-signal-amber"
        colorDarkVar="--color-obsidian-700"
        glowColorDarkVar="--color-signal-amber"
        backgroundOpacity={0}
        speedMin={0.3}
        speedMax={1.6}
        speedScale={1}
      />
    </div>
  );
}
export default DottedGlowBackgroundDemo;
