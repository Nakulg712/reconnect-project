import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Code2,
  Users,
  Sparkles,
  MapPin,
  MessageSquare,
  User,
  ArrowRight,
  Filter,
  CheckCircle2,
  Calendar,
  Layers,
  Plus,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { mockPeople } from '../data/mockPeople';
import { mockEvents } from '../data/mockEvents';
import type { Person } from '../types';
import { Avatar } from '../components/common/Avatar';
import { Button } from '../components/common/Button';
import { SkillTag } from '../components/common/SkillTag';
import { CardSpotlight } from '../components/ui/card-spotlight';
import { PersonModal } from '../components/people/PersonModal';

// Skill Categorization mapping
const CATEGORY_MAP: Record<string, string> = {
  React: 'Frontend',
  TypeScript: 'Frontend',
  'Next.js': 'Frontend',
  Svelte: 'Frontend',
  CSS: 'Frontend',
  'Node.js': 'Backend & Data',
  PostgreSQL: 'Backend & Data',
  Python: 'Backend & Data',
  Java: 'Backend & Data',
  Microservices: 'Backend & Data',
  'System Design': 'Backend & Data',
  LLMs: 'AI & ML',
  RAG: 'AI & ML',
  'Fine-tuning': 'AI & ML',
  NLP: 'AI & ML',
  Figma: 'Design & UX',
  'Design Systems': 'Design & UX',
  'Design Tokens': 'Design & UX',
  UX: 'Design & UX',
  'UX Research': 'Design & UX',
  'Interaction Design': 'Design & UX',
  'User Testing': 'Design & UX',
  'Product Strategy': 'Leadership & Founders',
  Fundraising: 'Leadership & Founders',
  B2B: 'Leadership & Founders',
  GTM: 'Leadership & Founders',
  'Engineering Leadership': 'Leadership & Founders',
  'Indie Hacking': 'Leadership & Founders',
};

const CATEGORIES = [
  'All',
  'Frontend',
  'Backend & Data',
  'AI & ML',
  'Design & UX',
  'Leadership & Founders',
];

const INITIAL_SKILLS_COUNT = 8;

export const SkillsDirectory: React.FC = () => {
  const { skillName: paramSkill } = useParams<{ skillName?: string }>();
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Compute all unique skills with frequency counts
  const allSkillsWithCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    mockPeople.forEach((p) => {
      p.skills?.forEach((s) => {
        counts[s] = (counts[s] || 0) + 1;
      });
    });

    return Object.entries(counts)
      .map(([skill, count]) => ({
        name: skill,
        count,
        category: CATEGORY_MAP[skill] || 'Other',
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, []);

  // Determine active selected skill (from URL param or default to most popular)
  const activeSkill = useMemo(() => {
    if (paramSkill) {
      const decoded = decodeURIComponent(paramSkill);
      const match = allSkillsWithCounts.find(
        (s) => s.name.toLowerCase() === decoded.toLowerCase()
      );
      if (match) return match.name;
      return decoded;
    }
    return allSkillsWithCounts[0]?.name || 'React';
  }, [paramSkill, allSkillsWithCounts]);

  // Filter skill tags based on category & search
  const visibleSkills = useMemo(() => {
    return allSkillsWithCounts.filter((s) => {
      const matchesCategory =
        activeCategory === 'All' || s.category === activeCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allSkillsWithCounts, activeCategory, searchQuery]);

  // Displayed skills: Top N + activeSkill if not expanded, or all visible skills if expanded
  const displayedSkills = useMemo(() => {
    if (isExpanded || searchQuery.trim() || activeCategory !== 'All') {
      return visibleSkills;
    }

    const topSkills = visibleSkills.slice(0, INITIAL_SKILLS_COUNT);
    const hasActiveSkill = topSkills.some(
      (s) => s.name.toLowerCase() === activeSkill.toLowerCase()
    );

    if (!hasActiveSkill) {
      const activeObj = visibleSkills.find(
        (s) => s.name.toLowerCase() === activeSkill.toLowerCase()
      );
      if (activeObj) {
        return [...topSkills, activeObj];
      }
    }

    return topSkills;
  }, [visibleSkills, isExpanded, searchQuery, activeCategory, activeSkill]);

  const remainingSkillsCount = Math.max(0, visibleSkills.length - displayedSkills.length);

  // Get people who have the activeSkill
  const practitioners = useMemo(() => {
    return mockPeople.filter((p) =>
      p.skills?.some(
        (s) => s.toLowerCase() === activeSkill.toLowerCase()
      )
    );
  }, [activeSkill]);

  // Find gatherings where practitioners of this craft meet
  const relatedEvents = useMemo(() => {
    const practitionerEventIds = new Set(
      practitioners.flatMap((p) => p.eventIds || [])
    );
    return mockEvents.filter((e) => practitionerEventIds.has(e.id)).slice(0, 3);
  }, [practitioners]);

  const handleSelectSkill = (skill: string) => {
    navigate(`/skills/${encodeURIComponent(skill)}`);
  };

  return (
    <div className="min-h-screen px-6 py-10 max-w-6xl mx-auto select-none">
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <Code2 size={12} className="text-[#F59E0B]" />
              Craft & Tech Stack Directory
            </span>
            <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              {allSkillsWithCounts.length} Specialized Topics Across Network
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Shared Ground by Craft
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] mt-1 max-w-xl">
            Explore attendees, mutual connections, and real-world gatherings clustered by tech stack and discipline.
          </p>
        </div>

        {/* Live Skill Metric Card */}
        <div className="p-4 rounded-[14px] bg-white/90 dark:bg-[#111217]/90 backdrop-blur-md border border-[#E2E4E9] dark:border-[#23262F] shadow-xs flex items-center gap-4 min-w-[240px]">
          <div className="w-11 h-11 rounded-[10px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B]">
            <Sparkles size={20} />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase font-bold text-[#94A3B8] block">
              Active Focus
            </span>
            <span className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
              {activeSkill}
            </span>
            <span className="font-mono text-xs text-[#10B981] font-semibold block">
              {practitioners.length} Practitioners Found
            </span>
          </div>
        </div>
      </motion.div>

      {/* Category Pills & Search Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search skills, e.g. React, TypeScript, Figma, LLMs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-[8px] bg-white/90 dark:bg-[#111217]/90 backdrop-blur-md border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#F59E0B] shadow-2xs"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1 bg-[#F1F5F9]/90 dark:bg-[#111217]/90 backdrop-blur-md p-1 rounded-[8px] border border-[#E2E8F0] dark:border-[#23262F] overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                if (cat !== 'All') setIsExpanded(true);
              }}
              className={[
                'px-3 py-1 rounded-[6px] font-mono text-[11px] uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer',
                activeCategory === cat
                  ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-[#F59E0B] font-bold shadow-xs'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sleek, Compact Skill Tags Cloud Bar with + More Skills Toggle */}
      <div className="mb-10 p-4 sm:p-5 rounded-[18px] bg-white/85 dark:bg-[#111217]/85 backdrop-blur-md border border-[#E2E4E9] dark:border-[#23262F] shadow-xs transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1.5">
            <Filter size={12} className="text-[#F59E0B]" /> Select Topic Focus
          </span>
          <span className="font-mono text-[11px] text-[#94A3B8]">
            {isExpanded ? `Showing all ${visibleSkills.length} topics` : `Top topics (${displayedSkills.length}/${visibleSkills.length})`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {displayedSkills.map((s) => {
            const isSelected = s.name.toLowerCase() === activeSkill.toLowerCase();
            return (
              <button
                key={s.name}
                onClick={() => handleSelectSkill(s.name)}
                className={[
                  'inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] font-mono text-xs transition-all cursor-pointer select-none',
                  isSelected
                    ? 'bg-[#F59E0B] text-[#0B0B0E] font-bold shadow-md ring-2 ring-[#F59E0B]/40 scale-105'
                    : 'bg-[#F8FAFC] dark:bg-[#181A22] text-[#334155] dark:text-[#CBD5E1] border border-[#E2E8F0] dark:border-[#23262F] hover:border-[#F59E0B] hover:text-[#0F172A] dark:hover:text-white',
                ].join(' ')}
              >
                <span>{s.name}</span>
                <span
                  className={[
                    'px-1.5 py-0.2 rounded-full text-[10px] font-semibold',
                    isSelected
                      ? 'bg-black/20 text-[#0B0B0E]'
                      : 'bg-[#E2E8F0] dark:bg-[#23262F] text-[#64748B] dark:text-[#94A3B8]',
                  ].join(' ')}
                >
                  {s.count}
                </span>
              </button>
            );
          })}

          {/* Dynamic + More Skills Button */}
          {visibleSkills.length > INITIAL_SKILLS_COUNT && !searchQuery.trim() && activeCategory === 'All' && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={[
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] font-mono text-xs font-bold transition-all cursor-pointer select-none shadow-2xs',
                isExpanded
                  ? 'bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#64748B] dark:text-[#94A3B8] border border-[#CBD5E1] dark:border-[#353945] hover:text-[#0F172A] dark:hover:text-white'
                  : 'bg-[#FFFBEB] dark:bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B] border border-[#F59E0B]/40 hover:bg-[#F59E0B] hover:text-[#0B0B0E]',
              ].join(' ')}
            >
              {isExpanded ? (
                <>
                  <ChevronUp size={13} />
                  <span>Show Fewer</span>
                </>
              ) : (
                <>
                  <Plus size={13} />
                  <span>More Skills ({remainingSkillsCount}+)</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white">
            People specializing in <span className="text-[#F59E0B] underline decoration-[#F59E0B]/40">{activeSkill}</span>
          </h2>
          <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-[6px] bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#475569] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#23262F]">
            {practitioners.length} {practitioners.length === 1 ? 'Person' : 'People'}
          </span>
        </div>
      </div>

      {/* Practitioners Cards Grid with CardSpotlight */}
      {practitioners.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {practitioners.map((person) => {
            const isConnected = person.connectionStatus === 'connected';

            return (
              <CardSpotlight
                key={person.id}
                color="#2b2315"
                radius={280}
                className="p-6 rounded-[20px] bg-white/90 dark:bg-[#111217]/90 backdrop-blur-md border border-[#E2E4E9] dark:border-[#23262F] flex flex-col justify-between shadow-xs hover:border-[#F59E0B] dark:hover:border-[#F59E0B] transition-all cursor-pointer select-none"
                onClick={() => setSelectedPerson(person)}
              >
                <div className="relative z-20">
                  {/* Top Card Row */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar
                        initials={person.avatar}
                        name={person.name}
                        size="md"
                        isConnected={isConnected}
                      />
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-white hover:text-[#F59E0B] transition-colors leading-tight">
                          {person.name}
                        </h3>
                        <p className="font-sans text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5 font-medium">
                          {person.role}
                        </p>
                        <p className="font-mono text-[10px] text-[#94A3B8] uppercase">
                          {person.company}
                        </p>
                      </div>
                    </div>

                    {isConnected && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] font-mono text-[10px] font-semibold border border-[#10B981]/30">
                        <CheckCircle2 size={10} /> Connected
                      </span>
                    )}
                  </div>

                  {/* Bio Excerpt */}
                  {person.bio && (
                    <p className="font-sans text-xs text-[#475569] dark:text-[#CBD5E1] leading-relaxed line-clamp-2 mb-4">
                      {person.bio}
                    </p>
                  )}

                  {/* Skill Badges */}
                  <div className="mb-4">
                    <span className="font-mono text-[9px] uppercase font-bold text-[#94A3B8] block mb-1.5">
                      Tech Stack & Craft
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {person.skills?.map((skill) => (
                        <SkillTag
                          key={skill}
                          skill={skill}
                          isMutual={skill.toLowerCase() === activeSkill.toLowerCase()}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectSkill(skill);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="relative z-20 pt-4 border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between gap-2 mt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPerson(person);
                    }}
                    className="font-mono text-xs font-bold text-[#0F172A] dark:text-white hover:text-[#F59E0B] flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <User size={13} />
                    <span>View Dossier</span>
                  </button>

                  <Button
                    variant={isConnected ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/chat/${person.id}`);
                    }}
                  >
                    <MessageSquare size={13} />
                    <span>{isConnected ? 'Message' : 'Connect'}</span>
                  </Button>
                </div>
              </CardSpotlight>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 rounded-[16px] bg-white/90 dark:bg-[#111217]/90 backdrop-blur-md border border-dashed border-[#CBD5E1] dark:border-[#23262F] p-8 mb-12">
          <p className="font-display text-xl font-bold text-[#0F172A] dark:text-white mb-2">
            No attendees found for {activeSkill}
          </p>
          <p className="font-sans text-xs text-[#64748B] dark:text-[#94A3B8] mb-4">
            Try selecting a different skill or search query from the cloud above.
          </p>
        </div>
      )}

      {/* Gatherings with High Density of this Skill */}
      {relatedEvents.length > 0 && (
        <section className="p-6 rounded-[20px] bg-white/85 dark:bg-[#111217]/85 backdrop-blur-md border border-[#E2E4E9] dark:border-[#23262F] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F59E0B] flex items-center gap-1.5">
                <Calendar size={13} /> Real-World Hubs
              </span>
              <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-white mt-0.5">
                Gatherings where {activeSkill} practitioners meet
              </h3>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/explore')}>
              All Events <ArrowRight size={13} />
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedEvents.map((evt) => (
              <div
                key={evt.id}
                onClick={() => navigate(`/events/${evt.id}`)}
                className="p-4 rounded-[12px] bg-[#F8FAFC]/90 dark:bg-[#181A22]/90 backdrop-blur-xs border border-[#E2E4E9] dark:border-[#23262F] hover:border-[#F59E0B] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase font-bold text-[#F59E0B] block mb-1">
                    {evt.category}
                  </span>
                  <h4 className="font-display text-sm font-bold text-[#0F172A] dark:text-white line-clamp-1 mb-1.5">
                    {evt.title}
                  </h4>
                  <p className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1 mb-2">
                    <MapPin size={11} className="text-[#F59E0B]" />
                    <span className="truncate">{evt.location}</span>
                  </p>
                </div>
                <div className="pt-2 border-t border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
                  <span>{evt.date}</span>
                  <span className="text-[#F59E0B] font-bold">Enter Room →</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Person Profile Modal */}
      <PersonModal
        person={selectedPerson}
        isOpen={Boolean(selectedPerson)}
        onClose={() => setSelectedPerson(null)}
        onOpenChat={(id) => navigate(`/chat/${id}`)}
      />
    </div>
  );
};
export default SkillsDirectory;
