import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Globe, Copy, Check } from 'lucide-react';
import { Button } from '../components/common/Button';
import type { EventCategory } from '../types';

const categories: EventCategory[] = [
  'Tech', 'Design', 'Startup', 'AI', 'Open Source', 'Cybersecurity', 'Community', 'Education',
];

const generateCode = () =>
  Math.random().toString(36).substring(2, 8).toUpperCase();

export const CreateEvent: React.FC = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    startTime: '',
    endTime: '',
    location: '',
    category: '' as EventCategory | '',
    isPrivate: false,
  });
  const [accessCode] = useState(generateCode);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(accessCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass = `
    w-full px-4 py-3 bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl
    font-sans text-sm text-[#242321] placeholder-[#A09890]
    focus:outline-none focus:border-[#C86B4A] transition-colors
  `;

  if (submitted) {
    return (
      <div className="min-h-screen px-6 py-16 flex items-center justify-center max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="text-center w-full"
        >
          <div className="w-14 h-14 rounded-full bg-[#EBF0E8] flex items-center justify-center mx-auto mb-6">
            <Check size={24} className="text-[#63735C]" />
          </div>
          <h2 className="font-serif text-3xl text-[#242321] mb-3">Your room is ready.</h2>
          <p className="font-sans text-sm text-[#7A756D] mb-8">
            Share the link or QR code with your attendees. They'll be in the room.
          </p>
          {form.isPrivate && (
            <div className="bg-[#F8F0DE] border border-[#D4A24C]/30 rounded-xl p-6 mb-8">
              <p className="font-sans text-xs font-semibold text-[#9B7218] uppercase tracking-wider mb-2">
                Private access code
              </p>
              <p className="font-serif text-4xl tracking-[0.2em] text-[#242321] mb-3">{accessCode}</p>
              <p className="font-sans text-xs text-[#7A756D]">
                Share this with your attendees or print the QR code below.
              </p>
            </div>
          )}
          <Button variant="terracotta" size="lg" fullWidth onClick={() => setSubmitted(false)}>
            Create another event
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <h1 className="font-serif text-3xl md:text-4xl text-[#242321] mb-2">
            Create a room.
          </h1>
          <p className="font-sans text-sm text-[#7A756D]">
            Every event becomes a space where connections happen.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-5">
            {/* Event name */}
            <div>
              <label htmlFor="title" className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider block mb-2">
                Event name *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. React Community Night"
                required
                className={inputClass}
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider block mb-2">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="What's this event about? Who should come?"
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider block mb-2">
                Date *
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            {/* Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="startTime" className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider block mb-2">
                  Start time
                </label>
                <input
                  id="startTime"
                  name="startTime"
                  type="time"
                  value={form.startTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="endTime" className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider block mb-2">
                  End time
                </label>
                <input
                  id="endTime"
                  name="endTime"
                  type="time"
                  value={form.endTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider block mb-2">
                Location *
              </label>
              <input
                id="location"
                name="location"
                type="text"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. WeWork Cyber City, Gurugram"
                required
                className={inputClass}
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider block mb-2">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className={`${inputClass} appearance-none`}
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Visibility toggle */}
            <div>
              <p className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider mb-3">
                Visibility
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, isPrivate: false }))}
                  aria-pressed={!form.isPrivate}
                  className={`
                    flex items-center gap-2.5 px-4 py-3 rounded-xl border font-sans text-sm font-medium transition-colors
                    ${!form.isPrivate
                      ? 'border-[#242321] bg-[#F7F4EE] text-[#242321]'
                      : 'border-[#DDD8CF] text-[#7A756D] hover:border-[#C5BFB4]'
                    }
                  `}
                >
                  <Globe size={16} />
                  Public
                </button>
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, isPrivate: true }))}
                  aria-pressed={form.isPrivate}
                  className={`
                    flex items-center gap-2.5 px-4 py-3 rounded-xl border font-sans text-sm font-medium transition-colors
                    ${form.isPrivate
                      ? 'border-[#242321] bg-[#F7F4EE] text-[#242321]'
                      : 'border-[#DDD8CF] text-[#7A756D] hover:border-[#C5BFB4]'
                    }
                  `}
                >
                  <Lock size={16} />
                  Private
                </button>
              </div>
            </div>

            {/* Private access code preview */}
            <AnimatePresence>
              {form.isPrivate && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="border border-[#D4A24C]/40 rounded-xl overflow-hidden">
                    {/* Code section */}
                    <div className="bg-[#F8F0DE] p-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-sans text-xs font-semibold text-[#9B7218] uppercase tracking-wider">
                          Access code
                        </p>
                        <button
                          type="button"
                          onClick={handleCopy}
                          aria-label="Copy access code"
                          className="flex items-center gap-1.5 font-sans text-xs text-[#9B7218] hover:text-[#7a5a10] transition-colors"
                        >
                          {copied ? <Check size={12} /> : <Copy size={12} />}
                          {copied ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="font-serif text-3xl tracking-[0.2em] text-[#242321]">
                        {accessCode}
                      </p>
                      <p className="font-sans text-xs text-[#7A756D] mt-1">
                        Share this with your attendees or print the QR below.
                      </p>
                    </div>

                    {/* QR preview */}
                    <div className="bg-[#F7F4EE] p-4 border-t border-[#D4A24C]/20">
                      <p className="font-sans text-xs font-semibold text-[#55514A] uppercase tracking-wider mb-3">
                        QR code — print for entrance
                      </p>
                      <div className="flex gap-4 items-center">
                        {/* Simple QR visual */}
                        <div className="w-24 h-24 bg-white border border-[#DDD8CF] rounded-lg p-2 flex-shrink-0">
                          <div className="w-full h-full grid grid-cols-7 gap-0.5">
                            {Array.from({ length: 49 }).map((_, i) => {
                              const corners = [0, 1, 2, 7, 8, 9, 14, 15, 16, 3, 10, 17,
                                32, 33, 34, 39, 40, 41, 46, 47, 48, 35, 42, 37,
                                6, 13, 20, 27, 4, 11, 5, 12, 43, 36, 44, 45];
                              const isFilled = corners.includes(i) || (Math.random() > 0.6 && i > 20 && i < 40);
                              return (
                                <div
                                  key={i}
                                  className={`rounded-[1px] ${isFilled ? 'bg-[#242321]' : 'bg-transparent'}`}
                                />
                              );
                            })}
                          </div>
                        </div>
                        <div>
                          <p className="font-sans text-xs text-[#55514A] leading-relaxed">
                            Attendees scan this to join the private room instantly.
                          </p>
                          <p className="font-sans text-xs text-[#A09890] mt-1">
                            Code: <span className="font-semibold text-[#55514A]">{accessCode}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="terracotta"
                size="lg"
                fullWidth
                disabled={!form.title || !form.date || !form.location}
              >
                Create event
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
