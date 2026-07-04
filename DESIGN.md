---
name: GeoPrecision Industrial
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#44474c'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#75777d'
  outline-variant: '#c5c6cc'
  surface-tint: '#555f70'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#121c2a'
  on-primary-container: '#7a8496'
  inverse-primary: '#bdc7da'
  secondary: '#006a65'
  on-secondary: '#ffffff'
  secondary-container: '#9deee7'
  on-secondary-container: '#0c6e69'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#111e1e'
  on-tertiary-container: '#798686'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e3f7'
  primary-fixed-dim: '#bdc7da'
  on-primary-fixed: '#121c2a'
  on-primary-fixed-variant: '#3d4757'
  secondary-fixed: '#a0f1ea'
  secondary-fixed-dim: '#84d5ce'
  on-secondary-fixed: '#00201e'
  on-secondary-fixed-variant: '#00504c'
  tertiary-fixed: '#d7e5e4'
  tertiary-fixed-dim: '#bbc9c8'
  on-tertiary-fixed: '#111e1e'
  on-tertiary-fixed-variant: '#3c4949'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  surface-topo: rgba(116, 119, 127, 0.1)
  primary-muted: '#6f88ad'
  accent-teal-container: '#76f3ea'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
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
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  stack-xs: 4px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
  stack-xl: 96px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  container-max: 1280px
---

## Brand & Style

The brand identity is built on the intersection of **precision engineering** and **geospatial intelligence**. It evokes a sense of reliability, technical mastery, and structural integrity. 

The design style is **Corporate Modern with a Bento-Grid influence**. It utilizes a systematic approach to information density, combining high-fidelity photography with clean, structured layouts. The aesthetic is professional and "high-spec," using subtle topographic textures and technical accents (like pulse animations and monospaced data points) to reinforce the industrial context. The interface prioritizes clarity and authoritative presence, suitable for a B2B audience in construction, mining, and urban planning.

## Colors

The color palette is anchored by a deep **Midnight Navy (Primary)**, providing a sense of stability and institutional trust. This is contrasted by **Precision Teal (Secondary)**, used for calls to action, active states, and highlights, representing innovation and the "digital" side of engineering.

- **Primary (#000613):** Used for navigation backgrounds, hero sections, and high-level headings.
- **Secondary (#006a65):** The action color for buttons, hover states, and active indicators.
- **Surface Neutrals:** A range of cool greys (#f8f9fa to #e1e3e4) are used to differentiate content sections and container backgrounds.
- **Functional Colors:** Error reds are used sparingly for critical feedback, while muted teals/blues are used for technical labels.

## Typography

The system relies on **Inter** for all UI and editorial content, utilizing its neutral and highly legible character to maintain a professional tone. 

- **Display & Headlines:** High contrast weights (Bold 700) with tight letter spacing for large headers.
- **Body:** Standard weights (Regular 400) with generous line heights to ensure readability in technical descriptions.
- **Labels:** Uppercase, bold, and tracked-out (Letter-spacing: 0.05em) to differentiate metadata and category labels from body text.
- **Technical Data:** **JetBrains Mono** is introduced for NUI numbers, coordinates, or measurements to emphasize precision and technical accuracy.

## Layout & Spacing

The system uses a **Fixed Grid** approach for large screens, centering content within a 1280px container, and a fluid layout for mobile devices.

- **Rhythm:** An 8px base unit governs all spacing increments.
- **Vertical Rhythm:** Sections are separated by `stack-xl` (96px) on desktop to provide breathing room. Internal component spacing uses `stack-md` (24px).
- **Grid:** A 12-column grid is standard for desktop, collapsing to a single column on mobile. Bento-style cards typically span 4 columns (1/3 of the width) on desktop.
- **Responsive Behavior:** Side margins scale from 16px on mobile to 48px on desktop to maintain visual weight.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Interactive Elevation** rather than traditional heavy drop shadows.

- **Surfaces:** The primary background uses `surface-bright`. Content containers use `surface-container-lowest` (pure white) to pop against the subtle grey backgrounds.
- **Bento Cards:** Use a 1px `outline-variant` border. On hover, they lift using a sophisticated shadow (`0 10px 25px -5px rgba(0, 31, 63, 0.1)`) and a subtle Y-axis translation (-4px).
- **Hero Depth:** Employs a gradient overlay (Primary to Transparent) and `mix-blend-overlay` on photography to ensure text legibility while maintaining image impact.
- **Topography Texture:** A CSS repeating linear gradient is used on specific sections to create a "blueprint" or "map" feel, adding depth without increasing visual load.

## Shapes

The shape language is **Technical and Minimal**. 

- **Primary Radius:** A default "Soft" radius of `0.125rem` (2px) is used for buttons and primary actions to maintain a sharp, precise look.
- **Containers:** Larger components like Bento Cards use `rounded-lg` (0.25rem/4px) or `rounded-xl` (0.5rem/8px) to soften the layout while remaining professional.
- **Interactive Accents:** Small circular indicators (2px) with pulse animations are used for "Live" or "Precision" status markers.

## Components

### Buttons
- **Primary:** Sharp corners (rounded-sm), background `primary`, text `on-primary`. High contrast.
- **Secondary:** Background `secondary`, text `on-primary`. Used for secondary calls to action.
- **Ghost/Outline:** `border-outline-variant`, text `on-primary` (when on dark) or `primary`.

### Bento Cards
- Rigid structural containers with a 1px border. 
- Top-aligned "active" border (4px height) in `secondary` that appears only on hover.
- Internal padding of `stack-md` (24px).

### Navigation
- Sticky top bar with a bottom `outline-variant` border.
- Navigation links use `label-caps` typography with a `secondary` bottom-border active state.

### Input Fields (Implicit)
- Should follow the sharp-edged aesthetic with `outline` borders and `body-sm` typography. Focus states should use a 2px `secondary` border.

### Status Indicators
- Small circular dots (8px) using `secondary` color with a subtle radial pulse animation to signify precision/active monitoring.