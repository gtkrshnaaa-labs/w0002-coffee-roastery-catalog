---
id: "003"
title: "Redesign website with an original non-template visual system"
type: "refactor"
status: "in-progress"
created_at: "2026-12-16"
updated_at: "2026-12-16"
---

# [Refactor] Redesign website with an original non-template visual system

## Description
Replace the shared design-stock template styling with a bespoke visual system for
w0002-coffee-roastery-catalog, including its own typography, layout rhythm, component shapes, navigation
treatment, catalog presentation, detail composition, bands, and overlay chrome.

## Acceptance Criteria
- [ ] Shared template stylesheets retired in favor of a single bespoke `src/styles/site.css`
- [ ] Typography pairing replaced with a distinct display and body family set
- [ ] Header, hero, cards, catalog, detail, journal, info, modal, and drawer all restyled
- [ ] Responsive layouts pass overflow checks at mobile, tablet, and desktop widths
- [ ] Playwright suite and axe accessibility checks pass
- [ ] Verification evidence regenerated at 100/100 revision 2

## Context / Notes
- Design direction: Roastery menu and order ticket: masthead ticker strip, double-rule header, square ticket buttons, menu-ledger catalog rows, receipt drawer, and arch-framed renders.
- Previous shared files removed: tokens.css, base.css, layout.css, catalog.css, detail.css, overlay.css, info.css
- Tests: `npx playwright test --config tests/playwright.config.js`
