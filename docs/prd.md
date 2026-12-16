# Product Requirements Document: Ember & Oak Coffee Roasters

- Repository: `w0002-coffee-roastery-catalog`
- Concept: Coffee roastery catalog
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Soft sage editorial

## 1. Product Summary
Ember & Oak is a design stock catalog for a small-batch coffee roastery. It presents roasted beans as a structured catalog, pairs each bean with brew guidance, and adds editorial journal notes plus a practical visit page. The site is static, dependency-free at runtime, and designed to be opened directly from disk.

## 2. Goals
- Present beans with clear origin, roast level, process, and tasting notes.
- Give visitors a fast path from catalog browsing to a focused bean detail page.
- Provide repeatable brew guides that make the catalog useful after purchase.
- Establish a reusable visual system for a warm, editorial roastery brand.

## 3. Non-Goals
- No real checkout, payments, or account system in the first build.
- No live inventory synchronization or backend API.
- No coffee subscription management or roast scheduling.

## 4. Target Audience
Home brewers, local cafe regulars, and gift shoppers who want a short, trustworthy menu of beans without e-commerce noise.

## 5. Brand and Visual Direction
Soft sage editorial theme with a warm bone canvas, hairline neutral borders, Fraunces display headings, DM Sans body copy, and an obsidian primary button. Tone is calm, precise, and craft-focused.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with hero, featured beans, brew note preview, and visit call to action |
| `pages/beans.html` | Bean catalog with search, roast filters, and tasting tray |
| `pages/beans/<slug>.html` | Bean detail with origin, roast profile, tasting notes, and brew recipe |
| `pages/brewing.html` | Brew guide index with ratio and timing notes |
| `pages/journal.html` | Roastery journal index and article previews |
| `pages/visit.html` | Hours, address, counter notes, and visit planning |

## 7. Content Model
- Bean: name, slug, origin, roast level, process, tasting notes, price, brew recommendation, image.
- Brew guide: title, method, ratio, water temperature, time, steps, related bean.
- Journal post: title, slug, category, date, read time, excerpt, body, related bean.

## 8. MVP Features
- Responsive home page with three featured beans and journal preview.
- Bean catalog with live search, roast level filters, and empty state reset.
- Bean detail pages with composition blocks and brew recipe.
- Tasting tray drawer with localStorage persistence and checkout toast.
- Favorites toggle stored locally across reloads.

## 9. Future Features
- Roast calendar and seasonal release notes.
- Print-friendly brew cards.
- Grind size guide and interactive ratio calculator.

## 10. Interaction and State
- Storage keys: `ember-oak-tray`, `ember-oak-favorites`.
- Search filters by bean name, origin, and tasting notes.
- Dialogs trap focus, close on Escape, and restore focus to the trigger.

## 11. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, and aria-live status messages.
- Product imagery should stay under 250KB total with intrinsic dimensions.
- Automated axe checks and Playwright route coverage are required once implementation starts.

## 12. Technical Constraints
- Static HTML, modular CSS, classic deferred JavaScript through the `window.EmberOakApp` namespace.
- Must render from `file://` without a build step.
- Ships with unprivileged nginx container and 50% host-budget shell orchestration.

## 13. Scaffold Status
The repository currently contains this PRD, the shared static shell, themed tokens, route placeholders, Docker deployment files, and lifecycle shell scripts. Content, data models, interactions, and automated tests follow in later tasks.

## 14. Implementation Status
All PRD routes, data models, interactions, Three.js item renders, automated Playwright checks, and verification evidence are implemented in v1.
