# Design Brief — Zavasi Technologies

## Purpose & Context
Enterprise-grade IT Infrastructure and Cybersecurity service provider website. Target: C-level decision makers and IT managers. Establishes credibility, showcases leadership team (Directors: Nithin KV and Dilip Kumar), and communicates technical excellence. Emotional state: seeking authority, transparency, and security guarantees. Design reflects precision, innovation, and institutional confidence.

## Tone
Premium enterprise futuristic. Professional authority with cutting-edge innovation. Technical sophistication with human accessibility. Bold cybersecurity identity via neon cyan glow effects, tempered with deep navy/black restraint and glassmorphism.

## Differentiation
Glassmorphic card system + animated neon cyan accents + leadership director showcase = distinctive cybersecurity brand. Animated data-flow grid backgrounds and shimmer button effects convey technological sophistication. Glow effects and particle accents without kitsch. Cool-toned futuristic minimalism. Enterprise visual language (not startup).

## Color Palette (Dark Mode Primary)

| Token           | OKLCH Value          | Usage                                      |
|:----------------|:---------------------|:-------------------------------------------|
| Background      | 0.08 0 0             | Page background, ultra-dark neutral        |
| Card            | 0.12 0.02 270        | Content containers with cyan tint          |
| Foreground      | 0.95 0 0             | Body text, maximum contrast                |
| Primary Accent  | 0.65 0.22 270        | Neon cyan CTA buttons, leadership highlights|
| Shimmer Gradient| 0.65→0.75→0.55 270   | Animated button shimmer effect              |
| Border          | 0.22 0.02 270        | Card/input borders, glassmorphism           |
| Muted           | 0.20 0.02 270        | Secondary UI, inactive states               |
| Destructive     | 0.65 0.19 22         | Error states, alerts                       |

## Typography
Display: **General Sans** (700 weight) — geometric, modern, trustworthy, executive presence.
Body: **DM Sans** (400/500/700) — clean, highly readable, neutral, accessible.
Mono: **JetBrains Mono** (400/700) — technical credibility for code/specs.

### Type Scale
H1: 3.5rem (56px) | H2: 2.25rem (36px) | H3: 1.875rem (30px) | Body: 1rem (16px) | Caption: 0.875rem (14px)

## Elevation & Depth
Cards: `.glass-dark` + `backdrop-blur-12px`. Leadership cards: `.card-leader` with professional headshot borders (cyan 0.4 opacity). Shadows: `subtle` (4px), `elevated` (20px). Depth via transparency + blur, not chiaroscuro. Glow effects on CTAs (0.3–0.8 opacity cyan).

## Structural Zones

| Zone              | Treatment                                              |
|:------------------|:-------------------------------------------------------|
| Header/Nav        | Sticky, semi-transparent, cyan accent bottom-border    |
| Hero Section      | `.data-flow-bg` gradient grid, animated particle dots  |
| Leadership Cards  | `.card-leader` glassmorphism, headshot + title + bio   |
| Content Sections  | Card grid `.glass-dark`, hover glow scale effects      |
| CTAs              | `.btn-primary` / `.btn-shimmer` / `.btn-glow-pulse`    |
| Footer            | Darker card treatment, cyan accent top-border          |

## Spacing & Rhythm
Padding: 6px / 12px / 24px / 48px (6px baseline). Gap: 24px default, 32px for major sections. Vertical rhythm via stacked sections with generous breathing room. Leadership cards: equal grid spacing (3-column on desktop, responsive to 2/1 on tablet/mobile).

## Component Patterns
**Buttons:** `.btn-primary` (cyan glow), `.btn-shimmer` (animated gradient), `.btn-glow-pulse` (continuous glow animation). **Cards:** `.card-glass` (rounded-xl, cyan border-accent). **Leadership:** `.card-leader` (flex column, centered, headshot + title). **Inputs:** border-slate-700/40, focus ring in cyan. **Transitions:** smooth 0.3s cubic-bezier. **Hover:** glow + border brightening.

## Motion & Animations
Entrance: `fade-in-up` (0.6s) for sections. Buttons: `shimmer` (3s infinite background slide), `glow-pulse` (3s infinite box-shadow pulse). Hero: `data-flow` subtle animation on grid background. Cards: hover scale (1.02) + border glow. Particles: `pulse-glow` (2s infinite). No bounce/elastic. Smooth easing throughout.

## Responsive Design
Mobile (sm): Single-column leadership cards, stacked buttons, increased padding. Tablet (md): Two-column leadership grid. Desktop (lg): Three-column leadership grid, side-by-side CTAs, full-width hero. All animations performance-aware; reduce on `prefers-reduced-motion`.

## Constraints
No rainbow gradients. No warm tones (amber, orange). Cyan accents: max 3 per page. No animations faster than 0.3s. Borders use semantic tokens. Opacity for depth. Rounded radius: 12px cards (md), 8px buttons (sm), 24px hero (lg), 16px leadership headshots. Leadership headshots: consistent professional photography style.

## Signature Detail
Neon cyan glow shimmer buttons + glassmorphic leadership director cards + animated data-flow grid hero = instant premium cybersecurity tech authority. Glow effects subtly pulse without overpowering. Leadership showcase (Nithin KV + Dilip Kumar) establishes human trust and transparency. Grid-based modular layout ensures clarity and professionalism at all breakpoints.
