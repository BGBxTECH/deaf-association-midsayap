# Deaf Association of Midsayap — Website

A modern, premium, accessible static website for the Deaf Association of
Midsayap, a nonprofit empowering the Deaf community in Midsayap, Cotabato,
Philippines.

## What is inside

- `index.html` — About, Programs, Learn FSL, Latest Update (Dec 9, 2026: New FSL Midsayap video + story), International Day of Persons with Disabilities (Dec 3, 2026: photo gallery), Community, Get Involved, FAQ, Contact
- `styles.css` — responsive design (desktop / tablet / mobile), green + gold branding from the official seal
- `app.js` — mobile menu, interactive FSL fingerspelling tool + alphabet, copy-my-message tool, lazy-load for the update video, photo gallery + lightbox
- `idpd-photos.js` — the 5 Dec 3, 2026 event photos (900px, ~120 KB each) embedded as data URIs, same reason as the logo: the GitHub connector cannot push binary files.
- `logo.js` — the official logo embedded as a data URI (360px, ~65 KB) so the site has no external image dependency and loads fast
- `fsl-video-part1.js` … `fsl-video-part6.js` — the Dec 9, 2026 FSL Midsayap video (480×854, 61 s) embedded as base64, split into 6 text files of ~900 KB each because the GitHub upload rejects one 5.3 MB file (HTTP 413). Loaded in order, only when a visitor taps Play, so the page stays fast. The GitHub connector cannot push binary files, so the video travels as text in these files.
- `vercel.json` — clean URLs + security headers

## Updates

- **December 3, 2026 — International Day of Persons with Disabilities.**
  A new section with 5 photos from the celebration at the Mega Market
  Event Center, Midsayap, with the Municipality of Midsayap — Municipal
  Social Welfare and Development Office. Photos open in a lightbox (tap
  to view larger, arrows / swipe keys to move between photos). Photos are
  embedded as data URIs in `idpd-photos.js` (900px, ~120 KB each).
- **December 9, 2026 — New FSL: Midsayap, “Wearing a Hat on Head.”** A new
  section with the 61-second FSL video and the three origins of the name
  Midsayap: the shape of the land, the Maguindanaon grammar, and the legend
  of the Kadsayap dance. Credit: Adviser Ruby Grace. The video poster is a
  still from the video, embedded as a data URI in `index.html`.
- **December 10, 2026** — the top accessibility toolbar (A− / A+ / high
  contrast / reduce motion) was removed at the association’s request.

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
