import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Check, Lock, X, Trash2, Plus, Sparkles } from 'lucide-react';
import { useMemoryNotes } from '../../lib/memoryNotes';

export interface QuickNotePopoverProps {
  personId?: string;
  personName: string;
  onSaveNote?: (note: string) => void;
  existingNotes?: string[];
  triggerLabel?: string;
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
  personId = '',
  personName,
  onSaveNote,
  existingNotes = [],
  triggerLabel = 'Note',
}) => {
  const fallbackId = personId || personName.toLowerCase().replace(/\s+/g, '-');
  const { notes, addNote, removeNote, hasNotes } = useMemoryNotes(fallbackId, existingNotes);

  const [isOpen, setIsOpen] = useState(false);
  const [customNote, setCustomNote] = useState('');
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on modal open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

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

  const handleToggleTag = (text: string) => {
    if (notes.includes(text)) {
      removeNote(text);
      setSavedFeedback(`Removed "${text}"`);
    } else {
      addNote(text);
      onSaveNote?.(text);
      setSavedFeedback(`Added "${text}"`);
    }
    setTimeout(() => setSavedFeedback(null), 1800);
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customNote.trim();
    if (!clean) return;

    addNote(clean);
    onSaveNote?.(clean);
    setCustomNote('');
    setSavedFeedback(`Saved "${clean}"`);
    setTimeout(() => setSavedFeedback(null), 2000);
  };

  return (
    <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={[
          'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] font-mono text-[11px] transition-all cursor-pointer shadow-xs border',
          hasNotes
            ? 'bg-[#FFFBEB] dark:bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B] border-[#FDE68A] dark:border-[#F59E0B]/30 font-bold'
            : 'bg-white dark:bg-[#1A1C23] hover:bg-[#F8FAFC] dark:hover:bg-[#242731] border-[#E2E4E9] dark:border-[#23262F] text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-white hover:border-[#CBD5E1] dark:hover:border-[#353945]',
        ].join(' ')}
        title="Attach private memory note"
        aria-expanded={isOpen}
      >
        <Tag size={12} className={hasNotes ? 'text-[#F59E0B]' : 'text-[#94A3B8]'} />
        <span>{triggerLabel}</span>
        {notes.length > 0 && (
          <span className="w-4 h-4 rounded-full bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] text-[9px] flex items-center justify-center font-sans font-bold">
            {notes.length}
          </span>
        )}
      </button>

      {/* Dedicated Floating Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#0B0B0E]/60 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Note Popover Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-[18px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-5 sm:p-6 shadow-2xl text-[#0F172A] dark:text-white select-none z-10"
              style={{
                boxShadow:
                  '0 25px 50px -12px rgba(15, 23, 42, 0.35), 0 0 0 1px rgba(245, 158, 11, 0.25)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2E4E9] dark:border-[#23262F]">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0F172A] dark:text-white">
                  <div className="w-6 h-6 rounded-full bg-[#FFFBEB] dark:bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B]">
                    <Lock size={12} />
                  </div>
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
              <p className="text-xs text-[#475569] dark:text-[#94A3B8] mb-4 font-sans leading-relaxed">
                Private context for <strong className="text-[#0F172A] dark:text-white">{personName}</strong>. Visible only to you when reviewing your living rolodex or in chat.
              </p>

              {/* ── Section 1: Saved Notes Display (Visible to User) ── */}
              <div className="mb-4 p-3.5 rounded-[12px] bg-[#F8FAFC] dark:bg-[#181A22] border border-[#E2E4E9] dark:border-[#23262F]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#F59E0B] tracking-wider flex items-center gap-1">
                    <Sparkles size={11} /> Your Saved Notes ({notes.length})
                  </span>
                  {notes.length > 0 && (
                    <span className="font-mono text-[10px] text-[#94A3B8]">
                      Click × to remove
                    </span>
                  )}
                </div>

                {notes.length > 0 ? (
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {notes.map((n, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[8px] bg-white dark:bg-[#111217] border border-[#FDE68A] dark:border-[#F59E0B]/30 text-xs font-sans text-[#0F172A] dark:text-white shadow-2xs group"
                      >
                        <span className="truncate flex-1 font-medium">{n}</span>
                        <button
                          onClick={() => handleToggleTag(n)}
                          className="text-[#94A3B8] hover:text-[#EF4444] p-1 rounded transition-colors cursor-pointer"
                          title="Delete note"
                        >
                          <X size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] text-[#94A3B8] italic py-1">
                    No notes attached yet. Type a custom note below or select a quick tag.
                  </p>
                )}
              </div>

              {/* ── Section 2: Custom Note Input Form ── */}
              <form onSubmit={handleAddCustom} className="mb-4">
                <label className="font-mono text-[10.5px] uppercase font-bold text-[#64748B] dark:text-[#94A3B8] block mb-1.5">
                  Add Custom Note
                </label>
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="e.g. Loves Rust, looking for founding designer..."
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-[8px] bg-[#FAFAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
                  />
                  <button
                    type="submit"
                    disabled={!customNote.trim()}
                    className="px-4 py-2 rounded-[8px] bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] text-xs font-mono font-bold hover:bg-[#1E293B] dark:hover:bg-[#D97706] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer flex-shrink-0"
                  >
                    Save
                  </button>
                </div>
              </form>

              {/* ── Section 3: Quick Context Presets ── */}
              <div>
                <label className="font-mono text-[10.5px] uppercase font-bold text-[#64748B] dark:text-[#94A3B8] block mb-1.5">
                  Quick Suggestion Chips
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CONTEXT_TEMPLATES.map((tpl) => {
                    const isSaved = notes.includes(tpl);
                    return (
                      <button
                        key={tpl}
                        type="button"
                        onClick={() => handleToggleTag(tpl)}
                        className={[
                          'px-2.5 py-1 rounded-[6px] font-mono text-[10.5px] text-left transition-all border cursor-pointer',
                          isSaved
                            ? 'bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] border-[#10B981]/40 font-bold shadow-2xs'
                            : 'bg-[#F8FAFC] dark:bg-[#1A1C23] text-[#475569] dark:text-[#CBD5E1] border-[#E2E4E9] dark:border-[#23262F] hover:border-[#F59E0B]/50 hover:text-[#0F172A] dark:hover:text-white',
                        ].join(' ')}
                      >
                        {isSaved ? '✓ ' : '+ '}
                        {tpl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Real-time Feedback Status */}
              <AnimatePresence>
                {savedFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-mono text-[11px] text-[#059669] dark:text-[#10B981] mt-3 flex items-center gap-1.5 bg-[#ECFDF5] dark:bg-[#10B981]/10 p-2 rounded-[6px] border border-[#A7F3D0] dark:border-[#10B981]/30"
                  >
                    <Check size={12} /> {savedFeedback}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default QuickNotePopover;
