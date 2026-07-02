# STRUKT — Website

**Clarity for the built environment.**
The institutional website for STRUKT — an independent institution advancing the practice of Digital Delivery.

This is a **static, dependency-free website**. No build step, no framework, no package install required. It is engineered for long-term maintainability and one-click deployment to Vercel (or any static host).

---

## Quick start

```bash
# any static server works; with Node installed:
npx serve .
# then open the printed http://localhost:3000
```

> Open via a local server (not `file://`) so absolute `/assets` paths resolve. Any static server is fine.

## Deployment (Vercel)

1. Push this folder to a GitHub repository.
2. In Vercel: **New Project → Import** the repo.
3. Framework preset: **Other**. Build command: *(none)*. Output directory: **/** (root).
4. Deploy. `vercel.json` already sets clean URLs, asset caching and security headers.

No environment variables are required.

## Technology

- **HTML5** — one file per page (SEO-friendly, crawlable, no client routing).
- **CSS** — two files: `tokens.css` (design tokens) + `main.css` (layout & components). No preprocessor.
- **JavaScript** — one small vanilla file (`assets/js/site.js`) that injects the shared header/footer and renders the data-driven lists. No dependencies.
- **Content** — plain JS data files under `/content`. Editors add Frameworks/Publications/Community items here without touching design. See **CONTENT-GUIDE.md**.

## Project structure

```
strukt-website/
├── index.html              Home
├── frameworks.html         Frameworks catalogue
├── framework.html          Framework detail (DDOF-01)
├── publications.html       Institutional library (filterable)
├── publication.html        Publication / reading view (RP-14)
├── academy.html            Academy — programmes & pathway
├── certification.html      Certification — levels, seal, register
├── community.html          Community — events, network, news
├── about.html              About — the institution
├── 404.html                Not-found page
├── assets/
│   ├── css/{tokens,main}.css
│   ├── js/site.js          Header/footer chrome + list rendering
│   └── icons/              Favicons & app icons (the reversed-K emblem)
├── content/
│   ├── publications.js     ← add publications here
│   ├── frameworks.js       ← add frameworks here
│   └── community.js        ← add events & news here
├── favicon.ico
├── site.webmanifest
├── sitemap.xml  robots.txt
├── vercel.json  package.json  .gitignore
├── README.md  RELEASE-NOTES.md  CONTENT-GUIDE.md
```

## Design system

Colour, type, spacing, motion and layout are defined as CSS custom properties in `assets/css/tokens.css` — the single source of truth. Components in `main.css` consume those tokens; never hard-code a colour or size. The full rationale lives in the STRUKT Design System document (Vol.03) and Brand Book (Vol.04).

- **Ink** `#17181A` · **Paper** `#F3F1EA` · **Oxblood** `#7E2B26` (emphasis only)
- **Newsreader** (display) · **Source Serif 4** (body) · **Schibsted Grotesk** (UI) · **Spline Sans Mono** (metadata)

## Accessibility

WCAG 2.1 AA baseline: semantic landmarks, one `<h1>` per page, visible `:focus-visible` outlines, 44px minimum targets, colour never the sole carrier of meaning. Verify with Lighthouse / axe before each release.

## Licence

© 2026 STRUKT. All rights reserved. Fonts are open-source (SIL OFL) and loaded from Google Fonts.
