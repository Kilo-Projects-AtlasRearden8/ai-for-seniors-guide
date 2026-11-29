# STATUS

## What was built

A beginner manual for seniors learning everyday AI and communication technology, published by **Asdale Dynamics, LLC** (founded by Dylan Asdale, registered nurse and AI author, Indiana, formed October 2026).

Scope: four plain-English, step-by-step guides plus a static HTML site. No accounts, no API keys, nothing to buy, no medical advice. Large-print friendly and printable. Kept scope small per the quality gate.

## Files built

- `idea.md` — STEP 0 idea record with VERDICT: BUILD
- `README.md` — project overview with a Usage section containing copy-paste commands; credits Asdale Dynamics, LLC
- `LICENSE` — MIT license, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — npm project with `test` script (`node --test`)
- `test/manual.test.js` — automated offline checks (9 tests, all passing)
- `docs/index.md` — table of contents and about page
- `docs/01-chatbots.md` — using an AI chatbot safely
- `docs/02-video-calls.md` — making video calls (FaceTime, WhatsApp, Google Meet, Zoom)
- `docs/03-photo-sharing.md` — sharing photos by text, email, WhatsApp, Google Photos, Facebook
- `docs/04-scams.md` — spotting and avoiding common scams
- `site/index.html`, `site/chatbots.html`, `site/video-calls.html`, `site/photo-sharing.html`, `site/scams.html` — static HTML site
- `site/assets/style.css` — large-print friendly stylesheet (20px base font, high contrast, print-friendly)
- `STATUS.md` — this file

## Verification results

- `npm test`: 9 tests, 0 failures
  - all five docs exist
  - docs contain 3,592 words total (requirement: 3,000+)
  - every local markdown link resolves to an existing file
  - all five HTML pages and the stylesheet exist
  - every internal HTML link resolves to an existing file
  - README has a `## Usage` section with copy-paste commands
  - README credits Asdale Dynamics, LLC
  - LICENSE contains the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`
  - no stubs, TODOs, or placeholder content anywhere
- Site opens offline in any browser by opening `site/index.html`
- Pages are printable (large-print friendly; print stylesheet hides navigation)

## Known gaps

- No screenshots of the chatbot, video-call, or photo-sharing interfaces (kept scope small; all steps are described in text)
- No search function on the static HTML site (five-page site navigated by the top menu)
- No multi-language translation (English only)
- This guide is educational only and never medical advice

## How to run it

Open the site: `open site/index.html` (macOS), `start site\index.html` (Windows), or `xdg-open site/index.html` (Linux). Or double-click `site/index.html`.

Run tests: `npm test`.

## Credit

Written by Dylan Asdale, founder of Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.
