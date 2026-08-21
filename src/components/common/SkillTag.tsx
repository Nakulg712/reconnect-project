import React from 'react';

export interface SkillTagProps {
  skill: string;
  variant?: 'default' | 'amber' | 'emerald' | 'indigo';
  isMutual?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
}

const VARIANTS = {
  default:
    'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#CBD5E1]',
  amber:
    'bg-[#FFFBEB] text-[#B45309] border-[#F59E0B]/40 font-semibold',
  emerald:
    'bg-[#ECFDF5] text-[#047857] border-[#10B981]/40 font-semibold',
  indigo:
    'bg-[#EEF2FF] text-[#4338CA] border-[#6366F1]/40 font-semibold',
};

export const SkillTag: React.FC<SkillTagProps> = ({
  skill,
  variant = 'default',
  isMutual = false,
  onRemove,
  onClick,
  className = '',
}) => {
  const chosenVariant = isMutual ? 'amber' : variant;

  return (
    <span
      onClick={onClick}
      className={[
        'inline-flex items-center gap-1.5',
        'px-2.5 py-1 rounded-[5px]',
        'font-mono text-[11px] leading-tight border transition-all select-none',
        onClick ? 'cursor-pointer hover:bg-[#F1F5F9]' : '',
        VARIANTS[chosenVariant],
        className,
      ].join(' ')}
    >
      {isMutual && (
        <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] flex-shrink-0" title="Mutual interest" />
      )}
      <span className="truncate max-w-[150px]">{skill}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label={`Remove ${skill}`}
          className="flex-shrink-0 ml-0.5 text-[#94A3B8] hover:text-[#0F172A] transition-colors"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  );
};
