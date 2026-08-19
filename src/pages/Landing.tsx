import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, Users, MessageCircle, Zap } from 'lucide-react';
import { Avatar } from '../components/common/Avatar';
import { SkillTag } from '../components/common/SkillTag';
import { Button } from '../components/common/Button';

const HeroComposition: React.FC = () => (
  <div className="relative w-full h-[380px] md:h-[440px] select-none pointer-events-none">
    {/* Background subtle grid */}
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage: `radial-gradient(circle, #242321 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
      }}
    />

    {/* Main event card */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl overflow-hidden shadow-[0_12px_40px_-8px_rgba(36,35,33,0.14)]"
    >
      <div className="h-24 bg-[#C86B4A] relative">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(247,244,238,0.5) 0%, transparent 60%)' }} />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-sans font-semibold bg-[#C86B4A] text-[#F7F4EE] border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F7F4EE] live-dot" />
            LIVE
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="font-sans text-xs text-white/70 bg-black/20 px-2 py-0.5 rounded">Design</span>
        </div>
      </div>
      <div className="p-3">
        <h4 className="font-serif text-sm text-[#242321] mb-2">Design Systems Summit</h4>
        <div className="flex items-center gap-1.5 mb-2">
          <Calendar size={11} className="text-[#A09890]" />
          <span className="font-sans text-xs text-[#7A756D]">Aug 18, 2026 · 10:00 AM</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {[
              { i: 'IR', c: '#879B7A' },
              { i: 'AM', c: '#C86B4A' },
              { i: 'PS', c: '#E39A7C' },
              { i: 'RK', c: '#D4A24C' },
            ].map(({ i, c }) => (
              <Avatar key={i} initials={i} color={c} size="xs" className="ring-2 ring-[#F7F4EE]" />
            ))}
          </div>
          <span className="font-sans text-xs text-[#7A756D]">84 attending</span>
        </div>
      </div>
    </motion.div>

    {/* Person chip — top left */}
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="absolute top-8 left-4 md:left-12 flex items-center gap-2.5 bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl px-3 py-2 shadow-sm"
    >
      <Avatar initials="IR" color="#879B7A" size="sm" />
      <div>
        <p className="font-sans text-xs font-semibold text-[#242321]">Ishita Rao</p>
        <p className="font-sans text-[10px] text-[#7A756D]">Design Systems Lead</p>
      </div>
    </motion.div>

    {/* Skill tags — top right */}
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="absolute top-10 right-4 md:right-12 flex flex-col gap-1.5"
    >
      <SkillTag skill="Figma" variant="sage" />
      <SkillTag skill="Design Tokens" variant="default" />
      <SkillTag skill="TypeScript" variant="default" />
    </motion.div>

    {/* Connection indicator — bottom left */}
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="absolute bottom-8 left-4 md:left-12 bg-[#EBF0E8] border border-[#879B7A]/30 rounded-xl px-3 py-2"
    >
      <div className="flex items-center gap-1.5 mb-1">
        <Users size={11} className="text-[#63735C]" />
        <span className="font-sans text-[10px] font-semibold text-[#63735C] uppercase tracking-wide">New connection</span>
      </div>
      <div className="flex items-center gap-2">
        <Avatar initials="AM" color="#C86B4A" size="xs" />
        <span className="font-sans text-xs text-[#242321] font-medium">Aarav Mehta</span>
      </div>
    </motion.div>

    {/* Message snippet — bottom right */}
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="absolute bottom-10 right-4 md:right-12 max-w-[160px] bg-[#F7F4EE] border border-[#DDD8CF] rounded-xl px-3 py-2 shadow-sm"
    >
      <div className="flex items-start gap-1.5">
        <MessageCircle size={11} className="text-[#C86B4A] mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-sans text-[10px] font-semibold text-[#C86B4A] mb-0.5">Aarav</p>
          <p className="font-sans text-[10px] text-[#55514A] leading-snug">
            "Anyone working with design tokens in production?"
          </p>
        </div>
      </div>
    </motion.div>
  </div>
);

const ProblemSection: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const moments = [
    {
      time: 'During the event',
      headline: 'You meet someone interesting.',
      detail: 'Quick conversation, exchanged LinkedIn requests, moved on to the next talk.',
      accent: '#879B7A',
    },
    {
      time: 'The next day',
      headline: 'You remember their face. Not their name.',
      detail: 'You scroll through 40 LinkedIn notifications. None of them feel meaningful.',
      accent: '#D4A24C',
    },
    {
      time: 'A week later',
      headline: 'The WhatsApp group is silent.',
      detail: 'The conversation never started. The connection is just another contact in a list.',
      accent: '#C86B4A',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 border-t border-[#EFE9DE]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="font-sans text-sm font-medium text-[#C86B4A] mb-3 tracking-wide uppercase">The problem</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#242321] leading-tight max-w-lg">
            An event ends.<br />The connections shouldn't.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-0 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#EFE9DE]">
          {moments.map(({ time, headline, detail, accent }, i) => (
            <motion.div
              key={time}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
              className="py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div
                className="w-8 h-0.5 mb-4 rounded-full"
                style={{ backgroundColor: accent }}
              />
              <p className="font-sans text-xs font-semibold text-[#A09890] uppercase tracking-wider mb-2">{time}</p>
              <p className="font-serif text-lg text-[#242321] mb-2 leading-snug">{headline}</p>
              <p className="font-sans text-sm text-[#7A756D] leading-relaxed">{detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      number: '01',
      action: 'Join',
      description: 'Scan the event QR code. You\'re in the room. No account setup friction.',
      accent: '#879B7A',
    },
    {
      number: '02',
      action: 'Discover',
      description: 'See who\'s in the room, what they build, and what they care about.',
      accent: '#D4A24C',
    },
    {
      number: '03',
      action: 'Reconnect',
      description: 'Keep conversations alive after the event ends. The context stays with the connection.',
      accent: '#C86B4A',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#EFE9DE]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="font-sans text-sm font-medium text-[#55514A] mb-3 tracking-wide uppercase">How it works</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#242321] leading-tight">
            Three steps.<br />One room.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map(({ number, action, description, accent }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.12 }}
              className="relative"
            >
              <div className="flex items-start gap-4">
                <span
                  className="font-serif text-5xl leading-none font-normal opacity-20"
                  style={{ color: accent }}
                >
                  {number}
                </span>
                <div className="pt-2">
                  <h3 className="font-serif text-xl text-[#242321] mb-2">{action}</h3>
                  <p className="font-sans text-sm text-[#7A756D] leading-relaxed">{description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      {/* Minimal header */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-[#EFE9DE] max-w-6xl mx-auto">
        <span className="font-serif text-xl text-[#242321] tracking-tight">reconnect</span>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/explore')}>
            Explore events
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate('/create-event')}>
            Create event
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-0">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-[#EFE9DE] border border-[#DDD8CF] rounded-full px-3 py-1 mb-6"
            >
              <Zap size={12} className="text-[#C86B4A]" />
              <span className="font-sans text-xs text-[#55514A] font-medium">Event-based networking, redesigned</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#242321] leading-[1.1] mb-6"
            >
              Good conversations
              <br />
              <em className="not-italic text-[#C86B4A]">shouldn't</em> disappear.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-sans text-base md:text-lg text-[#7A756D] leading-relaxed mb-8 max-w-md"
            >
              Reconnect keeps the people, context, and conversations from your events alive — long after everyone leaves the room.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Button
                variant="terracotta"
                size="lg"
                onClick={() => navigate('/explore')}
                aria-label="Explore events"
              >
                Explore events
                <ArrowRight size={16} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/create-event')}
                aria-label="Create an event"
              >
                Create an event
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {[
                  { i: 'AM', c: '#C86B4A' },
                  { i: 'IR', c: '#879B7A' },
                  { i: 'RK', c: '#D4A24C' },
                  { i: 'NS', c: '#A9A3B8' },
                ].map(({ i, c }) => (
                  <Avatar key={i} initials={i} color={c} size="xs" className="ring-2 ring-[#F7F4EE]" />
                ))}
              </div>
              <p className="font-sans text-xs text-[#7A756D]">
                <span className="font-semibold text-[#242321]">380+</span> connections made across 24 events
              </p>
            </motion.div>
          </div>

          {/* Hero visual */}
          <div>
            <HeroComposition />
          </div>
        </div>
      </section>

      {/* Problem section */}
      <ProblemSection />

      {/* How it works */}
      <HowItWorks />

      {/* CTA section */}
      <section className="py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl text-[#242321] mb-4 leading-tight">
              Ready to remember<br />who you met?
            </h2>
            <p className="font-sans text-sm text-[#7A756D] mb-8">
              Find an event near you, or create one for your community.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="terracotta" size="lg" onClick={() => navigate('/explore')}>
                Explore events
                <ArrowRight size={16} />
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/create-event')}>
                Organise an event
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EFE9DE] px-6 py-8 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-serif text-lg text-[#242321]">reconnect</span>
        <p className="font-sans text-xs text-[#A09890]">
          The digital layer that keeps an event's human connections alive.
        </p>
      </footer>
    </div>
  );
};
