# Reconnect Design System — The Spatial Atelier

## Typographic Architecture
The typography carries hierarchy, scanability, and architectural authority across all surfaces.

### 1. Font Family Roles
- **Display Headlines (`font-display`):** `Syne`, `-apple-system`, `sans-serif` (weights: 700 bold, 800 extrabold; tracking: `-0.025em`; `text-wrap: balance`). Used for page titles, modal heroes, and event mastheads.
- **Precision UI & Reading (`font-sans`):** `Plus Jakarta Sans`, `-apple-system`, `sans-serif` (weights: 400 regular, 500 medium, 600 semibold, 700 bold). Used for body copy, buttons, labels, and attendee dossiers.
- **Technical Stamps & Coordinates (`font-mono`):** `JetBrains Mono`, `monospace` (features: `font-feature-settings: "tnum" 1, "zero" 1`; tracking: `tracking-wider` / `tracking-widest`). Used for dates, timestamps, 6-digit room PINs, event IDs, and category indicators.

### 2. Typographic Scale & Leading
| Role | Size Class | Weight | Leading | Tracking | Measure / Target |
|---|---|---|---|---|---|
| **Hero Display XXL** | `text-4xl sm:text-5xl lg:text-6xl` | 800 Extrabold | `leading-[1.06]` | `-0.025em` | Landing Hero Headline |
| **Page Title XL** | `text-3xl sm:text-4xl lg:text-5xl` | 800 Extrabold | `leading-tight` | `-0.02em` | Explore, Discover, Connections |
| **Modal / Card H2** | `text-2xl` | 700 Bold | `leading-tight` | `-0.015em` | QR Pass Modal, Dossier Header |
| **Section Title H3** | `text-lg` to `text-xl` | 700 Bold | `leading-snug` | `-0.01em` | Event Cards, Stage Broadcast |
| **Primary Body** | `text-sm` to `text-base` | 400 / 500 | `leading-relaxed` | `normal` | `max-w-xl` (45–65ch measure) |
| **Dense UI Text** | `text-xs` (`12px`) | 500 / 600 | `leading-normal` | `normal` | Attendee roles, input fields |
| **Data Stamp** | `text-[10px]` to `text-[11px]` | 600 / 700 | `leading-none` | `0.05em` | Room PINs, timestamps, tags |

### 3. Color & Contrast Rules
- Primary ink: High-contrast Carbon Ink (`#0F172A`). Contrast vs `#FFFFFF` is `16.2:1` (WCAG AAA).
- Secondary ink: Deep Slate (`#475569`). Contrast vs `#FFFFFF` is `7.4:1` (WCAG AAA).
- Muted metadata ink: `#64748B` / `#94A3B8`. Contrast vs `#FFFFFF` is `4.6:1` (WCAG AA).
- Dark room ink compensation: Primary `#FFFFFF`, secondary `#CBD5E1`, accents `#F59E0B`.

### 4. Special Typographic Behaviors
- `font-mono` enables tabular numbers (`tnum`) and slashed zeros (`zero`) for coordinate alignment.
- `text-wrap: balance` prevents single trailing words on multi-line headlines.
