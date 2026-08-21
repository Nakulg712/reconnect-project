import type { Person } from '../types';

export const mockPeople: Person[] = [
  {
    id: 'user-aarav',
    name: 'Aarav Mehta',
    role: 'Full Stack Developer',
    company: 'Groww',
    bio: 'Building financial infrastructure for the next 500 million Indians. I care a lot about developer experience, system design, and making complex things simple. React nerd on weekends.',
    avatar: 'AM',
    avatarColor: '#C86B4A',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'System Design'],
    linkedin: 'linkedin.com/in/aarav-mehta',
    github: 'github.com/aaravmehta',
    eventIds: ['evt-001', 'evt-002', 'evt-005', 'evt-007'],
    connectionStatus: 'connected',
  },
  {
    id: 'user-ishita',
    name: 'Ishita Rao',
    role: 'Design Systems Lead',
    company: 'Razorpay',
    bio: 'I spend my days making sure 50 designers and 100 engineers are all building from the same language. Design tokens, component documentation, and the difficult conversations about naming things.',
    avatar: 'IR',
    avatarColor: '#879B7A',
    skills: ['Figma', 'Design Systems', 'UX', 'Design Tokens', 'Systems Thinking'],
    linkedin: 'linkedin.com/in/ishita-rao',
    eventIds: ['evt-001', 'evt-008'],
    connectionStatus: 'connected',
  },
  {
    id: 'user-rohan',
    name: 'Rohan Kapoor',
    role: 'AI Engineer',
    company: 'Sarvam AI',
    bio: 'Working on language models that actually understand Indian languages. Previously research at IISc. Interested in the intersection of NLP, cultural context, and what "understanding" even means.',
    avatar: 'RK',
    avatarColor: '#D4A24C',
    skills: ['Python', 'LLMs', 'RAG', 'Fine-tuning', 'NLP'],
    linkedin: 'linkedin.com/in/rohan-kapoor-ai',
    github: 'github.com/rohankapoor',
    eventIds: ['evt-003', 'evt-005', 'evt-007'],
    connectionStatus: 'pending',
  },
  {
    id: 'user-naina',
    name: 'Naina Shah',
    role: 'Founder & CEO',
    company: 'Karm Health',
    bio: 'Building a mental wellness platform for the Indian workforce. Ex-McKinsey, ex-Ola. Now doing the hardest and most rewarding thing I\'ve ever done — building something from nothing.',
    avatar: 'NS',
    avatarColor: '#A9A3B8',
    skills: ['Product Strategy', 'Fundraising', 'B2B', 'Mental Health', 'GTM'],
    linkedin: 'linkedin.com/in/naina-shah-founder',
    eventIds: ['evt-004', 'evt-007'],
    connectionStatus: 'none',
  },
  {
    id: 'user-kabir',
    name: 'Kabir Malhotra',
    role: 'Security Researcher',
    company: 'Independent',
    bio: 'Penetration tester and CTF player. I find holes so companies can fix them before the wrong people find them. Active in the Indian security community — running monthly meetups and mentoring newcomers.',
    avatar: 'KM',
    avatarColor: '#55514A',
    skills: ['Penetration Testing', 'CTF', 'Cybersecurity', 'Python', 'OSINT'],
    linkedin: 'linkedin.com/in/kabir-malhotra-sec',
    github: 'github.com/kabirm',
    eventIds: ['evt-006', 'evt-005'],
    connectionStatus: 'none',
  },
  {
    id: 'user-priya',
    name: 'Priya Shankar',
    role: 'Product Designer',
    company: 'Zepto',
    bio: 'Obsessed with the moments in a product that feel just right. I work across research, interaction design, and visual design — usually with too many tabs open and not enough coffee.',
    avatar: 'PS',
    avatarColor: '#E39A7C',
    skills: ['UX Research', 'Figma', 'Interaction Design', 'User Testing'],
    linkedin: 'linkedin.com/in/priya-shankar-design',
    eventIds: ['evt-001', 'evt-008', 'evt-007'],
    connectionStatus: 'connected',
  },
  {
    id: 'user-vikram',
    name: 'Vikram Bose',
    role: 'Indie Developer',
    company: 'Self-employed',
    bio: 'Building small, focused tools for developers and creators. Three products live, none of them VC-backed, all of them profitable. I write about what I\'m building every week.',
    avatar: 'VB',
    avatarColor: '#63735C',
    skills: ['React', 'Svelte', 'SaaS', 'Indie Hacking', 'Content'],
    linkedin: 'linkedin.com/in/vikram-bose',
    github: 'github.com/vikrambose',
    twitter: 'twitter.com/vikrambose',
    eventIds: ['evt-007', 'evt-002', 'evt-005'],
    connectionStatus: 'none',
  },
  {
    id: 'user-ananya',
    name: 'Ananya Krishnan',
    role: 'Engineering Manager',
    company: 'Flipkart',
    bio: 'Leading a platform team of 18 engineers. I spend most of my time on architecture decisions, hiring, and making sure my team can do their best work. Former backend engineer, still writes code on weekends.',
    avatar: 'AK',
    avatarColor: '#C86B4A',
    skills: ['Engineering Leadership', 'System Design', 'Java', 'Microservices', 'Hiring'],
    linkedin: 'linkedin.com/in/ananya-krishnan-em',
    eventIds: ['evt-001', 'evt-002', 'evt-003'],
    connectionStatus: 'none',
  },
  {
    id: 'user-dev',
    name: 'Dev Patel',
    role: 'Open Source Maintainer',
    company: 'Razorpay / Open Source',
    bio: 'Maintaining three open source libraries used by ~80k developers. I think good documentation is a form of respect for your users. Active contributor to the React ecosystem.',
    avatar: 'DP',
    avatarColor: '#879B7A',
    skills: ['React', 'Open Source', 'Documentation', 'TypeScript', 'Community'],
    linkedin: 'linkedin.com/in/dev-patel-oss',
    github: 'github.com/devpatel',
    eventIds: ['evt-002', 'evt-005', 'evt-007'],
    connectionStatus: 'none',
  },
  {
    id: 'user-meera',
    name: 'Meera Iyer',
    role: 'UX Researcher',
    company: 'CRED',
    bio: 'I talk to users for a living, which sounds soft until you realize most product decisions that fail didn\'t need more engineering — they needed more listening. Mixed methods researcher, primarily qualitative.',
    avatar: 'MI',
    avatarColor: '#D4A24C',
    skills: ['User Research', 'Qualitative Methods', 'Usability Testing', 'Product Strategy'],
    linkedin: 'linkedin.com/in/meera-iyer-ux',
    eventIds: ['evt-001', 'evt-008'],
    connectionStatus: 'none',
  },
  {
    id: 'user-arjun',
    name: 'Arjun Sethi',
    role: 'DevRel Engineer',
    company: 'Postman',
    bio: 'Building bridges between developers and products. I write, speak at conferences, run workshops, and occasionally ship code. India\'s developer community is one of the most energetic in the world right now.',
    avatar: 'AS',
    avatarColor: '#A9A3B8',
    skills: ['Developer Relations', 'APIs', 'Technical Writing', 'Community Building'],
    linkedin: 'linkedin.com/in/arjun-sethi-devrel',
    twitter: 'twitter.com/arjunsethi',
    eventIds: ['evt-002', 'evt-005', 'evt-003'],
    connectionStatus: 'none',
  },
  {
    id: 'user-current',
    name: 'You',
    role: 'Product Engineer',
    company: 'Independent',
    bio: 'Building Reconnect. Interested in developer tools, community platforms, and human-centered design.',
    avatar: 'YO',
    avatarColor: '#C86B4A',
    skills: ['React', 'TypeScript', 'Product Design'],
    eventIds: ['evt-001', 'evt-002', 'evt-005', 'evt-007'],
    connectionStatus: 'none',
  },
];

export const getPersonById = (id: string): Person | undefined =>
  mockPeople.find((p) => p.id === id);

export const getPeopleByEvent = (eventId: string): Person[] =>
  mockPeople.filter((p) => p.eventIds.includes(eventId));

export const getDiscoverPeople = (currentUserId: string, currentUserEventIds: string[]): Array<{
  person: Person;
  sharedEvents: string[];
  sharedEventCount: number;
}> => {
  return mockPeople
    .filter((p) => p.id !== currentUserId && p.connectionStatus !== 'connected')
    .map((person) => {
      const sharedEvents = person.eventIds.filter((id) => currentUserEventIds.includes(id));
      return { person, sharedEvents, sharedEventCount: sharedEvents.length };
    })
    .filter((item) => item.sharedEventCount > 0)
    .sort((a, b) => b.sharedEventCount - a.sharedEventCount);
};

export const currentUser: Person = mockPeople.find((p) => p.id === 'user-current')!;

