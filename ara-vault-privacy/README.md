# ARA Vault — Privacy Policy (React + Vite + Tailwind)

A standalone privacy‑policy page for ARA Vault, built with React 18, Vite, and
Tailwind CSS. Content comes from the ARA Vault privacy policy document.

## 1. Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
```

Node 18+ recommended. No other setup is needed — Tailwind and PostCSS are
already wired up.

## 2. Where each piece of code lives

```
ara-vault-privacy/
├─ index.html                     Loads Poppins from Google Fonts, sets the page <title>
├─ tailwind.config.js             Design tokens: colors, font family, shadows, content width
├─ postcss.config.js              Wires Tailwind + Autoprefixer into the build
├─ vite.config.js                 Vite + React plugin, no custom settings needed
├─ src/
│  ├─ main.jsx                    React entry point, mounts <App /> into #root
│  ├─ index.css                   Tailwind layers + small global rules (smooth scroll, focus ring)
│  ├─ App.jsx                     Page layout: Header → Hero → (TOC + content) → Footer
│  ├─ content/
│  │  └─ policyData.js            All 16 policy sections as data (title, body, lists, contact info)
│  └─ components/
│     ├─ Header.jsx               Sticky top nav with the ARA Vault mark
│     ├─ Hero.jsx                 Dark navy intro band with title + "last updated" pill
│     ├─ TableOfContents.jsx      Sticky left sidebar, one link per section, active on scroll via #anchors
│     ├─ PolicySection.jsx        Renders a single numbered section (intro, paragraphs, bullet lists,
│     │                            sub‑sections, info/warning callouts) — used for sections 1–15
│     ├─ ContactSection.jsx       Card layout for section 16 (company, address, phone, email, website)
│     └─ Footer.jsx               Bottom bar with logo, copyright, and quick links
```

**To edit the legal copy**, change `src/content/policyData.js` only — every
component reads from that file, so wording, list items, and the contact
details all update from one place.

**To change section order or add a section**, add an object to the
`sections` array in `policyData.js` with a unique `id`, a two‑digit `number`,
a `title`, and either `body` (array of paragraphs), `list` (array of
strings), or `subsections` (array of `{ heading, body, list, callout,
warning }`). `App.jsx` renders it automatically and it appears in the TOC.

## 3. Design tokens (set in `tailwind.config.js`)

| Token | Value | Used for |
|---|---|---|
| `navy-900` | `#0B1B3F` | Header/hero background, headings, footer mark |
| `brand-500` (DEFAULT) | `#2A50D8` | Primary blue — buttons, links, active TOC state |
| `brand-50 / 100 / 200` | `#EEF3FF` / `#DCE7FF` / `#B4C9FF` | Info callouts, hero glow, subtle chips |
| `ink-900 / 700 / 500 / 400` | `#101A33` → `#8791B3` | Body text, muted text, labels |
| `mist-50 / 100 / 200` | `#F6F8FE` → `#E3E9F7` | Page background, borders, card seams |

**Font:** [Poppins](https://fonts.google.com/specimen/Poppins) (weights 400,
500, 600, 700, 800), loaded via Google Fonts in `index.html` and set as the
single `font-sans` family in `tailwind.config.js`. Headings use 600–700,
body copy uses 400–500 — one type family throughout, hierarchy comes from
weight and size rather than mixing typefaces.

**Layout:** a centered `max-w-content` (1180px) column, a dark hero band,
then a two‑column reading layout below 768px collapses to a single column —
a sticky table of contents on the left (desktop only) and the numbered
policy sections inside one white card on the right, matching the
docs/legal‑page convention of the reference site (sticky in‑page nav +
numbered sections + a blue/navy brand palette).

## 4. Notes

- All copy is adapted from the ARA Vault privacy policy you provided; the
  "last updated" date and contact details live at the top of
  `policyData.js` (`meta`) and in the `contact-us` section entry.
- The page is a single route (no router) since it's one document — add
  `react-router-dom` if you plan to fold this into a larger marketing site.
