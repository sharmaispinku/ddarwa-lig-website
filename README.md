# DDA RWA LIG Narela — Community Website

Official community website for the Residents' Welfare Association (RWA) of **DDA LIG Flats, Pocket-4, Sector G7/G8, Narela, Delhi – 110040**.

The site is a fast, static, mobile-first, bilingual (English + हिन्दी) website built with [Astro](https://astro.build/) and deployed to GitHub Pages. It gives residents one place to find RWA notices, meeting minutes, committee information, emergency contacts, a residents' guide, a photo gallery, FAQs and a contact form.

> **Preview status — sample content**
> All notices, minutes, committee details and gallery images currently on the site are clearly marked **sample / placeholder** content. They exist to show the design and are **not** official RWA records. Preview builds are also hidden from search engines (`noindex, nofollow` and `robots.txt: Disallow: /`) until `SITE_LIVE=true` is set after RWA approval. See [ADMIN_GUIDE.md](ADMIN_GUIDE.md#launch-checklist).

## Documents

- [PROJECT_PLAN.md](PROJECT_PLAN.md) — full project plan (scope, phases, budget, roles, risks).
- [MAINTENANCE.md](MAINTENANCE.md) — step-by-step guide for non-coders: how to add notices, minutes, photos and update committee/contact details.
- [ADMIN_GUIDE.md](ADMIN_GUIDE.md) — technical administration: environment variables, GitHub Pages deployment, custom domain, form endpoint, analytics, search and troubleshooting.

## What's on the site

| Section | Path | What it does |
| --- | --- | --- |
| Home | `/` | Latest pinned/urgent notices, quick links, emergency strip, FAQ teaser |
| Notice board | `/notices/` | All notices with category filters and instant search; each notice has its own page and PDF link |
| Minutes archive | `/minutes/` | Meeting records grouped by year with agenda/minutes PDFs and attendance summary |
| Residents guide | `/residents/` | Everyday information for residents (draft until RWA approves) |
| Emergency contacts | `/residents/emergency-contacts/` | Public helplines with tap-to-call `tel:` links |
| Gallery | `/gallery/` | Filterable gallery with lightbox (currently illustrated placeholders) |
| Committee | `/committee/` | Role descriptions and responsibilities |
| About the RWA | `/about/` | Purpose of the RWA and the website project |
| FAQs | `/faq/` | Filterable, searchable questions and answers |
| Contact | `/contact/` | Contact cards, OpenStreetMap area view and message form (preview until an endpoint is configured) |
| Search | `/search/` | Site-wide full-text search powered by Pagefind (English + Hindi) |
| Privacy policy | `/privacy/` | Privacy note for the website |
| 404 | `/404.html` | Friendly not-found page |

## Tech stack

- **Astro 7** — static site generation, content collections, scoped CSS
- **Pagefind 1.6** — client-side full-text search (built after `astro build`)
- **@astrojs/sitemap** — sitemap generation (excludes `/search/` and `404.html`)
- **Self-hosted fonts** — Noto Sans and Noto Sans Devanagari variable fonts via Fontsource (no third-party font requests)
- **Custom CSS with design tokens** — no CSS framework; mobile-first responsive layout, light theme
- **Sharp** (dev only) — generates OG cover, favicons and app icons via `npm run brand`
- **GitHub Actions + GitHub Pages** — automatic build, type-check and deploy on every push to `main`

## Quick start

Requirements: **Node.js 22.23.4 or newer** (Node 24 is used in CI) and npm.

```bash
npm install
npm run dev        # local dev server at http://localhost:4321
npm run check      # Astro + TypeScript diagnostics
npm run build      # production build to dist/ + Pagefind search index
npm run preview    # preview the built site
```

### Environment variables

All variables are optional for local preview. Copy `.env.example` to `.env` to set them locally, or configure them as **repository variables** for GitHub Actions (see [ADMIN_GUIDE.md](ADMIN_GUIDE.md#environment-variables)).

| Variable | Default | Purpose |
| --- | --- | --- |
| `SITE_URL` | `https://sharmaispinku.github.io` in CI | Public origin (no trailing slash) used for canonical URLs, Open Graph and sitemap |
| `BASE_PATH` | `/` locally; `/ddarwa-lig-website/` in CI | Sub-path the site is served from. Use `/` with a custom domain |
| `SITE_LIVE` | `false` | When not `true`: `noindex, nofollow`, `robots.txt` disallows everything, preview banner shown |
| `PUBLIC_FORM_ENDPOINT` | empty | Form endpoint (e.g. Formspree). While empty the contact form shows a disabled preview state |
| `PUBLIC_GOATCOUNTER` | empty | GoatCounter count script URL for privacy-friendly analytics; empty disables analytics |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Astro dev server |
| `npm run build` | Build the static site into `dist/`, then index it with Pagefind |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Run `astro check` (TypeScript + Astro diagnostics) |
| `npm run sample:pdfs` | Regenerate the 16 clearly-watermarked sample PDFs in `public/notices/` and `public/minutes/` |
| `npm run sample:art` | Regenerate the 8 illustrated placeholder SVGs in `public/gallery/` |
| `npm run brand` | Regenerate `og-cover.png`, favicons and app icons from `scripts/make-brand-assets.mjs` |

## Project structure

```text
ddarwa-lig-website/
├─ .github/workflows/deploy.yml   # Build + deploy to GitHub Pages
├─ astro.config.mjs               # site/base, sitemap config
├─ public/
│  ├─ notices/                    # Notice PDFs (sample PDFs currently)
│  ├─ minutes/                    # Agenda + minutes PDFs (samples currently)
│  ├─ gallery/                    # Gallery images (placeholder SVGs currently)
│  ├─ favicon.svg, favicon-32.png, logo.svg, apple-touch-icon.png, icon-192.png, icon-512.png
│  ├─ og-cover.png, site.webmanifest, .nojekyll
├─ scripts/                       # Asset generators (PDFs, gallery art, brand images)
├─ src/
│  ├─ components/                 # Header, Footer, NoticeCard, MinuteCard, Icon, T, PageHero, …
│  ├─ content/
│  │  ├─ notices/*.md             # Notice content (Markdown + frontmatter)
│  │  └─ minutes/*.md             # Meeting records (Markdown + frontmatter)
│  ├─ content.config.ts           # Content collection schemas
│  ├─ data/                       # site.ts, contacts.ts, committee.ts, gallery.ts, faqs.ts
│  ├─ layouts/BaseLayout.astro    # Head/meta, JSON-LD, i18n, skip link, analytics hook
│  ├─ pages/                      # Routes (see table above) + robots.txt.ts
│  ├─ scripts/                    # Client-side TS: i18n, site, notices, faq, gallery, search, contact
│  └─ styles/                     # Design tokens + global CSS
├─ .env.example
├─ MAINTENANCE.md
├─ ADMIN_GUIDE.md
└─ PROJECT_PLAN.md
```

## Content and localization

- **Bilingual by design.** Every page renders English and Hindi text in the HTML; the header toggle switches visibility with `html[data-lang]` and remembers the choice in `localStorage` (`ddarwa-lang`). Hindi is the default for first-time visitors on Hindi-language browsers (`navigator.language` starting with `hi`).
- **Notices and minutes are Markdown files** with required English fields and optional Hindi fields (`titleHi`, `summaryHi`, …). If a Hindi field is missing, the English text is shown as fallback.
- **Sample flags.** `sample: true` on a notice or minutes file shows the sample-content badges and label. Set it to `false` (and flip `status: approved` on minutes) once the RWA confirms the content is official.
- **No fabricated official data.** Official contact details (`email`, `phone`, `office hours`) and committee names are intentionally left as “awaited” until the RWA provides and approves them.
- **Accessibility.** Skip link, landmark regions, logical heading order, visible focus rings, keyboard-operable menus/lightbox/FAQ, `aria-live` status messages for filters and search, reduced-motion support, and labelled form fields. Target: WCAG 2.1 AA.

## Deployment

Pushing to `main` (or running the workflow manually) triggers **Deploy to GitHub Pages** (`.github/workflows/deploy.yml`):

1. `npm ci` → `npm run check` → `npm run build` (Astro + Pagefind)
2. Uploads `dist/` as the Pages artifact
3. Deploys to the `github-pages` environment

Configuration is read from repository variables (`SITE_URL`, `BASE_PATH`, `SITE_LIVE`, `PUBLIC_FORM_ENDPOINT`, `PUBLIC_GOATCOUNTER`) with preview-safe defaults. Full setup, custom domain, launch checklist and troubleshooting are in [ADMIN_GUIDE.md](ADMIN_GUIDE.md).

## License and credits

- Icons are simple line icons inspired by [Lucide](https://lucide.dev/) (ISC licence).
- Fonts: Noto Sans and Noto Sans Devanagari (SIL Open Font License).
- Map: © OpenStreetMap contributors.
- All other content © Residents' Welfare Association, DDA LIG Flats, Pocket-4, Sector G7/G8, Narela, Delhi 110040 (once confirmed).

## Location

Pocket-4, Sector G7/G8, Narela, Delhi – 110040
