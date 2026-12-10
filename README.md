# Deaf Association of Midsayap — Website

A modern, premium, accessible static website for the Deaf Association of
Midsayap, a nonprofit empowering the Deaf community in Midsayap, Cotabato,
Philippines.

## What is inside

- `index.html` — About, Programs, Learn FSL, Anniversary & Christmas Party (Dec 26, 2026: invitation video + details), Latest Update (Dec 9, 2026: New FSL Midsayap video + story), International Day of Persons with Disabilities (Dec 3, 2026: photo gallery), Sinugba Festival 2026 (Nov 20, 2026: photo gallery), Civic Parade — Opening Salvo (Nov 11, 2026: photo gallery), Deaf Awareness Week (Nov 10–16: poster + message), Community, Get Involved, FAQ, Contact
- `styles.css` — responsive design (desktop / tablet / mobile), green + gold branding from the official seal
- `app.js` — mobile menu, interactive FSL fingerspelling tool + alphabet, copy-my-message tool, lazy-load for the embedded videos (FSL + Christmas Party), photo galleries + shared lightbox, Deaf Awareness Week poster
- `christmas-video-part1.js` … `christmas-video-part3.js` — the 58s Christmas Party invitation video (Edward + Romar, in FSL), compressed to 480×480 / 1.9 MB and embedded as base64 in 3 part files (~900 KB each), same reason as the FSL video: the GitHub connector cannot push binary files, and one large push fails with HTTP 413. Loads only when the visitor taps Play.
- `civic-parade-photos.js` — the 6 Nov 11, 2026 Civic Parade photos (900px, ~140 KB each) embedded as data URIs, same reason as the logo: the GitHub connector cannot push binary files. The parade gallery shares the same lightbox as the other two galleries.
- `daw-poster.js` — the Deaf Awareness Week poster (900px, ~35 KB) embedded as a data URI, same reason as the logo: the GitHub connector cannot push binary files.
- `idpd-photos.js` — the 5 Dec 3, 2026 event photos (900px, ~120 KB each) embedded as data URIs, same reason as the logo: the GitHub connector cannot push binary files.
- `sinugba-photos.js` — the 6 Nov 20, 2026 Sinugba Festival photos (900px, ~130 KB each) embedded as data URIs, same reason. Both galleries share one lightbox (tap to view larger, arrows / Esc / backdrop to move or close).
- `logo.js` — the official logo embedded as a data URI (360px, ~65 KB) so the site has no external image dependency and loads fast
- `fsl-video-part1.js` … `fsl-video-part6.js` — the Dec 9, 2026 FSL Midsayap video (480×854, 61 s) embedded as base64, split into 6 text files of ~900 KB each because the GitHub upload rejects one 5.3 MB file (HTTP 413). Loaded in order, only when a visitor taps Play, so the page stays fast. The GitHub connector cannot push binary files, so the video travels as text in these files.
- `vercel.json` — clean URLs + security headers

## Updates

- **November 11, 2026 — Civic Parade, Opening Salvo.** A new section
  with 6 photos from the Civic Parade at the Midsayap Municipal Plaza
  (6:00 PM), joining the officers and members of the Deaf and PWD
  communities for the Sinugba Festival 2026 — 90th Founding Anniversary,
  Trade Fair and Food Park. Photos are embedded as data URIs in
  `civic-parade-photos.js` (900px, ~140 KB each) and open in the same
  shared lightbox as the other galleries.
- **November 10–16 — Deaf Awareness Week, “Beyond Silence.”** A new
  section with the official poster (fingerspelling D-E-A-F) and the message
  from the National Authority for Child Care (NACC): every child deserves
  to be heard, understood, and included. The poster is embedded as a data
  URI in `daw-poster.js` (900px, ~35 KB). No year is stated on the poster
  or in the message, so none is shown in the section.
- **November 20, 2026 — Sinugba Festival 2026, Pista sa Banwa.** A new
  section with 6 photos from the 90th Founding Anniversary celebration of
  the Municipality of Midsayap at the 2F Mega Market Activity Center.
  Theme: “Mula sa Pangarap, Tungo sa Mas Maunlad na Hinaharap.” Photos are
  embedded as data URIs in `sinugba-photos.js` (900px, ~130 KB each) and
  open in the same shared lightbox as the Dec 3 gallery.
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
- **December 26, 2026 — Anniversary & Christmas Party.** A new section
  at the top of the updates with the 58s FSL invitation video from
  Edward (sign name E-Eyesbro) and Romar, plus the full announcement:
  Saturday, December 26, 2026, 8:00 AM – 5:30 PM, Blue Palm Mountains
  Resort, Libungan. Registration: Non-Members ₱250, Members ₱300;
  Exchange Gift ₱100–₱200 per person. The video is compressed to
  480×480 / 1.9 MB and embedded as base64 in `christmas-video-part1..3.js`
  (~900 KB each); it loads only when the visitor taps Play. Note: the
  video itself says 8AM–5PM and its end card says 8:30AM–5:30PM, while
  the written announcement says 8:00 AM – 5:30 PM — the site uses the
  written announcement.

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
