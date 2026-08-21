import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Check, Lock, X, Sparkles } from 'lucide-react';

interface QuickNotePopoverProps {
  personName: string;
  onSaveNote?: (note: string) => void;
  existingNotes?: string[];
}

const CONTEXT_TEMPLATES = [
  'Spoke about Series A & pitch',
  'Follow up on coffee next week',
  'Wants intro to design team',
  'Hiring founding engineer',
  'Collaborating on open-source',
  'Discussed AI agent architecture',
];

export const QuickNotePopover: React.FC<QuickNotePopoverProps> = ({
  personName,
  onSaveNote,
  existingNotes = [],
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customNote, setCustomNote] = useState('');
  const [notes, setNotes] = useState<string[]>(existingNotes);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleAddTag = (text: string) => {
    if (notes.includes(text)) return;
    const next = [...notes, text];
    setNotes(next);
    if (onSaveNote) onSaveNote(text);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 1500);
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customNote.trim()) return;
    handleAddTag(customNote.trim());
    setCustomNote('');
  };

  return (
    <div className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-white dark:bg-[#1A1C23] hover:bg-[#F8FAFC] dark:hover:bg-[#242731] border border-[#E2E4E9] dark:border-[#23262F] text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-white font-mono text-[11px] transition-all cursor-pointer shadow-xs hover:border-[#CBD5E1] dark:hover:border-[#353945]"
        title="Attach private memory note"
        aria-expanded={isOpen}
      >
        <Tag size={12} className="text-[#F59E0B]" />
        <span>Note</span>
        {notes.length > 0 && (
          <span className="w-4 h-4 rounded-full bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] text-[9px] flex items-center justify-center font-sans font-bold">
            {notes.length}
          </span>
        )}
      </button>

      {/* Dedicated Floating Modal / Popover (Fixed Overlay to Prevent Any Card Collisions) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Subtle Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              className="fixed inset-0 bg-[#0B0B0E]/50 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Note Popover Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-[16px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-5 shadow-2xl text-[#0F172A] dark:text-white select-none z-10"
              style={{
                boxShadow:
                  '0 25px 50px -12px rgba(15, 23, 42, 0.35), inset 0 1px 0 rgba(255, 255, 255, 1)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#E2E4E9] dark:border-[#23262F]">
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#0F172A] dark:text-white">
                  <Lock size={13} className="text-[#F59E0B]" />
                  <span>Private Memory Stamp</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1A1C23] cursor-pointer"
                  aria-label="Close note"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Description */}
              <p className="text-xs text-[#475569] dark:text-[#94A3B8] mb-3.5 font-sans leading-relaxed">
                Private context for <strong className="text-[#0F172A] dark:text-white">{personName}</strong>. Never visible to other attendees.
              </p>

              {/* Quick Preset Context Chips */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {CONTEXT_TEMPLATES.map((tpl) => {
                  const isSaved = notes.includes(tpl);
                  return (
                    <button
                      key={tpl}
                      onClick={() => handleAddTag(tpl)}
                      className={[
                        'px-2.5 py-1 rounded-[6px] font-mono text-[10.5px] text-left transition-all border cursor-pointer',
                        isSaved
                          ? 'bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] border-[#10B981]/40 font-bold'
                          : 'bg-[#F8FAFC] dark:bg-[#1A1C23] text-[#475569] dark:text-[#CBD5E1] border-[#E2E4E9] dark:border-[#23262F] hover:border-[#F59E0B]/50 hover:text-[#0F172A] dark:hover:text-white',
                      ].join(' ')}
                    >
                      {isSaved ? '✓ ' : '+ '}
                      {tpl}
                    </button>
                  );
                })}
              </div>

              {/* Custom Input Form */}
              <form onSubmit={handleAddCustom} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Custom note (e.g. loves Rust)..."
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-[6px] bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] text-xs font-mono font-bold hover:bg-[#1E293B] dark:hover:bg-[#D97706] cursor-pointer"
                >
                  Save
                </button>
              </form>

              {/* Success Notification */}
              {savedSuccess && (
                <p className="font-mono text-[11px] text-[#059669] dark:text-[#10B981] mt-3 flex items-center gap-1">
                  <Check size={12} /> Saved to private context thread
                </p>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
