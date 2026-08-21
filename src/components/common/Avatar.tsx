import React from 'react';

// Modern Titanium / Vibrant Hues
const MODERN_HUES: { bg: string; fg: string; ring: string }[] = [
  { bg: 'linear-gradient(135deg, #4F46E5, #6366F1)', fg: '#FFFFFF', ring: '#818CF8' }, // Indigo
  { bg: 'linear-gradient(135deg, #D97706, #F59E0B)', fg: '#0B0B0E', ring: '#FCD34D' }, // Amber
  { bg: 'linear-gradient(135deg, #059669, #10B981)', fg: '#FFFFFF', ring: '#6EE7B7' }, // Emerald
  { bg: 'linear-gradient(135deg, #7C3AED, #8B5CF6)', fg: '#FFFFFF', ring: '#C4B5FD' }, // Violet
  { bg: 'linear-gradient(135deg, #0891B2, #06B6D4)', fg: '#FFFFFF', ring: '#67E8F9' }, // Cyan
  { bg: 'linear-gradient(135deg, #DB2777, #EC4899)', fg: '#FFFFFF', ring: '#F472B6' }, // Rose
];

function stableHash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getAvatarHue(name: string): { bg: string; fg: string; ring: string } {
  return MODERN_HUES[stableHash(name) % MODERN_HUES.length];
}

const SIZES = {
  xs: { cls: 'w-5 h-5', font: 'text-[9px]' },
  sm: { cls: 'w-7 h-7', font: 'text-[11px]' },
  md: { cls: 'w-9 h-9', font: 'text-[13px]' },
  lg: { cls: 'w-12 h-12', font: 'text-[15px]' },
  xl: { cls: 'w-16 h-16', font: 'text-[20px]' },
};

export interface AvatarProps {
  initials: string;
  name?: string;
  colorOverride?: string;
  size?: keyof typeof SIZES;
  isLive?: boolean;
  isConnected?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  name,
  colorOverride,
  size = 'md',
  isLive = false,
  isConnected = false,
  className = '',
}) => {
  const { cls, font } = SIZES[size];
  const { bg, fg, ring } = colorOverride
    ? { bg: colorOverride, fg: '#FFFFFF', ring: colorOverride }
    : getAvatarHue(name ?? initials);

  const display = initials.slice(0, 2).toUpperCase();

  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      <div
        className={[
          cls,
          font,
          'rounded-full flex items-center justify-center',
          'font-sans font-bold tracking-tight select-none',
          'shadow-xs transition-transform duration-150',
        ].join(' ')}
        style={{
          background: bg,
          color: fg,
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4), 0 2px 4px rgba(15,23,42,0.08)',
        }}
        role="img"
        aria-label={`Avatar: ${name ?? initials}`}
      >
        {display}
      </div>

      {isLive && (
        <span
          className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#F59E0B] ring-2 ring-white live-beacon"
          title="Live in the room right now"
        />
      )}

      {isConnected && !isLive && (
        <span
          className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-white shadow-xs"
          title="Verified connection"
        />
      )}
    </div>
  );
};
