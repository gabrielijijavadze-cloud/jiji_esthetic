# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

New and returning salon clients arriving from social media ads, usually on a
phone, who want to identify the service, compare zone prices, and book or call
without delay.

## Product Purpose

The public website for the Georgian salon ჯიჯი ესთეტიკი helps visitors see
available services and prices, submit a booking request, or contact the salon.
Success means a visitor can understand the offering and take one of those
actions quickly.

## Positioning

No distinctive service method or other unique market position is confirmed.
The treatment method is undecided and must not be named or implied.

## Operating Context

Visitors may arrive from Facebook or Instagram ads on a mobile phone and make a
quick decision. The owner confirms booking requests using a separate private
application.

## Capabilities and Constraints

- The current public booking form is a local demonstration and does not send
  booking data.
- A future backend may save booking requests with status `pending` and expose
  busy time slots only. Backend work is not part of the current scope.
- The public site must never read or display clients' names or phone numbers
  from the private application or a future backend.
- Use Georgian for all visitor-facing copy and preserve the supplied service
  names and prices.
- Prices are for one session. Combination prices apply when the listed zones
  are done together; the listed face-and-neck and face-and-throat services are
  separate offerings.
- Do not claim a treatment method, medical benefit, result, or unconfirmed
  salon fact.
- The existing stack is Vite, React, plain JavaScript, and plain CSS. Do not
  add packages or connect a backend without approval.
- Do not open, edit, or move the sibling `piradi/` folder.

## Brand Commitments

- The salon is named ჯიჯი ესთეტიკი.
- Use plain, warm Georgian copy without generic salon claims.
- Preserve the confirmed wine-and-blush light palette and Noto Georgian font
  families unless a change is approved.

## Evidence on Hand

- The owner supplied a final list of ten services with prices in Georgian lari.
- No confirmed real salon photos, contact number, Viber or WhatsApp number,
  address, or working hours are available in the supplied information.
- No client reviews, certificates, before-and-after evidence, or other
  marketing proof has been supplied.

## Product Principles

- Make the service, real prices, and booking action easy to find on a phone.
- Use only confirmed business facts and real owner-provided evidence.
- Protect client contact details and keep the public site separate from the
  owner's private booking app.
- Keep the code approachable for a beginner learning React.

## Accessibility & Inclusion

- The site must work with keyboard-only navigation, visible focus, labeled
  inputs, meaningful image alternatives, reduced motion, and WCAG AA contrast
  in both themes.
- Support phone, tablet, and desktop layouts without horizontal scrolling.
