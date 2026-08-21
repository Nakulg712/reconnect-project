# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Tailwind CSS v4. Existing codebase.

## Users

Professionals attending IRL tech and design meetups in Indian cities (Delhi, Bengaluru, Hyderabad). They meet 20+ people in a day, exchange LinkedIn requests, and lose context overnight. The primary moment is: at the event, on their phone, wanting to know who's in the room and why.

## Product Purpose

Reconnect keeps the people, context, and conversations from in-person events alive after everyone leaves the room. Attendees scan a QR code to join an event room, see who else is there and what they work on, message them during or after, and maintain those threads with the shared context of how they met.

## Positioning

Three mechanisms act together as the moat — none is individually defensible, but no neighboring product (LinkedIn, Luma, WhatsApp group) combines all three:

1. **Event-scoped identity** — your profile and presence are tied to a specific room and moment, not a permanent public persona that accumulates noise.
2. **Context persistence** — the conversation thread remembers why you met (event, shared session, introduction). Context stays with the connection, permanently.
3. **QR-based friction-free entry** — scan once, you're in the room instantly; no account setup friction at the moment when energy is highest.

## Operating Context

IRL meetups and conferences in Indian tech and design communities. Attendees are mobile-first at the event, desktop-optional afterward. Events range from ~50-person community nights (React Community Night, AI Builders Meetup) to 100-150-person professional summits (Design Systems Summit). Events are a mix of live, upcoming, and past.

## Capabilities and Constraints

- **Confirmed flows:** QR join -> enter event room -> discover attendees -> message -> persist connections
- **Core screens:** Landing, Explore events, Event Space (live room), Discover people, Connections, Chat, Create Event, Profile, My Events
- **QR-join mechanism** is a core product constraint and must be preserved across design iterations
- **Event-scoped networking model** (identity + conversations tied to a specific event) is a core product constraint
- **Product name, branding, visual identity, UI/UX, and interaction patterns** are not locked and may evolve
- Stack: Vite 8, React 19, TypeScript 6, Tailwind CSS v4, Framer Motion, Radix UI, React Router v7, lucide-react, qrcode.react
- Incumbent palette: parchment (#F7F4EE), terracotta (#C86B4A), sage (#879B7A), amber (#D4A24C), charcoal (#242321)

## Brand Commitments

None locked. Product name "Reconnect" is in use but not confirmed as permanent. Visual direction is open.

## Evidence on Hand

- Full working codebase with 9 pages and component library (arena, common, connections, events, layout, navigation, people, ui)
- Mock data for events, people, connections, and messages — Indian city names (New Delhi, Gurugram, Noida), Indian names
- Incumbent design uses serif/sans type pairing, warm parchment tones, and Framer Motion page transitions

No real testimonials, press, or case studies exist. Future work must not fabricate them.

## Product Principles

1. **Context is the product.** A connection without context is just a name. Every surface must preserve why two people met.
2. **Lowest friction at peak energy.** The moment someone scans the QR is when motivation is highest. Never introduce setup barriers at that moment.
3. **Event-scoped, not ego-scoped.** People show up for the event and the room, not to broadcast a personal brand. Identity serves connection, not status.
4. **IRL first, async second.** The product earns trust in the room; it sustains relationships after. Design for the in-room moment as the primary context.
5. **Small cities, real communities.** The audience is Indian professional communities — not just Bengaluru or global tech crowds. Copy, naming, and social proof should feel native, not aspirational-Western.

## Accessibility & Inclusion

No product-specific requirement established. Mobile-first usage at events implies legibility in varied lighting; high-contrast text and touch-target size are implied constraints.
