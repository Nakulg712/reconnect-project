import { Connection } from '../types';

export const mockConnections: Connection[] = [
  {
    id: 'c1',
    personId: 'p6',
    metAtEventId: 'e2',
    connectedAt: '2026-08-18T16:00:00Z',
    lastMessageAt: '2026-08-18T15:47:00Z',
    lastMessage: "Let's find 20 minutes at the coffee break.",
    status: 'connected',
  },
  {
    id: 'c2',
    personId: 'p1',
    metAtEventId: 'e1',
    connectedAt: '2026-08-18T21:30:00Z',
    lastMessageAt: '2026-08-18T21:26:00Z',
    lastMessage: "100%. Let's set that up.",
    status: 'connected',
  },
  {
    id: 'c3',
    personId: 'p7',
    metAtEventId: 'e2',
    connectedAt: '2026-08-18T20:05:00Z',
    lastMessageAt: '2026-08-18T20:15:00Z',
    lastMessage: "Same! I'll share the repo.",
    status: 'connected',
  },
  {
    id: 'c4',
    personId: 'p3',
    metAtEventId: 'e1',
    connectedAt: '2026-08-18T14:00:00Z',
    status: 'pending',
  },
  {
    id: 'c5',
    personId: 'p10',
    metAtEventId: 'e7',
    connectedAt: '2026-08-05T21:00:00Z',
    status: 'pending',
  },
];
