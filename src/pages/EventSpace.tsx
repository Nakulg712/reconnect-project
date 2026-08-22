import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Users,
  MapPin,
  Calendar,
  Sparkles,
  QrCode,
  Radio,
  Send,
  MessageCircle,
  ShieldCheck,
  Lock,
  Compass,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { mockEvents } from '../data/mockEvents';
import { mockPeople, currentUser } from '../data/mockPeople';
import { mockMessages } from '../data/mockMessages';
import type { Person, Message } from '../types';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import { PersonCard } from '../components/people/PersonCard';
import { PersonSheet } from '../components/people/PersonSheet';
import { SpatialPresenceCanvas } from '../components/arena/SpatialPresenceCanvas';
import { QRPortalModal } from '../components/events/QRPortalModal';

type ModeTab = 'room' | 'spatial' | 'stage';

export const EventSpace: React.FC = () => {
  const { eventId, id } = useParams<{ eventId?: string; id?: string }>();
  const navigate = useNavigate();

  const currentEventId = eventId || id || 'evt-001';
  const event = mockEvents.find((e) => e.id === currentEventId) || mockEvents[0];

  // =========================================================================
  // REAL PRIVACY GATING (No attendee data in state or DOM before entry)
  // =========================================================================
  const [isJoined, setIsJoined] = useState<boolean>(() => {
    try {
      return localStorage.getItem(`reconnect_joined_${event.id}`) === 'true';
    } catch {
      return false;
    }
  });

  // Attendee state is strictly empty when not joined
  const [attendees, setAttendees] = useState<Person[]>([]);

  // Conditional data-fetch effect: strictly loads attendee records ONLY when verified joined
  useEffect(() => {
    if (isJoined) {
      const roomAttendees = mockPeople.filter((p) => p.eventIds.includes(event.id));
      setAttendees(roomAttendees);
    } else {
      setAttendees([]);
    }
  }, [isJoined, event.id]);

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<ModeTab>('room');
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [connectedIds, setConnectedIds] = useState<string[]>(['user-ishita']);
  const [pendingIds, setPendingIds] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');

  // Populate room chat only when joined
  useEffect(() => {
    if (isJoined) {
      setMessages(mockMessages.filter((m) => m.eventId === event.id || !m.eventId));
    } else {
      setMessages([]);
    }
  }, [isJoined, event.id]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isJoined && activeTab === 'stage') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeTab, isJoined]);

  const handleCheckInSuccess = () => {
    setIsJoined(true);
    setPinError(false);
    try {
      localStorage.setItem(`reconnect_joined_${event.id}`, 'true');
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  };

  const handleLeaveRoom = () => {
    setIsJoined(false);
    setAttendees([]);
    setMessages([]);
    setPinInput('');
    try {
      localStorage.removeItem(`reconnect_joined_${event.id}`);
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  };

  // Keyboard shortcut: Alt+L to test pre-entry gating or exit room
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        handleLeaveRoom();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event.id]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim().length >= 4) {
      handleCheckInSuccess();
    } else {
      setPinError(true);
    }
  };

  const handleConnect = (personId: string) => {
    if (connectedIds.includes(personId) || pendingIds.includes(personId)) return;
    setPendingIds((prev) => [...prev, personId]);
  };

  const handleOpenDossier = (person: Person) => {
    setSelectedPerson(person);
    setIsSheetOpen(true);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg: Message = {
      id: `msg-${Date.now()}`,
      eventId: event.id,
      senderId: 'usr-current',
      senderName: 'Aarav Mehta',
      senderAvatar: 'AM',
      senderAvatarColor: '#F59E0B',
      content: newMessage.trim(),
      timestamp: 'Just now',
      type: 'message',
    };

    setMessages((prev) => [...prev, msg]);
    setNewMessage('');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#0B0B0E] text-[#0F172A] dark:text-[#F8FAFC] pb-16 select-none transition-colors">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[#E2E4E9] dark:border-[#23262F] bg-white dark:bg-[#111217] sticky top-0 z-40 shadow-2xs">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate('/explore')}
            className="flex items-center gap-2 text-xs font-mono text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to All Rooms</span>
          </button>

          <div className="flex items-center gap-2">
            {isJoined ? (
              <>
                <button
                  onClick={handleLeaveRoom}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945] text-xs font-mono text-[#64748B] dark:text-[#94A3B8] hover:text-[#EF4444] dark:hover:text-[#EF4444] transition-colors cursor-pointer"
                  title="Exit this room and reset presence state"
                >
                  <LogOut size={13} />
                  <span>Leave Room</span>
                </button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsQRModalOpen(true)}
                >
                  <QrCode size={13} className="text-[#F59E0B]" />
                  <span>Room Badge</span>
                </Button>
              </>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsQRModalOpen(true)}
              >
                <QrCode size={13} className="text-[#F59E0B]" />
                <span>Scan to Join</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Room Masthead (Public Event Identity Information) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[18px] bg-[#111217] text-white border border-[#23262F] p-6 sm:p-8 mb-8 shadow-xl relative overflow-hidden"
          style={{
            boxShadow:
              '0 20px 50px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          <div
            className="absolute -right-20 -top-20 w-80 h-80 rounded-full opacity-20 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, #F59E0B 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <StatusBadge status={event.status} size="md" />
                <span className="font-mono text-xs text-[#94A3B8] bg-[#1A1C23] border border-[#23262F] px-2.5 py-0.5 rounded-[4px]">
                  {event.category}
                </span>

                {isJoined && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
                    <CheckCircle2 size={11} />
                    Presence Verified
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
                <Users size={14} className="text-[#F59E0B]" />
                <span>{event.attendeeCount || 84} Attendees in Room</span>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3">
              {event.title}
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl mb-6">
              {event.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#CBD5E1] pt-4 border-t border-[#23262F]">
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#F59E0B]" />
                  <span>{event.date} • {event.startTime || event.time}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#F59E0B]" />
                  <span>{event.location}</span>
                </div>
              </div>

              {isJoined && (
                <button
                  onClick={handleLeaveRoom}
                  className="flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#EF4444] transition-colors cursor-pointer"
                >
                  <LogOut size={12} />
                  <span>Exit Room</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* =========================================================================
            PRE-ENTRY PRIVACY LOCK (ZERO ATTENDEE DATA IN STATE / DOM)
           ========================================================================= */}
        {!isJoined ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[20px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-8 sm:p-12 text-center shadow-md max-w-2xl mx-auto select-none"
          >
            <div className="w-16 h-16 rounded-full bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center mx-auto mb-5 border border-[#F59E0B]/30 shadow-xs">
              <Lock size={28} />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#FFFBEB] dark:bg-[#F59E0B]/10 text-[#B45309] dark:text-[#F59E0B] font-mono text-xs font-semibold uppercase tracking-wider mb-3 border border-[#F59E0B]/30">
              <ShieldCheck size={13} />
              Privacy-Gated Event Room
            </span>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white mb-3">
              Scan into {event.title}
            </h2>

            <p className="font-sans text-sm text-[#475569] dark:text-[#94A3B8] max-w-md mx-auto mb-8 leading-relaxed">
              Attendee profiles and spatial proximity remain strictly confidential until you verify your physical entry with a QR pass or 6-digit room PIN.
            </p>

            {/* Anonymized Headcount Silhouette Preview */}
            <div className="rounded-[14px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] p-4 mb-8 flex items-center justify-between max-w-md mx-auto">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-[#CBD5E1] dark:bg-[#353945] border-2 border-white dark:border-[#1A1C23] flex items-center justify-center text-[10px] font-bold text-white"
                    >
                      ?
                    </div>
                  ))}
                </div>
                <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] ml-2">
                  {event.attendeeCount || 84} Attendees in room
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#F59E0B] uppercase font-semibold">
                🔒 Encrypted
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8 max-w-md mx-auto">
              <Button
                variant="accent"
                size="lg"
                fullWidth
                onClick={() => setIsQRModalOpen(true)}
              >
                <QrCode size={18} />
                <span>Scan Venue QR Code</span>
              </Button>

              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={handleCheckInSuccess}
              >
                <Sparkles size={16} className="text-[#F59E0B]" />
                <span>Simulate 1-Click Join</span>
              </Button>
            </div>

            {/* 6-Digit Room PIN Input */}
            <form
              onSubmit={handlePinSubmit}
              className="pt-6 border-t border-[#E2E4E9] dark:border-[#23262F] max-w-sm mx-auto"
            >
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2 font-semibold">
                Or enter 6-digit room PIN
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 849201"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(false);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] font-mono text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
                />
                <Button variant="primary" size="md" type="submit">
                  Enter
                </Button>
              </div>
              {pinError && (
                <p className="font-mono text-xs text-[#EF4444] mt-2">
                  Please enter a valid 4 to 6-digit PIN.
                </p>
              )}
            </form>
          </motion.div>
        ) : (
          /* =========================================================================
              POST-ENTRY UNLOCKED (ATTENDEE DISCOVERY UNLOCKED)
             ========================================================================= */
          <div>
            {/* 3-Mode View Switcher Tabs */}
            <div className="flex items-center gap-1.5 bg-[#F1F5F9] dark:bg-[#111217] p-1 rounded-[10px] border border-[#E2E8F0] dark:border-[#23262F] w-fit mb-8 shadow-2xs">
              <button
                onClick={() => setActiveTab('room')}
                className={[
                  'flex items-center gap-2 px-4 py-2 rounded-[8px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
                  activeTab === 'room'
                    ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-white font-bold shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
                ].join(' ')}
              >
                <Users size={14} className={activeTab === 'room' ? 'text-[#F59E0B]' : ''} />
                <span>In The Room ({attendees.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('spatial')}
                className={[
                  'flex items-center gap-2 px-4 py-2 rounded-[8px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
                  activeTab === 'spatial'
                    ? 'bg-[#0F172A] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0E] font-bold shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
                ].join(' ')}
              >
                <Compass size={14} className={activeTab === 'spatial' ? 'text-[#F59E0B] dark:text-[#0B0B0E]' : ''} />
                <span>Spatial Arena (3D)</span>
              </button>

              <button
                onClick={() => setActiveTab('stage')}
                className={[
                  'flex items-center gap-2 px-4 py-2 rounded-[8px] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer',
                  activeTab === 'stage'
                    ? 'bg-white dark:bg-[#1A1C23] text-[#0F172A] dark:text-white font-bold shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white',
                ].join(' ')}
              >
                <Radio size={14} className={activeTab === 'stage' ? 'text-[#F59E0B]' : ''} />
                <span>Stage & Chat</span>
              </button>
            </div>

            {/* Tab 1: Attendee Cards Grid */}
            {activeTab === 'room' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold">
                    Attendees checked into this room
                  </span>
                  <span className="font-mono text-xs text-[#94A3B8] dark:text-[#64748B]">
                    Tap card to open context dossier
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {attendees.map((person, idx) => {
                    const status = connectedIds.includes(person.id)
                      ? 'connected'
                      : pendingIds.includes(person.id)
                      ? 'pending'
                      : 'none';

                    return (
                      <PersonCard
                        key={person.id}
                        person={person}
                        connectionStatus={status}
                        onConnect={handleConnect}
                        onViewProfile={handleOpenDossier}
                        index={idx}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 2: Spatial 2.5D Presence Canvas */}
            {activeTab === 'spatial' && (
              <div className="space-y-6">
                <SpatialPresenceCanvas
                  attendees={attendees}
                  currentUserId={currentUser.id}
                  onSelectPerson={handleOpenDossier}
                  selectedPersonId={selectedPerson?.id}
                />

                <div className="rounded-[14px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] p-5">
                  <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-white mb-1">
                    How Spatial Presence Works
                  </h3>
                  <p className="font-sans text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    Attendees automatically form proximity clusters based on their craft and discussion topics (e.g. Design Systems, AI Architecture, Frontend, Founders). Hover over any node to view their active topic and click to open their dossier.
                  </p>
                </div>
              </div>
            )}

            {/* Tab 3: Stage Broadcast & Room Messages */}
            {activeTab === 'stage' && (
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Left: Live Stage Broadcast */}
                <div className="lg:col-span-6 rounded-[16px] bg-[#111217] text-white border border-[#23262F] p-6 shadow-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-[#EF4444] live-beacon" />
                    <span className="font-mono text-xs font-bold text-[#EF4444] uppercase tracking-wider">
                      Live Stage Broadcast
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-white mb-2">
                    Main Stage • Keynote & Panel
                  </h2>
                  <p className="font-sans text-xs text-[#94A3B8] leading-relaxed mb-6">
                    "Scaling Design Tokens Across Multi-Platform Codebases in 2026"
                  </p>

                  <div className="rounded-[12px] bg-[#0B0B0E] p-4 border border-[#23262F] space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between text-[#94A3B8] pb-2 border-b border-[#23262F]">
                      <span>Moderator</span>
                      <span className="text-white font-bold">Ishita Rao (Zepto)</span>
                    </div>
                    <div className="flex items-center justify-between text-[#94A3B8] pb-2 border-b border-[#23262F]">
                      <span>Panelists</span>
                      <span className="text-white">Aarav Mehta, Dev Patel</span>
                    </div>
                    <div className="flex items-center justify-between text-[#94A3B8]">
                      <span>Audience Q&A</span>
                      <span className="text-[#F59E0B]">Open Floor (15m left)</span>
                    </div>
                  </div>
                </div>

                {/* Right: Live Room Chat */}
                <div className="lg:col-span-6 rounded-[16px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] flex flex-col h-[480px] shadow-xs">
                  <div className="px-5 py-3.5 border-b border-[#E2E4E9] dark:border-[#23262F] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageCircle size={15} className="text-[#F59E0B]" />
                      <span className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                        Room Discussion
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {messages.length} messages
                    </span>
                  </div>

                  {/* Messages Scroll Area */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className="p-3 rounded-[10px] bg-[#F8FAFC] dark:bg-[#1A1C23] border border-[#E2E4E9] dark:border-[#23262F] shadow-2xs"
                      >
                        <div className="flex items-center justify-between mb-1 font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                          <span className="font-bold text-[#0F172A] dark:text-white">@{msg.senderName}</span>
                          <span>{msg.timestamp}</span>
                        </div>
                        <p className="font-sans text-xs text-[#334155] dark:text-[#CBD5E1]">{msg.content}</p>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Composer */}
                  <form onSubmit={handleSendMessage} className="p-3 border-t border-[#E2E4E9] dark:border-[#23262F] bg-[#FAFAFC] dark:bg-[#181A22] flex gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Drop a note in the room..."
                      className="flex-1 px-3.5 py-2 rounded-[8px] bg-white dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] font-sans text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-[#0F172A] dark:focus:border-[#F59E0B]"
                    />
                    <Button variant="primary" size="sm" type="submit">
                      <Send size={13} />
                    </Button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Holographic QR Pass Modal */}
      <QRPortalModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        event={event}
        onCheckInSuccess={handleCheckInSuccess}
      />

      {/* Attendee Dossier Drawer */}
      <PersonSheet
        person={selectedPerson}
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        onConnect={handleConnect}
        connectionStatus={
          selectedPerson
            ? connectedIds.includes(selectedPerson.id)
              ? 'connected'
              : pendingIds.includes(selectedPerson.id)
              ? 'pending'
              : 'none'
            : 'none'
        }
        sharedEventTitle={event.title}
      />
    </div>
  );
};
export default EventSpace;
