import React from 'react';

interface SkillTagProps {
  skill: string;
  variant?: 'default' | 'terracotta' | 'sage' | 'mustard';
}

const variantClasses = {
  default: 'bg-[#EFE9DE] text-[#55514A] border border-[#DDD8CF]',
  terracotta: 'bg-[#F5E8E3] text-[#C86B4A] border border-[#E39A7C]/30',
  sage: 'bg-[#EBF0E8] text-[#63735C] border border-[#879B7A]/30',
  mustard: 'bg-[#F8F0DE] text-[#9B7218] border border-[#D4A24C]/30',
};

export const SkillTag: React.FC<SkillTagProps> = ({ skill, variant = 'default' }) => {
  return (
    <span
      className={`
        inline-block px-2.5 py-0.5 rounded text-xs font-sans font-medium
        ${variantClasses[variant]}
      `}
    >
      {skill}
    </span>
  );
};
