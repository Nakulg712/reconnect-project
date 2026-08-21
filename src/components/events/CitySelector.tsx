import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Search, ChevronDown, Check, X, Sparkles, Building2 } from 'lucide-react';
import { SUPPORTED_CITIES, type CityInfo, matchesCity } from '../../data/cities';
import type { Event } from '../../types';

interface CitySelectorProps {
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  events: Event[];
}

export const CitySelector: React.FC<CitySelectorProps> = ({
  selectedCityId,
  onSelectCity,
  events,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const popoverRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const popularCities = SUPPORTED_CITIES.filter((c) => c.isPopular);
  const selectedCityObj = SUPPORTED_CITIES.find((c) => c.id === selectedCityId) || SUPPORTED_CITIES[0];
  const isCustomCitySelected = !popularCities.some((c) => c.id === selectedCityId) && selectedCityId !== 'all';

  // Compute event counts per city
  const cityCounts = SUPPORTED_CITIES.reduce((acc, city) => {
    if (city.id === 'all') {
      acc[city.id] = events.length;
    } else {
      acc[city.id] = events.filter((e) => matchesCity(e.location, e.city, city.id)).length;
    }
    return acc;
  }, {} as Record<string, number>);

  // Filter cities by search
  const filteredCities = SUPPORTED_CITIES.filter((city) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      city.name.toLowerCase().includes(q) ||
      city.aliases.some((a) => a.toLowerCase().includes(q)) ||
      city.region.toLowerCase().includes(q)
    );
  });

  // Close on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleEscape);
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (cityId: string) => {
    onSelectCity(cityId);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="relative mb-6 select-none" ref={popoverRef}>
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
        {/* Popular Quick Filter Pills */}
        {popularCities.map((city) => {
          const isSelected = selectedCityId === city.id;
          const count = cityCounts[city.id] || 0;

          return (
            <button
              key={city.id}
              onClick={() => onSelectCity(city.id)}
              className={[
                'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer border whitespace-nowrap',
                isSelected
                  ? 'bg-[#0F172A] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0E] border-[#0F172A] dark:border-[#F59E0B] font-bold shadow-xs'
                  : 'bg-white dark:bg-[#111217] text-[#64748B] dark:text-[#CBD5E1] border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              <MapPin
                size={12}
                className={isSelected ? 'text-[#F59E0B] dark:text-[#0B0B0E]' : 'text-[#94A3B8]'}
              />
              <span>{city.name}</span>
              {count > 0 && (
                <span
                  className={[
                    'text-[10px] px-1.5 py-0.2 rounded-full font-bold tabular-nums',
                    isSelected
                      ? 'bg-white/20 dark:bg-black/20 text-white dark:text-[#0B0B0E]'
                      : 'bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#64748B] dark:text-[#94A3B8]',
                  ].join(' ')}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}

        {/* Expandable "+ More Cities" Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          className={[
            'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer border whitespace-nowrap',
            isCustomCitySelected || isOpen
              ? 'bg-[#FFFBEB] dark:bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B] border-[#F59E0B]/40 font-bold shadow-xs'
              : 'bg-white dark:bg-[#111217] text-[#64748B] dark:text-[#CBD5E1] border-dashed border-[#CBD5E1] dark:border-[#23262F] hover:border-[#0F172A] dark:hover:border-[#F59E0B] hover:text-[#0F172A] dark:hover:text-white',
          ].join(' ')}
        >
          <Building2 size={12} className={isCustomCitySelected || isOpen ? 'text-[#F59E0B]' : 'text-[#94A3B8]'} />
          <span>{isCustomCitySelected ? `City: ${selectedCityObj.name}` : '+ More Cities'}</span>
          <ChevronDown
            size={12}
            className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#F59E0B]' : ''}`}
          />
        </button>
      </div>

      {/* Searchable Multi-City Popover Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 top-full mt-2 w-full max-w-sm sm:max-w-md bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] rounded-[16px] shadow-2xl p-4 z-50 text-[#0F172A] dark:text-white"
            style={{
              boxShadow:
                '0 20px 50px -10px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)',
            }}
          >
            {/* Popover Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E2E4E9] dark:border-[#23262F]">
              <div className="flex items-center gap-1.5">
                <MapPin size={14} className="text-[#F59E0B]" />
                <span className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
                  Select Event City
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-6 h-6 rounded-full flex items-center justify-center text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1A1C23] cursor-pointer"
                aria-label="Close city selector"
              >
                <X size={13} />
              </button>
            </div>

            {/* City Search Bar */}
            <div className="relative mb-3">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across all Indian tech hubs..."
                className="w-full pl-8.5 pr-8 py-2 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* City List Grid */}
            <div className="max-h-60 overflow-y-auto space-y-1 pr-1">
              {filteredCities.length > 0 ? (
                filteredCities.map((city) => {
                  const isSelected = selectedCityId === city.id;
                  const count = cityCounts[city.id] || 0;

                  return (
                    <button
                      key={city.id}
                      onClick={() => handleSelect(city.id)}
                      className={[
                        'w-full flex items-center justify-between px-3 py-2 rounded-[8px] transition-all text-left cursor-pointer',
                        isSelected
                          ? 'bg-[#0F172A] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0E] font-bold shadow-2xs'
                          : 'hover:bg-[#F8FAFC] dark:hover:bg-[#1A1C23] text-[#334155] dark:text-[#CBD5E1]',
                      ].join(' ')}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin
                          size={13}
                          className={isSelected ? 'text-[#F59E0B] dark:text-[#0B0B0E]' : 'text-[#94A3B8]'}
                        />
                        <span className="font-sans text-xs font-semibold">{city.name}</span>
                        {city.shortName && city.id !== 'all' && (
                          <span className={`font-mono text-[10px] ${isSelected ? 'opacity-70' : 'text-[#94A3B8]'}`}>
                            · {city.shortName}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {count > 0 ? (
                          <span
                            className={[
                              'font-mono text-[10px] px-2 py-0.5 rounded-full font-bold tabular-nums',
                              isSelected
                                ? 'bg-white/20 dark:bg-black/20 text-white dark:text-[#0B0B0E]'
                                : 'bg-[#FFFBEB] dark:bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/30',
                            ].join(' ')}
                          >
                            {count} {count === 1 ? 'room' : 'rooms'}
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] text-[#94A3B8]">0 rooms</span>
                        )}

                        {isSelected && <Check size={14} className="text-[#F59E0B] dark:text-[#0B0B0E]" />}
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="py-6 text-center text-xs text-[#94A3B8]">
                  <p>No cities matching "{searchQuery}"</p>
                </div>
              )}
            </div>

            {/* Quick Reset Footer */}
            {selectedCityId !== 'all' && (
              <div className="pt-2.5 mt-2 border-t border-[#E2E4E9] dark:border-[#23262F] flex justify-between items-center text-xs">
                <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  Filtered: <strong>{selectedCityObj.name}</strong>
                </span>
                <button
                  onClick={() => handleSelect('all')}
                  className="font-mono text-[11px] text-[#F59E0B] font-bold hover:underline cursor-pointer"
                >
                  Reset to All Cities
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
