# Public booking landing page

## Surface brief

- **Mode:** Persuade.
- **Job and audience:** A new or returning client arrives from a social ad, usually on a phone, and needs to identify the service, compare zone prices, then book or call quickly.
- **Outcome and proof:** Put the supplied prices and a direct booking path in reach. Use only real salon photos and confirmed facts; where missing, show an explicit TODO placeholder.
- **Scope:** Public landing and booking flow. Keep the existing React/Vite/JavaScript stack. No backend connection, invented method, unverified contacts, or client-data display.
- **Constraints:** Georgian copy; keyboard support, visible focus, WCAG AA in both themes, reduced motion, no CSS variables, and layouts checked at 360, 768, and 1440 pixels.
- **Open facts:** Contact details, working hours, salon photos, FAQ answers, and treatment method remain TODO. Prices are per one session; combination prices apply when zones are done together.

## Direction contract

**THESIS:** Treat the real grouped price list as the page's main index, not as content below a generic hero; make choosing a service the first meaningful interaction.

**OWN-WORLD:** Keep the existing wine, blush, and Georgian typography in light mode; use the brief's warm wine-tinted dark palette in dark mode, with grouped lists, fine dividers, and one clear selected-row treatment.

**STORY:** The visitor recognizes the salon, sees the photo placeholder or supplied real photo, finds the exact zone and price, selects it, then completes the booking form; no method or result is promised.

**FIRST VIEWPORT:** On mobile, show a short headline, fixed-ratio hero photo area, call/book actions, and the beginning of the grouped price index; on desktop, give the image and price index the broad left composition while the booking form stays visible on the right.

**FORM:** The selected structure is “ფასები პირველ რიგში,” the assigned lead (first of the three presented options); `seed:25a59f45137f1665`.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
