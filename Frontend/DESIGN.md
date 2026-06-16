---
name: Midnight Neon
colors:
  surface: '#0e1417'
  surface-dim: '#0e1417'
  surface-bright: '#343a3e'
  surface-container-lowest: '#090f12'
  surface-container-low: '#161c20'
  surface-container: '#1a2024'
  surface-container-high: '#252b2e'
  surface-container-highest: '#2f3639'
  on-surface: '#dde3e8'
  on-surface-variant: '#bcc8d0'
  inverse-surface: '#dde3e8'
  inverse-on-surface: '#2b3135'
  outline: '#86939a'
  outline-variant: '#3c484f'
  surface-tint: '#68d3ff'
  primary: '#99deff'
  on-primary: '#003546'
  primary-container: '#00c8ff'
  on-primary-container: '#005068'
  inverse-primary: '#006684'
  secondary: '#c0c7d1'
  on-secondary: '#2a3139'
  secondary-container: '#404750'
  on-secondary-container: '#afb6bf'
  tertiary: '#d0d4e8'
  on-tertiary: '#2b3040'
  tertiary-container: '#b4b8cc'
  on-tertiary-container: '#444959'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#bee9ff'
  primary-fixed-dim: '#68d3ff'
  on-primary-fixed: '#001f2a'
  on-primary-fixed-variant: '#004d64'
  secondary-fixed: '#dce3ed'
  secondary-fixed-dim: '#c0c7d1'
  on-secondary-fixed: '#151c23'
  on-secondary-fixed-variant: '#404750'
  tertiary-fixed: '#dee2f7'
  tertiary-fixed-dim: '#c1c6da'
  on-tertiary-fixed: '#161b2a'
  on-tertiary-fixed-variant: '#414657'
  background: '#0e1417'
  on-background: '#dde3e8'
  surface-variant: '#2f3639'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style
The design system embodies the intersection of high-luxury craftsmanship and futuristic utility. Inspired by the precision of aerospace engineering and the vibrant energy of cyberpunk aesthetics, the brand evokes a sense of "quiet power." 

The style is a fusion of **Minimalism** and **Glassmorphism**, characterized by deep, infinite black voids punctuated by razor-sharp neon highlights. Every element should feel like a piece of high-end hardware—tactile, precise, and premium. The user experience is focused on high-contrast visuals and "glimmers" of light that guide the eye through an otherwise dark, immersive environment.

## Colors
This design system operates exclusively in **Dark Mode**. 

- **Midnight Black (#0A0F1F):** The foundational void. It should be used for all primary backgrounds to ensure the hardware and neon elements pop.
- **Electric Blue (#00C8FF):** The "Pulse." This is the primary action color. It should be used sparingly for critical CTAs, active states, and data visualizations.
- **Titanium Silver (#C0C7D1):** The "Structural" color. Used for secondary text, borders, and icon outlines to provide a sense of metallic precision.
- **Translucent Surfaces:** UI surfaces utilize a semi-transparent white (5-10% opacity) to create the glassmorphism effect against the dark background.

## Typography
The typography strategy contrasts technical precision with approachable readability. 

- **Sora (Headlines):** Chosen for its geometric, futuristic construction. Large display sizes should use tight letter spacing to feel impactful and architectural.
- **Inter (Body):** Ensures maximum legibility for health metrics and product descriptions. It remains neutral to let the headlines and imagery lead.
- **Geist (Labels/Mono):** Used for technical data, timestamps, and micro-copy. Its developer-centric aesthetic reinforces the "smartwatch" technology aspect.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for marketing and product showcases to maintain a cinematic, curated feel. For data-rich dashboards, a fluid layout is permitted within a maximum container width of 1280px.

- **Whitespace:** Use generous margins (64px+) to separate sections, creating a "luxury" sense of space where content is never crowded.
- **Rhythm:** All spacing must be multiples of 8px. 
- **Mobile:** Transition to a single-column layout with 20px side margins. Typography scales down significantly to ensure display headings do not break awkwardly.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Light Diffusion** rather than traditional drop shadows.

- **Glass Panels:** Backgrounds for modals and cards use `backdrop-filter: blur(20px)` combined with a subtle 1px stroke in Titanium Silver at 15% opacity.
- **Neon Glow:** Primary buttons and active states feature an "inner glow" and a soft outer "bloom" (Electric Blue, 20-40% opacity) to simulate a light-emissive hardware display.
- **Layering:** Elements closer to the user are lighter and more transparent; background elements are deeper and more opaque.

## Shapes
The shape language is dominated by **Hyper-Rounded** forms (Pill-shaped). This mimics the smooth glass of a smartwatch face and the ergonomic curves of premium wearables. 

- **Primary Elements:** Buttons and tags use a full pill radius.
- **Cards:** Use a `rounded-xl` (24px - 32px) radius to maintain a sophisticated, soft-tech appearance.
- **Icons:** Should feature rounded terminals and consistent stroke weights to match the 2xl roundedness of the containers.

## Components

- **Buttons:** Primary buttons are Electric Blue with white text. They should have a subtle outer glow (`box-shadow`) of the same color. Secondary buttons are "Ghost" style with a Titanium Silver border.
- **Cards:** Glassmorphic panels with a 1px border. No solid background colors. Use a "linear-gradient" from top-left (light) to bottom-right (dark) at very low opacities.
- **Chips/Badges:** Small, pill-shaped, used for status indicators. Active status uses Electric Blue text with a subtle background pulse animation.
- **Input Fields:** Bottom-border only or very subtle glass panels. Focus states should trigger a "glow" across the entire border.
- **Progress Rings:** Vital for a watch brand. Use thick, rounded strokes with a gradient from Electric Blue to a darker cyan to show movement and completion.