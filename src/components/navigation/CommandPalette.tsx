import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Calendar,
  Users,
  Compass,
  Link2,
  Sparkles,
  Plus,
  QrCode,
  ArrowRight,
  Sun,
  Moon,
  UserCheck,
  Code2,
} from 'lucide-react';
import { mockEvents } from '../../data/mockEvents';
import { mockPeople } from '../../data/mockPeople';
import { useTheme } from '../../context/ThemeContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQR?: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenQR,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Global escape listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Filter Items
  const cleanQ = query.toLowerCase().trim();

  const matchingEvents = mockEvents.filter(
    (e) =>
      !cleanQ ||
      e.title.toLowerCase().includes(cleanQ) ||
      e.location.toLowerCase().includes(cleanQ) ||
      e.category.toLowerCase().includes(cleanQ) ||
      e.city.toLowerCase().includes(cleanQ)
  );

  const matchingPeople = mockPeople.filter(
    (p) =>
      !cleanQ ||
      p.name.toLowerCase().includes(cleanQ) ||
      p.role.toLowerCase().includes(cleanQ) ||
      p.company.toLowerCase().includes(cleanQ) ||
      p.skills.some((s) => s.toLowerCase().includes(cleanQ))
  );

  // Quick Action Items
  const actions = [
    {
      id: 'act-qr',
      type: 'action' as const,
      title: 'Scan QR / Room PIN Check-In',
      subtitle: 'Join a live gathering room instantly',
      icon: QrCode,
      category: 'Quick Action',
      perform: () => {
        onClose();
        onOpenQR?.();
      },
    },
    {
      id: 'act-discover',
      type: 'action' as const,
      title: 'Shared Ground Engine',
      subtitle: 'Find attendees with 2+ mutual gatherings',
      icon: Sparkles,
      category: 'Navigation',
      perform: () => {
        navigate('/discover');
        onClose();
      },
    },
    {
      id: 'act-explore',
      type: 'action' as const,
      title: 'Explore All Gathering Rooms',
      subtitle: 'Browse live, upcoming, and past events',
      icon: Compass,
      category: 'Navigation',
      perform: () => {
        navigate('/explore');
        onClose();
      },
    },
    {
      id: 'act-connections',
      type: 'action' as const,
      title: 'The Living Rolodex',
      subtitle: 'Review persistent context connections',
      icon: Link2,
      category: 'Navigation',
      perform: () => {
        navigate('/connections');
        onClose();
      },
    },
    {
      id: 'act-skills',
      type: 'action' as const,
      title: 'Craft & Tech Stack Directory',
      subtitle: 'Explore practitioners clustered by skills & topics',
      icon: Code2,
      category: 'Navigation',
      perform: () => {
        navigate('/skills');
        onClose();
      },
    },
    {
      id: 'act-create',
      type: 'action' as const,
      title: 'Host a Gathering Room',
      subtitle: 'Create a new event room with instant QR pass',
      icon: Plus,
      category: 'Quick Action',
      perform: () => {
        navigate('/create-event');
        onClose();
      },
    },
    {
      id: 'act-profile',
      type: 'action' as const,
      title: 'My Profile Pass & QR Dossier',
      subtitle: 'Manage bio, skills, and event credentials',
      icon: UserCheck,
      category: 'Navigation',
      perform: () => {
        navigate('/profile');
        onClose();
      },
    },
    {
      id: 'act-theme',
      type: 'action' as const,
      title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      subtitle: `Toggle between Alabaster and Obsidian themes`,
      icon: theme === 'dark' ? Sun : Moon,
      category: 'Preference',
      perform: () => {
        toggleTheme();
        onClose();
      },
    },
  ];

  const matchingActions = actions.filter(
    (a) =>
      !cleanQ ||
      a.title.toLowerCase().includes(cleanQ) ||
      a.subtitle.toLowerCase().includes(cleanQ) ||
      a.category.toLowerCase().includes(cleanQ)
  );

  // Combine items for navigation
  const allResults = [
    ...matchingActions.slice(0, cleanQ ? 4 : 5).map((a) => ({
      id: a.id,
      type: 'action' as const,
      title: a.title,
      subtitle: a.subtitle,
      categoryBadge: a.category,
      icon: a.icon,
      perform: a.perform,
    })),
    ...matchingEvents.slice(0, cleanQ ? 4 : 3).map((e) => ({
      id: `evt-${e.id}`,
      type: 'event' as const,
      title: e.title,
      subtitle: `${e.category} • ${e.location}`,
      categoryBadge: e.city,
      icon: Calendar,
      perform: () => {
        navigate(`/events/${e.id}`);
        onClose();
      },
    })),
    ...matchingPeople.slice(0, cleanQ ? 5 : 3).map((p) => ({
      id: `usr-${p.id}`,
      type: 'person' as const,
      title: p.name,
      subtitle: `${p.role} @ ${p.company}`,
      categoryBadge: 'Attendee',
      icon: Users,
      perform: () => {
        navigate(`/chat/${p.id}`);
        onClose();
      },
    })),
  ];

  // Keyboard navigation within list
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(allResults.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + allResults.length) % Math.max(allResults.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (allResults[selectedIndex]) {
        allResults[selectedIndex].perform();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="relative w-full max-w-xl rounded-[18px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] shadow-2xl overflow-hidden z-10"
            style={{
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(245, 158, 11, 0.2)',
            }}
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-[#E2E4E9] dark:border-[#23262F] gap-3 bg-white dark:bg-[#111217]">
              <Search size={18} className="text-[#94A3B8]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search rooms, attendees, skills, or actions..."
                className="w-full bg-transparent font-sans text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none"
              />
              <span className="font-mono text-[10px] bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#64748B] dark:text-[#94A3B8] px-2 py-0.5 rounded-[4px] border border-[#E2E8F0] dark:border-[#23262F] whitespace-nowrap">
                ESC
              </span>
            </div>

            {/* Results List */}
            <div className="max-h-84 overflow-y-auto p-2 space-y-1">
              {allResults.length > 0 ? (
                allResults.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = selectedIndex === idx;

                  return (
                    <div
                      key={item.id}
                      onClick={item.perform}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={[
                        'flex items-center justify-between px-3 py-2.5 rounded-[10px] cursor-pointer transition-colors select-none',
                        isSelected
                          ? 'bg-[#F59E0B]/10 text-[#0F172A] dark:text-white border border-[#F59E0B]/30'
                          : 'hover:bg-[#F8FAFC] dark:hover:bg-[#181A22] text-[#475569] dark:text-[#CBD5E1] border border-transparent',
                      ].join(' ')}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={[
                            'w-8 h-8 rounded-[8px] flex items-center justify-center border shrink-0',
                            isSelected
                              ? 'bg-[#F59E0B] text-[#0B0B0E] border-[#F59E0B] shadow-xs'
                              : 'bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#64748B] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#23262F]',
                          ].join(' ')}
                        >
                          <Icon size={15} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-display text-sm font-bold truncate leading-tight text-[#0F172A] dark:text-white">
                              {item.title}
                            </p>
                            {item.categoryBadge && (
                              <span className="font-mono text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#64748B] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#23262F]">
                                {item.categoryBadge}
                              </span>
                            )}
                          </div>
                          <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      {isSelected && (
                        <ArrowRight size={14} className="text-[#F59E0B] flex-shrink-0 ml-2" />
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="py-10 text-center text-xs font-mono text-[#94A3B8]">
                  No matching rooms or people found for "{query}".
                </div>
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 bg-[#FAFAFC] dark:bg-[#0E0F13] border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
              <div className="flex items-center gap-3">
                <span>↑ ↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <div className="flex items-center gap-2">
                <span>ESC to Close</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default CommandPalette;
