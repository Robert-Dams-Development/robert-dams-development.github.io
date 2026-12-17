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

Plain HTML/CSS/JS, no libraries. The design is "het werkschrift": a light notebook look with hand-drawn ink sketches. Every page shares the same nav (brand, section links, NL/EN button, "Plan een kennismaking"), the same footer and the same two assets. There is no dark theme.

- **[index.html](index.html)** — Landing. Order: hero (H1 "Wat je elke week overtypt, kan ook vanzelf.", lead, CTA, tilted photo with Robert's name, title and the handwritten note "Dit ben ik. Uit Veldhoven." plus a drawn bee) → strip with former employers and live thumbnails of koopbudget.nl and bijenberkt.nl → services (`#diensten`) → projects (`#projecten`, four ink sketches with text; the reporting project holds the "Probeer het zelf" order check on sample data) → about (`#over`, short text and career list linking to the experience pages) → contact (`#contact`, Formspree form + info@damsdevelopment.nl) → footer.
- **[projecten/](projecten/)** — One case page per project: `magnetic-rapportage.html`, `ai-uitrol.html`, `koopbudget.html`, `st-ambrosius.html`. Layout: back link → eyebrow → H1 → handwritten status note → sketch on a sheet (plus a real screenshot where there is one) next to the facts (`<dl>`) → story blocks → optional steps (Klaar/Gepland) → tools → CTA band → previous/next.
- **[experience/](experience/)** — One page per employer, linked from the career list: `unitedconsumers.html`, `pinkroccade.html`, `baxter.html`, `koma.html`, `alten.html`, `asml.html`. Same layout without the sketch.
- **[algemene-voorwaarden.html](algemene-voorwaarden.html)** — Terms, same chrome.
- **[assets/site.css](assets/site.css)** — All styling. Paper `#fbfbf8`, band `#f0f0ea`, ink `#17191c`, soft text `#50565c`, red `#bf2d17` (hover `#9c2210`). Fonts are self-hosted in `assets/fonts/`: Bricolage Grotesque (body text, the brand and every H1), Newsreader (all other headings, `h2`/`h3` that are not `.eyebrow`) and Mynerve (handwriting, only for short notes). Sketches are inline SVG paths (`.ink`, `.red`, `.lbl` text) inside `<g class="strokes" filter="url(#wobble)">`; each page carries the `#wobble` filter right after `<body>`.
- **[assets/script.js](assets/script.js)** — Language toggle (persisted under `localStorage["lang"]`), sketches that draw themselves when scrolled into view (on case pages the top sketch draws on load), the hero note that writes itself followed by the bee's flight, the order check, and the Formspree form.

## Conventions

**Bilingual system:** Every visible text element has `data-nl` and `data-en`, and the Dutch text is also inside the element (so the page works without JS and for search engines). The language toggle sets `textContent`, so an element with `data-nl` must not contain other markup: split mixed text into separate elements. Also supported: `data-nl-placeholder`/`data-en-placeholder`, `data-nl-label`/`data-en-label` (aria-label) and `data-nl-alt`/`data-en-alt`. SVG `<text>` labels in sketches use the same attributes.

**Accessibility (keep):** body and soft text ≥ 4.5:1 (red on the band is the tightest pair, about 5.1:1); `:focus-visible` outline; skip link; one `<main>`; targets ≥ 44px; `prefers-reduced-motion` shows every sketch, the note and the bee finished, with no animation; headings use `clamp()`; layouts drop to one column at 768px; nothing may stick out past the screen down to 320px wide.

**Animations:** everything is visible by default and only animated when JS runs (`html.js` is set by an inline script in `<head>`). Pages link `site.css` and `script.js` with `?v=` plus a hash of the file, so browsers never mix a new page with an old cached script: update the version whenever either file changes. The hero note and the bee are hidden until the script starts them; a 6-second fallback shows them anyway.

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
- Personal touch stays small: Veldhoven and the bee in the hero note. No list of hobbies, no "Vrijdagmiddag" block.

## SEO surface

Every page has title, description, canonical, theme-color, robots, author, Open Graph, Twitter Card and JSON-LD (`ProfessionalService` on the landing, `BreadcrumbList` elsewhere). `robots.txt` and `sitemap.xml` reference `https://damsdevelopment.nl/`; update `<lastmod>` when a page changes meaningfully. [og-image-template.html](og-image-template.html) is the template for `assets/og-image.png` (not deployed); regenerate the PNG whenever the template changes.

**Why no `hreflang`:** both languages live at the same URL with a JS toggle.

## Pending / nice-to-have

- Testimonial from Magnetic Innovations (Robert is asking).
- More detail on the UnitedConsumers page once Robert has settled in.
