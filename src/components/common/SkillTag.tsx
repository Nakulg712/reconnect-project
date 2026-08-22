import React from 'react';
import { useNavigate } from 'react-router-dom';

export interface SkillTagProps {
  skill: string;
  variant?: 'default' | 'amber' | 'emerald' | 'indigo' | 'violet';
  isMutual?: boolean;
  onRemove?: () => void;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  disableNavigation?: boolean;
}

const VARIANTS = {
  default:
    'bg-[#F8FAFC] dark:bg-[#181A22] text-[#334155] dark:text-[#CBD5E1] border-[#E2E8F0] dark:border-[#23262F] hover:border-[#F59E0B] dark:hover:border-[#F59E0B] hover:text-[#0F172A] dark:hover:text-white',
  amber:
    'bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] border-[#FDE68A] dark:border-[#F59E0B]/30 font-semibold',
  emerald:
    'bg-[#ECFDF5] dark:bg-[#10B981]/10 text-[#047857] dark:text-[#10B981] border-[#A7F3D0] dark:border-[#10B981]/30 font-semibold',
  indigo:
    'bg-[#EEF2FF] dark:bg-[#6366F1]/10 text-[#4338CA] dark:text-[#A5B4FC] border-[#C7D2FE] dark:border-[#6366F1]/30 font-semibold',
  violet:
    'bg-[#F5F3FF] dark:bg-[#8B5CF6]/10 text-[#6D28D9] dark:text-[#C4B5FD] border-[#DDD6FE] dark:border-[#8B5CF6]/30 font-semibold',
};

export const SkillTag: React.FC<SkillTagProps> = ({
  skill,
  variant = 'default',
  isMutual = false,
  onRemove,
  onClick,
  className = '',
  disableNavigation = false,
}) => {
  const navigate = useNavigate();
  const chosenVariant = isMutual ? 'amber' : variant;

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick(e);
      return;
    }
    if (!disableNavigation) {
      e.stopPropagation();
      navigate(`/skills/${encodeURIComponent(skill)}`);
    }
  };

  return (
    <span
      onClick={handleClick}
      title={`Explore attendees with skill: ${skill}`}
      className={[
        'inline-flex items-center gap-1.5',
        'px-2.5 py-1 rounded-[6px]',
        'font-mono text-[11px] leading-tight border transition-all select-none cursor-pointer',
        'hover:scale-[1.03] active:scale-[0.98] shadow-2xs',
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
          className="flex-shrink-0 ml-0.5 text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  );
};
export default SkillTag;
