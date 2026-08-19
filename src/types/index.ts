// Core domain types for Reconnect

export interface Person {
  id: string;
  name: string;
  role: string;
  company: string;
  bio: string;
  avatar: string; // initials fallback
  avatarColor: string; // background color for avatar
  skills: string[];
  linkedin?: string;
  github?: string;
  twitter?: string;
  eventIds: string[]; // events this person attended
  connectionStatus?: 'none' | 'pending' | 'connected';
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  status: EventStatus;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  city: string;
  attendeeCount: number;
  maxAttendees?: number;
  organizerId: string;
  organizerName: string;
  coverColor: string; // used as cover bg when no image
  coverPattern: string; // css class or identifier for pattern
  isPrivate: boolean;
  accessCode?: string;
  tags: string[];
}

export type EventCategory =
  | 'Tech'
  | 'Design'
  | 'Startup'
  | 'AI'
  | 'Open Source'
  | 'Cybersecurity'
  | 'Community'
  | 'Education';

export type EventStatus = 'live' | 'upcoming' | 'past';

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderAvatarColor: string;
  content: string;
  timestamp: string;
  eventId: string;
  type: 'message' | 'organizer-update';
}

export interface DirectMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  seen: boolean;
}

export interface Connection {
  id: string;
  personId: string;
  metAtEventId: string;
  metAtEventTitle: string;
  status: 'pending' | 'connected';
  connectedAt: string;
  lastMessageAt?: string;
  lastMessage?: string;
  thread: DirectMessage[];
}

export interface OrganizerUpdate {
  id: string;
  eventId: string;
  content: string;
  timestamp: string;
  type: 'announcement' | 'reminder' | 'info';
}

export interface User {
  id: string;
  name: string;
  role: string;
  company: string;
  bio: string;
  avatar: string;
  avatarColor: string;
  skills: string[];
  linkedin?: string;
  github?: string;
  joinedEventIds: string[];
  createdEventIds: string[];
}
