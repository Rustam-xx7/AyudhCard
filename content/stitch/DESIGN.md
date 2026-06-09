---
name: Heritage & Grace
colors:
  surface: '#fff8f3'
  surface-dim: '#e5d8ca'
  surface-bright: '#fff8f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff2e3'
  surface-container: '#f9ecdd'
  surface-container-high: '#f3e6d8'
  surface-container-highest: '#ede1d2'
  on-surface: '#211b12'
  on-surface-variant: '#414847'
  inverse-surface: '#362f26'
  inverse-on-surface: '#fcefe0'
  outline: '#717877'
  outline-variant: '#c1c8c6'
  surface-tint: '#476461'
  primary: '#052322'
  on-primary: '#ffffff'
  primary-container: '#1d3937'
  on-primary-container: '#85a3a0'
  inverse-primary: '#aecdc9'
  secondary: '#685e37'
  on-secondary: '#ffffff'
  secondary-container: '#f1e2b0'
  on-secondary-container: '#6f643c'
  tertiary: '#00241c'
  on-tertiary: '#ffffff'
  tertiary-container: '#003c2f'
  on-tertiary-container: '#72a796'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cae9e5'
  primary-fixed-dim: '#aecdc9'
  on-primary-fixed: '#02201e'
  on-primary-fixed-variant: '#304c49'
  secondary-fixed: '#f1e2b0'
  secondary-fixed-dim: '#d4c696'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#504621'
  tertiary-fixed: '#b7eedb'
  tertiary-fixed-dim: '#9bd2bf'
  on-tertiary-fixed: '#002019'
  on-tertiary-fixed-variant: '#184f41'
  background: '#fff8f3'
  on-background: '#211b12'
  surface-variant: '#ede1d2'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  margin-page: 2rem
  gutter-grid: 1.5rem
  stack-lg: 3rem
  stack-md: 1.5rem
  stack-sm: 0.75rem
---

## Brand & Style

The design system is centered on the **Heritage & Grace** philosophy, blending the solemnity of an ancient spiritual rite with the celebration of a festive family gathering. The target audience includes esteemed family members and friends who value tradition, cultural depth, and refined aesthetics. 

The visual style is a fusion of **Minimalism** and **Tactile/Skeuomorphic** elements. It utilizes ample whitespace (or "cream-space") to allow high-quality typography to breathe, while incorporating realistic textures—such as deckle-edged paper and gold foil embossing—to evoke a sense of premium, physical invitation. The emotional response is intended to be one of reverence, warmth, and anticipation. Floral and peacock motifs are used as structural framing devices rather than mere decoration, grounding the digital experience in organic, traditional artistry.

## Colors

The palette is rooted in deep, forest-inspired greens and warm, metallic neutrals.

- **Primary (#1d3937):** A deep, scholarly green used for main headings and structural borders. It represents the wisdom and depth of the Upanayan tradition.
- **Secondary (#91855a):** An antique gold/brass tone used for accents, dividers, and decorative motifs like peacock eyes and floral veins.
- **Tertiary (#195042):** A vibrant mid-green for interactive elements and sub-headers, providing a lush, organic feel.
- **Neutral (#d6cabc):** A warm cream that serves as the primary canvas color, mimicking the texture of premium handmade paper.

The design defaults to a **light mode** experience to maintain the brightness and clarity typical of festive invitations.

## Typography

This design system employs a high-contrast typographic pair to balance tradition with modern readability.

- **Headings:** Use **Playfair Display**. Its high-contrast serifs and elegant terminals evoke a sense of literary authority and luxury. Large headlines should use tighter letter-spacing for a more editorial look.
- **Body & Metadata:** Use **Hanken Grotesk**. This clean, contemporary sans-serif ensures that essential details—dates, times, and addresses—remain perfectly legible against ornate backgrounds.
- **Hierarchy:** Use all-caps with generous tracking for labels and small metadata (e.g., "TIME," "LOCATION") to create a sense of organized, formal structure.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy, centered on the screen to mimic the physical proportions of a printed card. 

- **Desktop:** A narrow 8-column center-aligned grid (max-width 800px) creates a focused, intimate reading experience.
- **Mobile:** A single-column layout with 24px side margins. 
- **Rhythm:** Spacing is generous to prevent the ornate motifs from feeling cluttered. We use a "stack" system where major sections (Event Details, RSVP, Venue) are separated by `stack-lg`, while internal information within those sections uses `stack-md`. 
- **Motif Integration:** Top and bottom safe zones are reserved for illustrative elements (peacock feathers, floral vines) that "frame" the content rather than sitting behind it.

## Elevation & Depth

To achieve a premium invitation feel, depth is created through **Tonal Layers** and **Subtle Embossing**:

- **Surfaces:** The main invitation "card" sits on a slightly darker neutral background, using a very soft, wide-spread shadow (15% opacity of the primary green) to suggest it is physically resting on a surface.
- **Depth Effects:** Gold accents (Secondary color) use a subtle inner shadow and a slight linear gradient to simulate gold foil stamping.
- **Overlays:** Modals or secondary cards use a soft backdrop blur to maintain the warmth of the background colors while focusing the user's attention.

## Shapes

The shape language is understated to let the intricate floral motifs take center stage. 

- **Containers:** We use a **Soft (1)** roundedness level for main content areas to keep the aesthetic feeling approachable yet formal.
- **Custom Geometry:** Large decorative containers may feature "Arch" or "Temple" inspired top-radii to reinforce the traditional theme.
- **Dividers:** Use thin, horizontal lines capped with small floral or geometric "bindus" (dots) in the secondary color.

## Components

- **Buttons:** Primary buttons are solid `primary-color` with `secondary-color` (gold) text, using a subtle serif for the label. Secondary buttons are outlined in gold with a slight cream fill.
- **Cards:** Event cards (for Reception, Ceremony) feature a thin `primary-color` border and a delicate corner motif.
- **Input Fields:** Use a "minimalist" approach with only a bottom border in `neutral-color`, moving to `primary-color` on focus. Labels sit above the line in `label-sm` style.
- **Chips/Badges:** Used for "RSVP Status" or "Dress Code," these are pill-shaped with a light tint of the `tertiary-color` and dark green text.
- **Motif Dividers:** Specialized components that combine a horizontal rule with a centered peacock or lotus icon in the secondary color.