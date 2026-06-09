---
name: Noire Editorial
colors:
  surface: '#0e1511'
  surface-dim: '#0e1511'
  surface-bright: '#343b36'
  surface-container-lowest: '#09100c'
  surface-container-low: '#161d19'
  surface-container: '#1a211d'
  surface-container-high: '#242c27'
  surface-container-highest: '#2f3632'
  on-surface: '#dde4dd'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#dde4dd'
  inverse-on-surface: '#2b322d'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#ffb3af'
  on-tertiary: '#650911'
  tertiary-container: '#fc7c78'
  on-tertiary-container: '#711419'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3af'
  on-tertiary-fixed: '#410005'
  on-tertiary-fixed-variant: '#842225'
  background: '#0e1511'
  on-background: '#dde4dd'
  surface-variant: '#2f3632'
typography:
  display-lg:
    fontFamily: Libre Caslon Text
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Libre Caslon Text
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.5'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style
The design system is engineered for the high-end professional market, blending the technical precision of modern SaaS (Linear/Vercel) with the sophisticated air of a luxury editorial magazine. The brand personality is authoritative yet understated, prioritizing content clarity above all.

The visual style is **Minimalist-Modern with an Editorial edge**. It utilizes deep obsidian surfaces, razor-sharp typography, and a "less but better" approach to UI elements. The emotional response should be one of quiet confidence, precision, and prestige, ensuring the user's career achievements feel like a curated gallery rather than a database entry.

## Colors
The palette is strictly dark-mode, anchored by **Deep Black (#0A0A0A)** to provide an infinite sense of depth. **Emerald Green (#10B981)** is used surgically as the primary accent for calls-to-action and success states, providing a high-energy contrast against the monochromatic base.

- **Background:** Purest dark for maximum OLED contrast.
- **Surface:** Subtle elevation levels using Dark Gray (#111111).
- **Border:** Low-contrast Subtle Gray (#222222) for hair-line separation.
- **Accents:** Emerald for actions; Pure White for primary type; Zinc for secondary metadata.

## Typography
This design system employs a sophisticated tri-font pairing to establish a clear hierarchy:
- **Heading (Libre Caslon Text):** Provides the editorial, luxury feel. Used for page titles and section headers.
- **Body (Geist):** A technical, high-legibility sans-serif for all UI elements and long-form descriptions.
- **Labels (JetBrains Mono):** Used for micro-copy, status tags, and metadata to reinforce the "built-by-experts" technical aesthetic.

Maintain generous line heights (1.6x) for body text to ensure readability against the dark background. Large display headers should use tight tracking (-0.02em) to appear more cohesive.

## Layout & Spacing
The layout follows a **Fixed-Grid philosophy** for desktop to maintain the editorial "canvas" feel, transitioning to a fluid model for mobile. 

- **Desktop:** 12-column grid with a 1200px max-width, centered.
- **Spacing Rhythm:** Based on an 8px linear scale. 
- **Margins:** Use large `xl` (80px) vertical padding between major sections to allow the design to "breathe," echoing luxury print layouts.
- **Mobile:** Reflow to a single column with 20px horizontal "safe area" margins.

## Elevation & Depth
Depth is achieved through **Tonal Layers** and **Low-contrast Outlines** rather than traditional heavy shadows.

- **Level 0 (Base):** #0A0A0A (Background)
- **Level 1 (Cards/Sections):** #111111 (Surface) with a 1px solid border of #222222.
- **Level 2 (Dropdowns/Modals):** #161616 with a subtle 0% to 10% white inner glow on the top edge to simulate light hitting a physical beveled edge.
- **Shadows:** Use a single "Ambient" shadow for floating elements: `0 20px 40px rgba(0,0,0,0.6)`. No colored shadows are permitted except for a faint Emerald glow on active primary buttons.

## Shapes
The shape language is **Soft (Level 1)**. This ensures the interface feels modern and approachable without losing the architectural "sharpness" of a premium tool.

- **Standard Buttons/Inputs:** 4px (0.25rem) radius.
- **Cards & Containers:** 8px (0.5rem) radius.
- **Large Modals:** 12px (0.75rem) radius.
- **Interaction:** State changes (hover/active) should be felt through color shifts and subtle scaling (e.g., 98% scale on press) rather than changing the shape.

## Components
- **Buttons:**
    - *Primary:* Emerald Green background, Black text, Geist Medium. No gradient.
    - *Secondary:* Transparent background, 1px #222222 border, White text.
- **Input Fields:** Background #111111, Border #222222. On focus, the border transitions to #EDEDED (White) and the label (JetBrains Mono) shifts color to Emerald.
- **Cards:** Used to wrap resume sections. Background #111111, subtle 1px #222222 border. No shadow.
- **Chips/Badges:** JetBrains Mono font, 12px. Used for "Skills" or "Status." Background #222222, Text #A1A1AA.
- **Lists:** Clean separation using horizontal 1px lines (#222222). Hover state on list items should shift the background to #161616.
- **Resume Preview:** A specialized component that renders the resume on a "Virtual Paper" surface (#FFFFFF) with #000000 text, providing a stark, realistic contrast to the dark UI surrounding it.