# Deaf Association of Midsayap — Website

A modern, premium, accessible static website for the Deaf Association of
Midsayap, a nonprofit empowering the Deaf community in Midsayap, Cotabato,
Philippines.

## What is inside

- `index.html` — About, Programs, Learn FSL, Community, Get Involved, FAQ, Contact
- `styles.css` — responsive design (desktop / tablet / mobile), green + gold branding from the official seal
- `app.js` — mobile menu, accessibility tools (text size, high contrast, reduce motion), interactive FSL fingerspelling tool + alphabet, copy-my-message tool
- `logo.js` — the official logo embedded as a data URI (480px, ~74 KB) so the site has no external image dependency and loads fast
- `vercel.json` — clean URLs + security headers

## Honest notes

- No contact details, officer names, dates, or statistics were invented.
  The contact section points to Facebook search and a copy-my-message tool
  (nothing is sent from the page itself) until the association confirms its
  official page, email, and phone number — those should replace the
  placeholders.
- The FSL tool teaches fingerspelling (A–Z). It does not claim to teach full
  FSL signs; full signs should be taught by Deaf teachers in class.
- No backend, no analytics, no tracking.

## Deploy

Static site — no build step. Deploy the folder to Vercel as a static project
(Framework: Other, no build command, no output directory change).
