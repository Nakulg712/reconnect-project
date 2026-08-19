import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Plus, Edit3 } from 'lucide-react';
import { Avatar } from '../components/common/Avatar';
import { SkillTag } from '../components/common/SkillTag';
import { Button } from '../components/common/Button';
import { mockEvents } from '../data/mockEvents';

const currentUser = {
  name: 'Your Profile',
  role: 'Product Engineer',
  company: 'Independent',
  bio: 'Building Reconnect. Interested in developer tools, community platforms, and human-centered design.',
  avatar: 'YO',
  avatarColor: '#C86B4A',
  skills: ['React', 'TypeScript', 'Product Design', 'Developer Tools'],
  linkedin: '',
  github: '',
  joinedEventIds: ['evt-001', 'evt-002', 'evt-005', 'evt-007'],
};

export const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const joinedEvents = mockEvents.filter((e) => currentUser.joinedEventIds.includes(e.id));

  return (
    <div className="min-h-screen px-6 py-8 max-w-2xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="font-serif text-3xl md:text-4xl text-[#242321] mb-2">Profile</h1>
        <p className="font-sans text-sm text-[#7A756D]">How others see you at events.</p>
      </motion.div>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="bg-[#EFE9DE] rounded-2xl p-6 mb-6"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <Avatar initials={currentUser.avatar} color={currentUser.avatarColor} size="xl" />
            <div>
              <h2 className="font-serif text-2xl text-[#242321]">{currentUser.name}</h2>
              <p className="font-sans text-sm text-[#55514A]">{currentUser.role}</p>
              <p className="font-sans text-xs text-[#7A756D]">{currentUser.company}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            aria-label="Edit profile"
          >
            <Edit3 size={14} />
            Edit
          </Button>
        </div>

        <p className="font-sans text-sm text-[#55514A] leading-relaxed mb-4">{currentUser.bio}</p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {currentUser.skills.map((skill) => (
            <SkillTag key={skill} skill={skill} />
          ))}
          <button
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-sans text-[#A09890] border border-dashed border-[#C5BFB4] hover:border-[#A09890] transition-colors"
            aria-label="Add skill"
          >
            <Plus size={10} />
            Add skill
          </button>
        </div>

        {/* Social links */}
        <div className="flex gap-3">
          <button className="flex items-center gap-1.5 font-sans text-xs text-[#A09890] hover:text-[#C86B4A] transition-colors">
            <ExternalLink size={13} />
            Add LinkedIn
          </button>
          <button className="flex items-center gap-1.5 font-sans text-xs text-[#A09890] hover:text-[#C86B4A] transition-colors">
            <ExternalLink size={13} />
            Add GitHub
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-3 gap-3 mb-8"
      >
        {[
          { value: joinedEvents.length, label: 'Events joined' },
          { value: '3', label: 'Connections' },
          { value: '1', label: 'Pending' },
        ].map(({ value, label }) => (
          <div key={label} className="bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl p-4 text-center">
            <p className="font-serif text-2xl text-[#242321] mb-0.5">{value}</p>
            <p className="font-sans text-xs text-[#7A756D]">{label}</p>
          </div>
        ))}
      </motion.div>

      {/* Events history */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        <h3 className="font-sans text-xs font-semibold text-[#7A756D] uppercase tracking-wider mb-4">
          Events you've attended
        </h3>
        <div className="space-y-2">
          {joinedEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-center gap-3 p-3 bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl"
            >
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: event.coverColor }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-sans text-sm font-medium text-[#242321] truncate">{event.title}</p>
                <p className="font-sans text-xs text-[#A09890]">{event.date}</p>
              </div>
              <span className={`font-sans text-xs font-semibold px-2 py-0.5 rounded ${
                event.status === 'live' ? 'text-[#C86B4A] bg-[#F5E8E3]' :
                event.status === 'upcoming' ? 'text-[#63735C] bg-[#EBF0E8]' :
                'text-[#7A756D] bg-[#EFE9DE]'
              }`}>
                {event.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
