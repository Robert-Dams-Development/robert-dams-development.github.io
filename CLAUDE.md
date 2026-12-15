# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repo hosts **damsdevelopment.nl** — Robert's freelance/company site, deployed via GitHub Pages. There is no build system; changes go live by pushing to `main`. A `.nojekyll` file disables Jekyll processing.

- **Custom domain:** `damsdevelopment.nl` (primary; HTTPS enforced). `damsdevelopment.com` redirects via Squarespace registrar forwarding (301) to `https://damsdevelopment.nl`.
- **Default branch:** `main`.
- **GitHub Pages source:** `main` branch, root folder.

The **personal CV site** lives in a separate repo: [`Robert8034/Portfolio`](https://github.com/Robert8034/Portfolio) → served at `robertdams.com`. Do **not** add cross-links between the two sites.

## Development

No build tools or package managers. Preview locally by opening `index.html` in a browser. Deployment is automatic via GitHub Pages on push to `main`.

## Architecture

Plain HTML/CSS/JS, no libraries. Every page shares the same nav (brand, section links, NL/EN button, theme button, "Plan een kennismaking"), the same footer and the same two assets.

- **[index.html](index.html)** — Landing, calm and uncluttered on purpose (Apple-like). Order: hero (status line, H1, one sentence, CTA, Robert's name and title) → "Eerder bij" strip → services (`#diensten`, 2×2: AI in je bedrijf (blue), Procesautomatisering, Data & rapportage, Systemen koppelen) → projects (`#projecten`, 2×2 tiles linking to the case pages) → about (`#over`, photo, one paragraph, career list linking to the experience pages) → contact (`#contact`, Formspree form + info@damsdevelopment.nl) → footer.
- **[projecten/](projecten/)** — One case page per project: `magnetic-rapportage.html`, `ai-uitrol.html`, `koopbudget.html`, `st-ambrosius.html`. Layout: back link → eyebrow → H1 → status chip → visual → facts (`<dl>`) → story blocks → optional steps (Klaar/Gepland) → tools → blue CTA band → previous/next.
- **[experience/](experience/)** — One page per employer, linked from the career list: `unitedconsumers.html`, `pinkroccade.html`, `baxter.html`, `koma.html`, `alten.html`, `asml.html`. Same layout as the cases (Situatie → Opdracht → Aanpak → Resultaat).
- **[algemene-voorwaarden.html](algemene-voorwaarden.html)** — Terms, same layout.
- **[assets/site.css](assets/site.css)** — All styling. CSS custom properties; dark default (`#0b1220`), light via `[data-theme="light"]`. Palette "Nachtblauw": blue `#5b8cff`, mint `#7cf0c5`; fonts Geist + Geist Mono (Google Fonts). Illustrations are inline SVG using `.s-*` classes so they follow the theme.
- **[assets/script.js](assets/script.js)** — Language toggle (persisted under `localStorage["lang"]`), theme toggle (`localStorage["theme"]`, initial value set by an inline script in `<head>` to avoid a flash), scroll reveal, Formspree form.

## Conventions

**Bilingual system:** Every visible text element has `data-nl` and `data-en`, and the Dutch text is also inside the element (so the page works without JS and for search engines). `applyLanguage()` sets `textContent`, so an element with `data-nl` must not contain other markup: split mixed text into separate elements. Also supported: `data-nl-placeholder`/`data-en-placeholder`, `data-nl-label`/`data-en-label` (aria-label) and `data-nl-alt`/`data-en-alt`.

**Accessibility (keep):** body and muted text ≥ 4.5:1 in both themes (dark muted `#93a1b8`, light muted `#556079`); text on the blue button is dark (`#0b1220`) in dark mode because white on `#5b8cff` fails; form borders ≥ 3:1; `:focus-visible` outline; skip link; one `<main>`; targets ≥ 44px; `prefers-reduced-motion` turns off reveal and hover motion; headings use `clamp()`; grids drop to one column at 768px.

**Scroll animations:** `.reveal` starts hidden and gets `.visible` from an IntersectionObserver (once). The hero uses `@keyframes heroFadeIn`.

**Contact form:** Formspree (`https://formspree.io/f/xojkpdlp`), `fetch` + `preventDefault`, hidden `_subject` "New message from damsdevelopment.nl", honeypot `_gotcha`.

## Site goal & audience

Primary goal: an MKB owner (Brainport/Eindhoven, non-technical) books a call ("Plan een kennismaking"). They care about time saved, fewer errors and getting AI right, not about how things are built. Projects are the proof; the experience pages are the deeper proof for people who want to vet.

## Content rules (decided with Robert — do not undo)

- Copy sounds like a person, not like AI. Short sentences, no hype, no buzzwords.
- **Magnetic Innovations:** may be named, but no detail beyond what the case pages say. Never revenue, prices, quotes, targets, customer or staff names, portal URLs or other internal figures. Two separate projects: reporting and the AI rollout.
- **No shouting numbers.** No euro amounts or invented results anywhere. Statistics only with a named source.
- No FAQ. No pricing or day rates. No mention of Robert's working hours or week split. No "accountmanager" lines. No "cum laude".
- St. Ambrosius: Robert is a beekeeper and a member; he rebuilt their site as a member, not as a client job.
- koopbudget.nl: lead with the student-debt → maximum mortgage angle; it grew into more calculators afterwards. Don't mention tests.
- Hero subtitle under the name is "Software developer & AI expert".

## SEO surface

Every page has title, description, canonical, theme-color, robots, author, Open Graph, Twitter Card and JSON-LD (`ProfessionalService` on the landing, `BreadcrumbList` elsewhere). `robots.txt` and `sitemap.xml` reference `https://damsdevelopment.nl/`; update `<lastmod>` when a page changes meaningfully. [og-image-template.html](og-image-template.html) is the template for `assets/og-image.png` (not deployed); it still shows the old look and should be regenerated in the new style.

**Why no `hreflang`:** both languages live at the same URL with a JS toggle.

## Pending / nice-to-have

- Regenerate `assets/og-image.png` in the new style.
- Testimonial from Magnetic Innovations (Robert is asking).
- More detail on the UnitedConsumers page once Robert has settled in.
