# STRUKT — Content Management Guide

This site is built so that **adding content never requires touching the design or the page layouts.** Everything you publish lives in three plain-text data files under `/content`. Edit the file, commit, and the site updates on the next deploy.

You do **not** need to know HTML or CSS to do any of this. You only edit lists of entries that look like the examples below.

---

## 1. Add a Publication (or Report, Practice Guide, White Paper, etc.)

Open **`content/publications.js`**. Each publication is one block between `{ }`. Copy an existing block, paste it at the **top** of the list (newest first), and edit the values:

```js
{ code:"RP-15", type:"Research Papers", title:"Your title here", sub:"Optional one-line subtitle", date:"08.26", href:"publication.html?id=rp-15" },
```

- **code** — the catalogue code shown on the left (e.g. `RP-15`, `WP-23`, `PG-08`).
- **type** — must be **exactly** one of the categories below (this is what the filter chips use):
  `Frameworks` · `Practice Guides` · `Reports` · `Research Papers` · `White Papers` · `Working Papers` · `Position Papers` · `Annual Reports`
- **title** — the headline.
- **sub** — optional supporting line; use `""` for none.
- **date** — `MM.YY`.
- **href** — where it links. Use `publication.html?id=...` for a reading-view item, or a PDF path.

> Keep the comma at the end of every line except the last one in the list. That is the only rule that matters.

To **add a new category**, add its name to the `window.STRUKT_PUBLICATIONS_TYPES` array at the top of the same file; a new filter chip appears automatically.

---

## 2. Add a Framework

Open **`content/frameworks.js`** and add a block:

```js
{ code:"NEWF-05", edition:"EDITION 1", title:"Framework name", desc:"One sentence on what it does.", href:"framework.html?id=newf-05", featured:true },
```

- **featured: true** also shows it in the three-up band on the homepage. Use `false` to list it only on the Frameworks page.

---

## 3. Add a Community event or news item

Open **`content/community.js`**.

Events (top of the Community page):
```js
{ date:"15 DEC", title:"Event name", sub:"Detail · location", kind:"ROUNDTABLE" },
```

News & announcements (bottom of the Community page):
```js
{ title:"Announcement headline", kind:"PARTNERSHIP", date:"07.26" },
```

`kind` is a short uppercase label (e.g. `WEBINAR`, `EVENT`, `SPEAKING`, `ANNOUNCEMENT`).

---

## 4. Edit page wording

Headlines and body copy on the standalone pages (Home, About, Academy, Certification, etc.) live directly in their `.html` files as plain text. Find the sentence and change it. Do not change anything inside `< >` tags or `class="..."` — only the words between them.

## 5. Change the header, footer, or navigation

All of it is defined once in **`assets/js/site.js`** (the `NAV` list near the top, and the `header()` / `footer()` functions). Edit there and every page updates.

## 6. Change a colour, font or spacing value

Edit **`assets/css/tokens.css`**. Every colour and size on the site references a token there, so one change propagates everywhere. Do not hard-code values into pages.

---

## What NOT to do

- Don't add new colours, fonts, cards, icons or marketing sections — the design system is fixed at v1.0.
- Don't paste content from Word with smart quotes into the `.js` data files; use straight quotes `"`.
- Don't remove the commas, braces, or the `window.STRUKT_*` lines in the data files.

When in doubt, copy an existing entry and change only the words. If a list ever disappears, you most likely deleted a comma or a brace — undo your last change.
