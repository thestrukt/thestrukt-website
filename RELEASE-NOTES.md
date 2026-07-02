# STRUKT Website — Release Notes

## Version 1.0.0 — 1 July 2026

The first official public release of the STRUKT institutional website.

### Architecture
A static, multi-page website. Each page is a standalone HTML document for maximum crawlability and longevity. Shared chrome (masthead + footer) is injected by one small vanilla-JS file so the design is defined in a single place. Content lists (Frameworks, Publications, Community) render from plain-JS data files, so the institution's body of knowledge grows without any design or code changes.

### Technology stack
- HTML5 (one file per page) · CSS custom-property design tokens + a single component stylesheet · vanilla JavaScript (no framework, no build, no dependencies).
- Google Fonts: Newsreader, Source Serif 4, Schibsted Grotesk, Spline Sans Mono.
- Deployment: Vercel (clean URLs, immutable asset caching, security headers via `vercel.json`).

### Included pages
Home · Frameworks · Framework detail (DDOF-01) · Publications (institutional library, filterable) · Publication reading view (RP-14) · Academy · Certification · Community · About · 404.

### Key design decisions
- **Institution, not product.** The homepage opens with an industry-wide publication, not a product pitch; frameworks follow as the institution's response.
- **Information architecture by function:** Frameworks → Publications → Academy → Certification → Community → About (define → publish → teach → assure → grow → govern).
- **One vocabulary everywhere.** The five functions are described identically across Home, About and navigation.
- **Publications is the library.** "Standards" was deliberately retired; STRUKT does not position as a formal SDO. Types: Frameworks, Practice Guides, Reports, Research Papers, White Papers, Working Papers, Position Papers, Annual Reports.
- **Editorial restraint.** Hairline rules instead of cards/shadows; warm paper ground (never pure white); oxblood reserved for emphasis; generous Swiss-editorial spacing.
- **About as a one-minute read** — title page, one definition, the five functions as an index, a closing line.
- **Tightened top rhythm (Option B).** Inner pages open close under the navigation (48px top); the About title page was brought into rhythm (88/96px). No section hero imagery — a deliberate, restrained editorial choice.

### Known future enhancements
- **Governance page** for public-sector/institutional buyers (Advisory Board, Editorial Board, Frameworks Committee, Certification Authority) — deliberately deferred to keep About minimal.
- **CMS / SSG migration.** Lists are client-rendered from JS data; migrating to a static-site generator (Astro/Eleventy) or a headless CMS would pre-render them for marginal SEO gains. The data model in `/content` is already shaped for this.
- **Per-item publication pages.** `publication.html` and `framework.html` currently present the flagship items as canonical templates; wiring them to render any item by `?id=` from the data files is a small, planned step.
- **Search**, real PDF downloads, and a live certification register backend.
- **Commissioned photography** to replace the duotone placeholder treatment.

### Maintenance — Responsive QA & contact (1 July 2026)
- **Contact email** updated to **info@thestrukt.com** (footer and all contact references).
- **Responsive QA passed** across desktop (1440+), iPad Pro/Air/Mini (portrait & landscape), tablets, iPhone and Android (360–414). Verified at true device widths: no horizontal overflow at any breakpoint, navigation collapses to an accessible mobile menu at ≤904px, hero/two-column layouts stack, cards and listing rows reflow (3→2→1), and the footer collapses 4→2→1.
- **Touch targets** raised to the 44×44px minimum for the mobile menu button and filter chips.
- Breakpoints: 904px (tablet/menu) and 599px (single-column). Gutter scales 64→32→20px.

### Maintenance — Domain migration (2 July 2026)
- **Domain migrated** from `strukt.org` to `https://thestrukt.com` across the entire site: canonical tags, Open Graph URLs, Twitter Card image URLs, the Organization JSON-LD (`url` + `@id` base), `sitemap.xml` (all 7 URLs), and `robots.txt` (`Sitemap:` line).
- Canonicals and sitemap use the non-www apex `https://thestrukt.com` consistently. Verified **zero** remaining `strukt.org` references project-wide.
- Recommended DNS/host follow-ups (outside the repo): 301-redirect `strukt.org` → `thestrukt.com`, add both apex and `www` in Vercel with `www`→apex redirect, and re-submit the sitemap in Google Search Console under the new property.

### Notes
- Open via a local server, not `file://`, for local preview.
- All copy and names are representative pending final editorial sign-off.
