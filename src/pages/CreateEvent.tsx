import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Globe, Copy, Check, QrCode, Sparkles, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from '../components/common/Button';
import type { EventCategory } from '../types';

const CATEGORIES: EventCategory[] = [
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
    w-full px-4 py-2.5 bg-white dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] rounded-[8px]
    font-sans text-xs sm:text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8]
    focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B] shadow-2xs transition-colors
  `;

  if (submitted) {
    return (
      <div className="min-h-screen px-6 py-16 flex items-center justify-center max-w-lg mx-auto select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="text-center w-full rounded-[20px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-8 shadow-xl"
        >
          <div className="w-14 h-14 rounded-full bg-[#ECFDF5] dark:bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center mx-auto mb-4">
            <Check size={28} className="text-[#059669] dark:text-[#10B981]" />
          </div>
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] dark:text-white mb-2">
            Your room is live!
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] mb-6">
            Share the QR code or room PIN with your attendees. They'll be checked in instantly.
          </p>

          <div className="bg-[#111217] text-white border border-[#23262F] rounded-[14px] p-6 mb-6">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] mb-1">
              Room Access PIN
            </p>
            <p className="font-mono text-3xl font-bold tracking-[0.2em] text-white mb-3">
              {accessCode}
            </p>
            <Button variant="secondary" size="sm" fullWidth onClick={handleCopy}>
              {copied ? <Check size={13} className="text-[#10B981]" /> : <Copy size={13} />}
              <span>{copied ? 'PIN Copied!' : 'Copy Access PIN'}</span>
            </Button>
          </div>

          <Button variant="primary" size="lg" fullWidth onClick={() => setSubmitted(false)}>
            Host Another Room
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-10 select-none">
      <div className="max-w-xl mx-auto">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/30 font-mono text-[10px] font-semibold uppercase tracking-wider mb-2">
            <Sparkles size={11} className="text-[#F59E0B]" />
            Host Engine
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Create an Event Room
          </h1>
          <p className="font-sans text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
            Spin up a zero-friction gathering room with instant QR check-in.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-[16px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-6 sm:p-8 shadow-xs">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5 font-semibold">
              Event Title *
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Design Systems Summit 2026"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5 font-semibold">
              Category *
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5 font-semibold">
                Date *
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5 font-semibold">
                Start Time *
              </label>
              <input
                type="time"
                name="startTime"
                value={form.startTime}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5 font-semibold">
              Location & Venue *
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. WeWork Cyber City, Gurugram"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5 font-semibold">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="What will happen in this room?"
              className={inputClass}
            />
          </div>

          <div className="pt-3">
            <Button
              type="submit"
              variant="accent"
              size="lg"
              fullWidth
              disabled={!form.title || !form.date || !form.location}
            >
              <Sparkles size={16} />
              Launch Live Room
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
