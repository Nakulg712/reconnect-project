import React from 'react';
import { Sparkles } from 'lucide-react';

export interface SharedGroundBadgeProps {
  count: number;
  eventNames?: string[];
  eventTitle?: string;
  size?: 'sm' | 'md';
  className?: string;
  onClick?: () => void;
}

export const SharedGroundBadge: React.FC<SharedGroundBadgeProps> = ({
  count,
  eventNames = [],
  eventTitle,
  size = 'md',
  className = '',
  onClick,
}) => {
  if (count <= 0) return null;

  const isSmall = size === 'sm';
  const displayTitle = eventTitle || (eventNames.length > 0 ? eventNames[0] : undefined);

  return (
    <div
      onClick={onClick}
      className={[
        'inline-flex items-center gap-1.5 rounded-[6px]',
        'bg-[#FFFBEB] dark:bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/35 shadow-2xs',
        'font-mono transition-all select-none',
        isSmall ? 'px-2.5 py-0.5 text-[10.5px]' : 'px-3 py-1 text-[11.5px]',
        onClick ? 'cursor-pointer hover:bg-[#FEF3C7] dark:hover:bg-[#F59E0B]/25 hover:border-[#F59E0B]/60' : '',
        className,
      ].join(' ')}
      title={displayTitle ? `Shared room: ${displayTitle}` : undefined}
    >
      <Sparkles className={isSmall ? 'w-3 h-3 text-[#F59E0B]' : 'w-3.5 h-3.5 text-[#F59E0B]'} />
      <span className="font-bold">{count}</span>
      <span>{count === 1 ? 'shared room' : 'shared rooms'}</span>
      {displayTitle && !isSmall && (
        <span className="text-[#92400E] dark:text-[#FDE68A] truncate max-w-[140px]">
          · {displayTitle}
        </span>
      )}
    </div>
  );
};
