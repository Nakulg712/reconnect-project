import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, QrCode, Sparkles, ExternalLink, Plus, Edit2, ShieldCheck, Tag } from 'lucide-react';
import { Avatar } from '../components/common/Avatar';
import { SkillTag } from '../components/common/SkillTag';
import { Button } from '../components/common/Button';

export const Profile: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Aarav Mehta',
    role: 'Staff Product Designer',
    company: 'Zepto',
    city: 'New Delhi / Gurugram',
    bio: 'Designing token architectures, multi-brand component libraries, and spatial interfaces. Previously built design foundations at Razorpay.',
    linkedin: 'linkedin.com/in/aaravmehta',
    github: 'github.com/aaravmehta',
    skills: ['Design Tokens', 'Figma Variables', 'React & Radix', 'Spatial UI', 'Micro-Interactions'],
  });

  const [newSkill, setNewSkill] = useState('');

  const passUrl = `${window.location.origin}/profile/usr-aarav`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(passUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim() || profile.skills.includes(newSkill.trim())) return;
    setProfile({
      ...profile,
      skills: [...profile.skills, newSkill.trim()],
    });
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter((s) => s !== skillToRemove),
    });
  };

  return (
    <div className="min-h-screen px-6 py-10 max-w-4xl mx-auto select-none">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex items-center justify-between gap-4 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <ShieldCheck size={12} className="text-[#F59E0B]" />
              Verified Event Pass
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Personal Event Pass
          </h1>
          <p className="font-sans text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
            Your instant IRL handshake. Let other attendees scan your badge in real time.
          </p>
        </div>

        <Button
          variant={isEditing ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setIsEditing(!isEditing)}
        >
          <Edit2 size={13} />
          <span>{isEditing ? 'Done Editing' : 'Edit Dossier'}</span>
        </Button>
      </motion.div>

      <div className="grid md:grid-cols-12 gap-8">
        {/* Left: 3D Holographic Attendee Pass Badge */}
        <div className="md:col-span-5 flex justify-center">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-[340px] rounded-[20px] bg-[#111217] text-white border border-[#23262F] p-6 shadow-2xl relative overflow-hidden"
            style={{
              boxShadow:
                '0 20px 50px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            }}
          >
            {/* Top Pass Indicator */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#23262F]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold">
                ● Live Handshake Pass
              </span>
              <span className="font-mono text-[10px] text-[#94A3B8]">#ID-88291</span>
            </div>

            {/* Avatar & Name */}
            <div className="flex flex-col items-center text-center mb-5">
              <Avatar initials="AM" name={profile.name} size="xl" isConnected className="mb-3" />
              <h2 className="font-display text-xl font-bold text-white">{profile.name}</h2>
              <p className="font-sans text-xs text-[#94A3B8]">{profile.role}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] mt-0.5">
                {profile.company} · {profile.city}
              </p>
            </div>

            {/* QR Code Container */}
            <div className="rounded-[14px] bg-white p-4 flex flex-col items-center justify-center mb-4 shadow-inner">
              <QRCodeSVG value={passUrl} size={150} level="H" fgColor="#0F172A" bgColor="#FFFFFF" />
              <p className="font-mono text-[9px] uppercase tracking-wider text-[#64748B] mt-2 font-bold">
                Scan to add Aarav instantly
              </p>
            </div>

            <Button variant="secondary" size="sm" fullWidth onClick={handleCopyLink}>
              {copied ? <Check size={13} className="text-[#10B981]" /> : <Copy size={13} />}
              <span>{copied ? 'Pass Link Copied!' : 'Copy Pass URL'}</span>
            </Button>
          </motion.div>
        </div>

        {/* Right: Editable Dossier Details */}
        <div className="md:col-span-7 space-y-6">
          {/* Identity & Bio Card */}
          <div className="rounded-[14px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-6 shadow-xs">
            <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-white mb-4 pb-2 border-b border-[#E2E4E9] dark:border-[#23262F]">
              Attendee Dossier
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1 font-semibold">
                  What you are building
                </label>
                {isEditing ? (
                  <textarea
                    rows={3}
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
                  />
                ) : (
                  <p className="font-sans text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                    {profile.bio}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2 font-semibold">
                  Focus Topics & Skills
                </label>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {profile.skills.map((s) => (
                    <SkillTag
                      key={s}
                      skill={s}
                      onRemove={isEditing ? () => handleRemoveSkill(s) : undefined}
                    />
                  ))}
                </div>

                {isEditing && (
                  <form onSubmit={handleAddSkill} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add topic (e.g. LLM Evaluation)..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
                    />
                    <Button variant="primary" size="sm" type="submit">
                      <Plus size={12} /> Add
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Social Profiles Card */}
          <div className="rounded-[14px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-6 shadow-xs">
            <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-white mb-3 pb-2 border-b border-[#E2E4E9] dark:border-[#23262F]">
              Connected Profiles
            </h3>

            <div className="space-y-2.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
              <div className="flex items-center justify-between p-2.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F]">
                <span>LinkedIn</span>
                <span className="text-[#0F172A] dark:text-white font-semibold">{profile.linkedin}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F]">
                <span>GitHub</span>
                <span className="text-[#0F172A] dark:text-white font-semibold">{profile.github}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
