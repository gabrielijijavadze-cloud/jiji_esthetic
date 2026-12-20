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

<!-- impeccable:design-map -->
Name: ჯიჯი ესთეტიკი
Colors: primary: wine #5b1730; surface: paper #ffffff; primary-hover: wine-deep #471125; selection: blush #f1dde3; neutral-hover: blush-hover #ebe5e8; page: canvas #f4f2f3; text: ink #221a1e (+15 more in the sidecar)
Fonts: Noto Sans Georgian (display, headline, title, body, label, small); Noto Serif Georgian (price)
Type sizes: display clamp(34px, 4.8vw, 68px), headline 24px, title 20px, price 18px, body 16px, label 15px, small 14px
Spacing: xs 8px, sm 12px, md 16px, lg 24px, xl 28px, 2xl 40px, 3xl 64px, 4xl 96px
Radius: sm 6px
North Star: "ფასების პირველი ინდექსი"
Rules:
- The Evidence Before Accent Rule. Wine and blush guide attention, but only after confirmed names and prices establish the content.
- The Two-Theme Rule. Both themes use the same hierarchy: neutral surface, primary accent, strong selected state, and a contrast-safe focus ring.
- The Tabular Price Rule. Tabular numerals keep price and slot values stable where the existing classes apply `font-variant-numeric: tabular-nums`.
- The Border First Rule. Separate cards and sections with existing border colors before considering shadow or elevation.
Don't:
- Don't invent or substitute photos, salon facts, treatment methods, results, reviews, certificates, or claims.
- Don't use shadows, radii, gradients, or colors outside the observed values in this system.
- Don't promise that a booking was sent; the public form does not send data or confirm a request.
Do:
- Do lead with confirmed procedure names and session prices in the grouped index.
- Do use `#5b1730`, `#f1dde3`, `#f4f2f3`, and `#221a1e` for the established light hierarchy.
- Do preserve 44px or larger touch targets for navigation, fields, slots, and actions.
- Do use 2px visible focus outlines with 2px offset and the theme accent color.
- Do state TODO explicitly for missing photos, contact details, working hours, FAQ facts, and treatment method.
- Do keep the public booking form local: submitted data does not leave the page.
Components (10): Navigation, Theme Toggle, Price Row, Booking Card, Text Input, Time Slot, Primary Button, Photo Placeholder, FAQ Item, Mobile Summary Bar
Full: .impeccable/design-full.md (read a section when you need its detail)
