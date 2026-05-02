---
name: Serene Productivity
colors:
  surface: '#f9f9f7'
  surface-dim: '#dadad8'
  surface-bright: '#f9f9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f2'
  surface-container: '#eeeeec'
  surface-container-high: '#e8e8e6'
  surface-container-highest: '#e2e3e1'
  on-surface: '#1a1c1b'
  on-surface-variant: '#414844'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#717974'
  outline-variant: '#c1c8c3'
  surface-tint: '#436557'
  primary: '#416354'
  on-primary: '#ffffff'
  primary-container: '#597c6c'
  on-primary-container: '#f5fff8'
  inverse-primary: '#aacfbd'
  secondary: '#4a626d'
  on-secondary: '#ffffff'
  secondary-container: '#cde6f4'
  on-secondary-container: '#506873'
  tertiary: '#625b4f'
  on-tertiary: '#ffffff'
  tertiary-container: '#7b7467'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c5ebd8'
  primary-fixed-dim: '#aacfbd'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#2c4d40'
  secondary-fixed: '#cde6f4'
  secondary-fixed-dim: '#b1cad7'
  on-secondary-fixed: '#051e28'
  on-secondary-fixed-variant: '#334a55'
  tertiary-fixed: '#ece1d2'
  tertiary-fixed-dim: '#cfc5b6'
  on-tertiary-fixed: '#201b12'
  on-tertiary-fixed-variant: '#4c463b'
  background: '#f9f9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e2e3e1'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: '0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 32px
  gutter: 24px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 64px
---

## Brand & Style

This design system is anchored in the concept of "Digital Sanctuaries"—environments that foster deep focus by eliminating visual noise and high-contrast fatigue. The brand personality is quiet, dependable, and empathetic, specifically targeting knowledge workers and creative professionals who spend long hours behind screens.

The design style is a blend of **Minimalism** and **Modern Corporate**, utilizing generous whitespace to provide "breathing room" for complex data. It avoids the harshness of traditional productivity tools, opting instead for a tactile softness that feels human-centric rather than purely mechanical. The emotional response should be one of immediate relief and organized calm upon opening the application.

## Colors

The palette is intentionally muted to suppress the "blue light" intensity often found in productivity software. 

- **Primary (Sage Green):** Used for primary actions and success states, chosen for its associations with growth and tranquility.
- **Secondary (Slate Blue):** Used for navigation elements and secondary focus areas, providing a cool, stable counterpoint to the green.
- **Tertiary (Warm Gray/Taupe):** Used for metadata, borders, and subtle accents to maintain a natural, organic feel.
- **Neutrals:** The "Off-White" background (#FBFBF9) and "Deep Charcoal" text (#2D3132) replace pure black and white to eliminate the vibrating "halo effect" on high-resolution screens, significantly reducing eye strain during extended use.

## Typography

The typography system relies exclusively on **Inter** for its exceptional legibility and systematic performance. 

To maintain the calming aesthetic, line heights are set slightly wider than standard (1.6 for body text) to ensure clear tracking between lines. Display and Headline weights are kept at Semibold (600) rather than Bold to avoid excessive visual weight. Letter spacing is tightened slightly on large headings to maintain cohesion and loosened on small labels to ensure clarity.

## Layout & Spacing

This design system employs a **Fixed Grid** model for desktop interfaces to prevent content from feeling overly stretched and overwhelming on ultra-wide monitors. A 12-column grid with a max-width of 1280px is recommended.

Spacing follows an 8px linear scale. Generous "passive whitespace"—empty space that isn't functionally required—is a core requirement to keep the interface feeling serene. Elements should never feel crowded; when in doubt, increase the `stack-lg` or `section-gap` tokens.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** and **Ambient Shadows**. Instead of using distinct borders, depth is communicated through subtle changes in background color (e.g., a slightly darker Slate Gray sidebar against an Off-White main canvas).

Shadows must be "extra-diffused" with low opacity (maximum 8%) and should carry a slight tint of the Primary or Secondary color to avoid looking like "dirty" gray. Surfaces that are higher in the stack (like Modals or Popovers) should use a multi-layered shadow approach to appear softly lifted rather than floating abruptly.

## Shapes

The shape language is defined by a consistent 8px (`0.5rem`) corner radius. This "Rounded" approach strikes a balance between professional utility and approachable softness. 

- **Standard Components:** 8px (Buttons, Input Fields, Cards).
- **Large Containers:** 16px (Modals, Large Content Sections).
- **Interactive States:** On hover, elements may transition slightly in elevation but the shape remains constant to ensure a stable, predictable environment.

## Components

### Buttons
Primary buttons use the Sage Green background with Deep Charcoal text. They feature no border and a subtle 2px bottom shadow to imply pressability. Secondary buttons are outlined with a 1px Taupe border and use transparent backgrounds.

### Input Fields
Inputs use a "Surface-Neutral" background (slightly darker than the main canvas) to signify interactivity. Focus states are indicated by a 2px Sage Green border and a soft outer glow, rather than a sharp change in color.

### Cards
Cards are the primary organizational tool. They should have no border, using only a subtle ambient shadow and a white background to stand out from the off-white application background.

### Chips & Tags
Used for categorization, chips should have highly rounded corners (pill-shaped) and utilize the most muted versions of the Slate Blue and Sage Green palettes to prevent them from distracting the user's primary focus.

### Lists
Lists should include generous vertical padding (16px per item) and use "Ghost Dividers"—thin, 1px lines in a very light warm gray—to separate items without creating visual barriers.