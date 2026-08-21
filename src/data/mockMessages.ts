import type { Message, OrganizerUpdate, DirectMessage } from '../types';

export const mockMessages: Message[] = [
  // Design Systems Summit (evt-001) — LIVE
  {
    id: 'msg-001',
    senderId: 'user-ishita',
    senderName: 'Ishita Rao',
    senderAvatar: 'IR',
    senderAvatarColor: '#879B7A',
    content: "Welcome everyone — so glad you're all here. We'll kick off in about 5 minutes, grab your coffee first.",
    timestamp: '10:02 AM',
    eventId: 'evt-001',
    type: 'message',
  },
  {
    id: 'msg-002',
    senderId: 'user-aarav',
    senderName: 'Aarav Mehta',
    senderAvatar: 'AM',
    senderAvatarColor: '#C85A32',
    content: 'Anyone working with Radix + custom design tokens? Would love to compare approaches during the break.',
    timestamp: '10:08 AM',
    eventId: 'evt-001',
    type: 'message',
  },
  {
    id: 'msg-003',
    senderId: 'user-priya',
    senderName: 'Priya Shankar',
    senderAvatar: 'PS',
    senderAvatarColor: '#E39A7C',
    content: "We're using Radix at Zepto — happy to share what worked and what didn't.",
    timestamp: '10:10 AM',
    eventId: 'evt-001',
    type: 'message',
  },
  {
    id: 'msg-004',
    senderId: 'user-meera',
    senderName: 'Meera Iyer',
    senderAvatar: 'MI',
    senderAvatarColor: '#D4A24C',
    content: 'Is there a shared Figma link for the slides? Would love to follow along.',
    timestamp: '10:15 AM',
    eventId: 'evt-001',
    type: 'message',
  },
  {
    id: 'msg-005',
    senderId: 'user-ishita',
    senderName: 'Ishita Rao',
    senderAvatar: 'IR',
    senderAvatarColor: '#879B7A',
    content: 'Slides will be posted in the event details after each session. Also recording all talks today.',
    timestamp: '10:17 AM',
    eventId: 'evt-001',
    type: 'message',
  },
  {
    id: 'msg-006',
    senderId: 'user-ananya',
    senderName: 'Ananya Krishnan',
    senderAvatar: 'AK',
    senderAvatarColor: '#C85A32',
    content: "The talk on semantic tokens was exactly what I needed. We've been struggling with the dark mode migration for 6 months.",
    timestamp: '11:34 AM',
    eventId: 'evt-001',
    type: 'message',
  },
  {
    id: 'msg-007',
    senderId: 'user-dev',
    senderName: 'Dev Patel',
    senderAvatar: 'DP',
    senderAvatarColor: '#879B7A',
    content: 'Anyone tried Style Dictionary v4? Curious if the transform pipeline is worth the migration.',
    timestamp: '11:42 AM',
    eventId: 'evt-001',
    type: 'message',
  },

  // React Community Night (evt-002) — upcoming
  {
    id: 'msg-010',
    senderId: 'user-aarav',
    senderName: 'Aarav Mehta',
    senderAvatar: 'AM',
    senderAvatarColor: '#C86B4A',
    content: 'Venue confirmed — WeWork Cyber City, 6th floor. Parking is available.',
    timestamp: '3:00 PM',
    eventId: 'evt-002',
    type: 'message',
  },
  {
    id: 'msg-011',
    senderId: 'user-vikram',
    senderName: 'Vikram Bose',
    senderAvatar: 'VB',
    senderAvatarColor: '#63735C',
    content: 'Planning to do a 7-minute talk on RSC misconceptions — the stuff that keeps coming up in every project.',
    timestamp: '4:15 PM',
    eventId: 'evt-002',
    type: 'message',
  },

  // AI Builders (evt-003)
  {
    id: 'msg-020',
    senderId: 'user-rohan',
    senderName: 'Rohan Kapoor',
    senderAvatar: 'RK',
    senderAvatarColor: '#D4A24C',
    content: 'Agenda is up. Four talks, one panel, open floor at the end. Come with your hard questions.',
    timestamp: '9:00 AM',
    eventId: 'evt-003',
    type: 'message',
  },
  {
    id: 'msg-021',
    senderId: 'user-arjun',
    senderName: 'Arjun Sethi',
    senderAvatar: 'AS',
    senderAvatarColor: '#A9A3B8',
    content: "Will someone be covering evaluation frameworks? That's the piece most teams I talk to are missing.",
    timestamp: '2:30 PM',
    eventId: 'evt-003',
    type: 'message',
  },
];

export const mockOrganizerUpdates: OrganizerUpdate[] = [
  {
    id: 'upd-001',
    eventId: 'evt-001',
    content: 'Workshop starts in 10 minutes — head to Room 2 on the second floor.',
    timestamp: '1:50 PM',
    type: 'reminder',
    authorName: 'Ishita Rao',
  },
  {
    id: 'upd-002',
    eventId: 'evt-001',
    content: 'Slides from the morning sessions are now available in the Details tab.',
    timestamp: '12:30 PM',
    type: 'info',
    authorName: 'Ishita Rao',
  },
  {
    id: 'upd-003',
    eventId: 'evt-001',
    content: 'Coffee and snacks are set up outside Room 1. Lunch break until 1:45 PM.',
    timestamp: '12:00 PM',
    type: 'announcement',
    authorName: 'Ishita Rao',
  },
];

export const mockDirectMessages: DirectMessage[] = [
  {
    id: 'dm-1',
    senderId: 'user-aarav',
    content: 'Hey! Great connecting at the summit.',
    timestamp: '11:30 AM',
    seen: true,
  },
  {
    id: 'dm-2',
    senderId: 'user-current',
    content: 'Same here! Loved your take on tokens.',
    timestamp: '11:35 AM',
    seen: true,
  },
];

export const getMessagesByEvent = (eventId: string): Message[] =>
  mockMessages.filter((m) => m.eventId === eventId && m.type === 'message');

export const getUpdatesByEvent = (eventId: string): OrganizerUpdate[] =>
  mockOrganizerUpdates.filter((u) => u.eventId === eventId);
