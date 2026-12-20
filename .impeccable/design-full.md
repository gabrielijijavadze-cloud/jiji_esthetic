---
name: "ჯიჯი ესთეტიკი"
description: "ფასების პირველი ინდექსი"
colors:
  wine: "#5b1730"
  wine-deep: "#471125"
  blush: "#f1dde3"
  blush-hover: "#ebe5e8"
  paper: "#ffffff"
  canvas: "#f4f2f3"
  ink: "#221a1e"
  ink-secondary: "#6d6268"
  ink-muted: "#5c5257"
  border: "#d8d0d4"
  border-strong: "#b9adb3"
  error: "#b3261e"
  dark-canvas: "#17111a"
  dark-surface: "#211822"
  dark-surface-secondary: "#3a2d3a"
  dark-surface-hover: "#2e2230"
  dark-text: "#f1e8ec"
  dark-text-muted: "#b3a3ab"
  dark-border: "#806d78"
  dark-accent: "#d98aa4"
  dark-accent-hover: "#e6a3b8"
  dark-error: "#ff8a80"
typography:
  display:
    fontFamily: "\"Noto Sans Georgian\", sans-serif"
    fontSize: "clamp(34px, 4.8vw, 68px)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Noto Sans Georgian\", sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Noto Sans Georgian\", sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  price:
    fontFamily: "\"Noto Serif Georgian\", serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.6
  body:
    fontFamily: "\"Noto Sans Georgian\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "\"Noto Sans Georgian\", sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.6
  small:
    fontFamily: "\"Noto Sans Georgian\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "6px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "28px"
  2xl: "40px"
  3xl: "64px"
  4xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.wine}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.wine-deep}"
  theme-toggle:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.wine}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
    height: "44px"
  slot:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 4px"
  slot-selected:
    backgroundColor: "{colors.wine}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  price-row-selected:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.ink}"
    padding: "12px 8px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "28px"
  photo-placeholder:
    backgroundColor: "{colors.blush-hover}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "20px"
---

# Design System: ჯიჯი ესთეტიკი

## Overview
**Creative North Star: "ფასების პირველი ინდექსი"**

The system is warm, clear, and exact. It treats the confirmed grouped price list as the primary point of orientation, while restrained wine and blush tones signal action without promising an outcome or adding fictional salon facts. The North Star is `"ფასების პირველი ინდექსი"`: a visitor should identify the requested service and exact price before any decorative or explanatory material takes priority.

The voice is `თბილი, მკაფიო და ზუსტი; არასოდეს დაპირებითი.` Copy stays plain and Georgian, with neutral TODO placeholders wherever facts or assets are missing. The system rejects `გამოგონილ ფოტოებს, შედეგების დაპირებებს და დაუდასტურებელ სალონის ფაქტებს.` Real evidence and confirmed prices come first; local form behavior does not imply that a request was sent.

**Key Characteristics:**
- Warm wine-and-blush hierarchy with a restrained, flat light surface.
- Georgian Noto typography for interface copy and Noto Serif Georgian for numerical and editorial emphasis.
- Fine dividers, compact touch targets, and a clear selected state instead of heavy decoration.
- Responsive but stable layouts that keep the price index and public booking action close together.

## Colors
The palette is warm and neutral in light mode, with wine used for identity and primary action and a low-chroma blush used for selection.

### Primary
- **Wine** (#5b1730): Primary text accent, logo, selected slot fill, footer, step rules, and primary button in light mode.
- **Wine Deep** (#471125): Hover state for primary buttons.

### Secondary
- **Blush** (#f1dde3): Selected price-row fill, theme-toggle fill, and footer focus outline.
- **Blush Hover** (#ebe5e8): Neutral placeholder/photo surface and price-row hover.

### Neutral
- **Paper** (#ffffff): Booking card and input surfaces.
- **Canvas** (#f4f2f3): Page, menu, and empty-slot surfaces.
- **Ink** (#221a1e): Default light text.
- **Ink Secondary** (#6d6268): Intro, process, and supporting copy.
- **Ink Muted** (#5c5257): Placeholder metadata and included-zone copy.
- **Border** (#d8d0d4): Dividers, cards, placeholders, and most controls.
- **Border Strong** (#b9adb3): Input and slot borders.
- **Error** (#b3261e): Invalid light-mode fields and validation copy.

### Dark Neutral
- **Dark Canvas** (#17111a): Dark page and inputs.
- **Dark Surface** (#211822): Dark booking card, status surfaces, footer, and summary bar.
- **Dark Surface Secondary** (#3a2d3a): Dark borders, selected dark row, and disabled slot fill.
- **Dark Surface Hover** (#2e2230): Dark price-row hover.
- **Dark Text** (#f1e8ec): Default dark text.
- **Dark Text Muted** (#b3a3ab): Supporting dark text.
- **Dark Border** (#806d78): Dark input and slot borders.
- **Dark Accent** (#d98aa4): Dark logo, link, price, selected slot, and button fill.
- **Dark Accent Hover** (#e6a3b8): Dark primary-button hover.
- **Dark Error** (#ff8a80): Invalid dark-mode fields and validation copy.

### Named Rules
**The Evidence Before Accent Rule.** Wine and blush guide attention, but only after confirmed names and prices establish the content.

**The Two-Theme Rule.** Both themes use the same hierarchy: neutral surface, primary accent, strong selected state, and a contrast-safe focus ring.

## Typography
**Display / Body Fonts:** Noto Sans Georgian (`sans-serif`) carries body and interface copy; Noto Serif Georgian (`serif`) carries prices and numbered steps.

### Hierarchy
- **Display** (800, clamp(34px, 4.8vw, 68px), 1.06, -0.02em): Main hero headline.
- **Headline** (800, 24px, 1.15, -0.02em): Section headings.
- **Title** (700, 20px, 1.25, -0.02em): Step and compact title roles.
- **Price** (600, 18px, 1.6): Serif-emphasized prices and numerals.
- **Body** (400, 16px, 1.6): Default text and form controls.
- **Label** (500, 15px, 1.6): Form labels and legend text.
- **Small** (400, 14px, 1.6): Captions, metadata, footer navigation.

### Named Rules
**The Tabular Price Rule.** Tabular numerals keep price and slot values stable where the existing classes apply `font-variant-numeric: tabular-nums`.

## Layout
The page uses a centered container with a 1200px maximum width and 24px side padding, reduced to 20px at widths below 680px. Above 860px the main layout is a two-column grid: flexible content beside a 400px booking column, with 64px gap.

From 680px through 860px, the main layout uses two columns, with a flexible content column and a second column between 280px and 0.9fr, with 28px gap. The booking card stays sticky at 88px in this tablet range. Below 680px the layout becomes one column and the booking card stops sticking. Gallery and contact grids also reflow at the 860px and 679px breakpoints.

Spacing is rhythmically observed at 8px, 12px, 16px, 24px, 28px, 40px, 64px, and 96px. The 360, 768, and 1440px verification targets from the surface brief must remain free of horizontal overflow.

## Elevation & Depth
The system is flat: surfaces distinguish from one another through canvas, card, border, and tonal fill rather than layered elevation. There are no global box shadows. Only the mobile fixed summary bar uses a directional shadow.

**Shadow Vocabulary**
- `0 -8px 24px rgba(34, 26, 30, 0.12)`: Light mobile summary bar, anchored to the bottom.
- `0 -8px 24px rgba(0, 0, 0, 0.25)`: Dark mobile summary bar, anchored to the bottom.

### Named Rules
**The Border First Rule.** Separate cards and sections with existing border colors before considering shadow or elevation.

## Shapes
The recurring control and surface radius is 6px. Placeholder and media surfaces use the same radius, while leaders use a dotted 2px border with no rounded container.

Borders are structural: 1px at card, input, divider, and placeholder boundaries; 2px at step rules and dotted price leaders. Pills and arbitrary clipping are absent.

## Components

**Navigation.** The header is a sticky, 64px-high bar with a 44px touch target on its logo and links. Mobile navigation appears below 860px as a full-width dropdown. Hover underlines nav links with 6px offset; focus uses a 2px outline with 2px offset.

**Theme Toggle.** A 44px-high, at least 52px-wide blush control with a 6px radius in light mode. It uses wine text and transitions through theme-ready classes; dark mode swaps to dark accent fill and dark canvas text.

**Price Row.** A 56px minimum-height two-part text-and-leader row with the price right aligned. The selected row has a blush fill in light mode or dark surface-secondary fill in dark mode. Active rows scale to `0.97`; fine-pointer hover changes the surrounding row surface.

**Booking Card.** A 6px-radius, 28px-padded card on a 400px desktop column, with sticky behavior at desktop and 680–860px widths and 16px gaps between fields. Inputs and selects have 44px minimum height.

**Text and Select Input.** A 6px-radius control with 10px 12px padding, 1px border, and 44px minimum height. Invalid values use the error border; focus uses the global 2px accent outline.

**Time Slot.** A 44px three-column booking control with 8px gaps and 6px radius. Selected slots use wine fill and white text in light mode or dark accent fill and dark canvas text in dark mode. Disabled slots are muted, crossed through, and not interactive.

**Primary Button.** A 48px minimum-height wine button with 14px 20px padding and 6px radius. Light hover uses wine-deep; dark hover uses dark accent hover. Active scales to `0.97`, and disabled states wait with 70% opacity.

**Photo Placeholder.** A fixed-ratio placeholder surface with blush-hover or dark surface fill, 1px border, 6px radius, 20px padding, and 6px gap. It explicitly shows TODO copy and never substitutes a fabricated image.

**FAQ Item.** A native `details`/`summary` accordion with 56px minimum summary height and 1px dividers. It uses the global 2px wine or dark accent focus outline.

**Mobile Summary Bar.** A 12px-padded fixed bottom bar with directional shadow, displayed only below 860px. It contains selected-service metadata and a non-wrapping primary action.

## Do's and Don'ts
### Do:
- **Do** lead with confirmed procedure names and session prices in the grouped index.
- **Do** use `#5b1730`, `#f1dde3`, `#f4f2f3`, and `#221a1e` for the established light hierarchy.
- **Do** preserve 44px or larger touch targets for navigation, fields, slots, and actions.
- **Do** use 2px visible focus outlines with 2px offset and the theme accent color.
- **Do** state TODO explicitly for missing photos, contact details, working hours, FAQ facts, and treatment method.
- **Do** keep the public booking form local: submitted data does not leave the page.

### Don't:
- **Don't** invent or substitute photos, salon facts, treatment methods, results, reviews, certificates, or claims.
- **Don't** use shadows, radii, gradients, or colors outside the observed values in this system.
- **Don't** promise that a booking was sent; the public form does not send data or confirm a request.
