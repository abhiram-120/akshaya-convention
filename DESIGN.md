# Design Brief: Akshaya Convention Center

## Aesthetic
Luxury event venue showcase — refined, elegant, premium. Dark sophistication with warm gold accents. Minimal decoration, maximum clarity. Mobile-first responsive.

## Tone & Differentiation
Premium, confident, trustworthy. No gradients or excessive animation — restraint signals luxury. Precise typography and generous whitespace create elegance.

## Color Palette (OKLCH)

| Token | L | C | H | Usage |
|-------|---|---|---|-------|
| Background | 0.12 | 0 | 0 | Deep charcoal, primary surface |
| Foreground | 0.95 | 0 | 0 | Cream white, primary text |
| Primary | 0.72 | 0.12 | 55 | Warm gold, accents |
| Accent | 0.82 | 0.08 | 65 | Bright champagne, CTAs |
| Muted | 0.25 | 0 | 0 | Subtle grey, dividers |
| Card | 0.15 | 0 | 0 | Slightly lighter than bg |

## Typography
- **Display**: Fraunces (serif, elegant headlines)
- **Body**: Lora (serif, readable body text)
- **Mono**: GeistMono (technical details)
- **Scale**: 12, 14, 16, 18, 24, 32, 48, 64px

## Structural Zones

| Zone | Background | Border | Treatment |
|------|------------|--------|----------|
| Header | `bg-background/80` | `border-b border-muted` | Minimal, transparent |
| Hero | `bg-background` | None | Full-width, image-forward |
| Content | Alternating `bg-background` & `bg-muted/10` | Subtle dividers | Breathing room |
| Footer | `bg-background` | `border-t border-primary` | Gold accent line |

## Elevation & Shadow
- **No shadow**: Flat elements, text, borders
- **Luxury-sm**: Cards, buttons (0 2px 8px rgba(0,0,0,0.3))
- **Luxury-md**: Modals, overlays (0 8px 24px rgba(0,0,0,0.4))
- **Luxury-lg**: Hero images, focus states (0 16px 40px rgba(0,0,0,0.5))

## Motion & Transitions
- **Smooth base**: `cubic-bezier(0.4, 0, 0.2, 1)` (0.4s default)
- **Quick**: 0.2s for micro-interactions
- **Entrance**: `fade-in`, `slide-up` (0.5–0.6s)
- **Constraint**: No bounce, no elastic easing

## Component Patterns
- **Buttons**: Gold primary, dark secondary, no radius (sharp `rounded-sm`)
- **Cards**: 0.15 lg bg, gold hover border accent
- **Forms**: Transparent inputs, gold focus ring
- **Links**: Underline on hover, gold color

## Spacing & Rhythm
- **Mobile**: 16px, 24px, 32px base rhythm
- **Desktop**: 24px, 32px, 48px
- **Generous whitespace** around hero, sections

## Constraints
- No full-page gradients
- No bouncy animations
- No system colors (use OKLCH only)
- Serif typography exclusively (no sans-serif)
- Mobile ≤ 768px, Desktop ≥ 769px

## Signature Detail
**Gold divider line** in footer and between major sections — thin, precise, commands attention through restraint.
