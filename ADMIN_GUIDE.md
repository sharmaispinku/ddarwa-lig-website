# Administration Guide — Technical Operations

For the **web admin / volunteer developer** who maintains the code, GitHub repository, deployment, integrations and launch. For day-to-day content edits by non-coders, see [MAINTENANCE.md](MAINTENANCE.md).

## Contents

1. [Architecture at a glance](#1-architecture-at-a-glance)
2. [Environment variables](#2-environment-variables)
3. [Local development](#3-local-development)
4. [GitHub Pages setup](#4-github-pages-setup)
5. [Custom domain and DNS](#5-custom-domain-and-dns)
6. [Contact form (Formspree)](#6-contact-form-formspree)
7. [Privacy-friendly analytics (GoatCounter)](#7-privacy-friendly-analytics-goatcounter)
8. [Search (Pagefind)](#8-search-pagefind)
9. [SEO and preview protection](#9-seo-and-preview-protection)
10. [Accessibility and performance notes](#10-accessibility-and-performance-notes)
11. [Launch checklist](#11-launch-checklist)
12. [Maintenance schedule](#12-maintenance-schedule)
13. [Troubleshooting](#13-troubleshooting)
14. [Rollback and recovery](#14-rollback-and-recovery)

---

## 1. Architecture at a glance

| Layer | Choice |
| --- | --- |
| Framework | Astro 7 (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`) |
| Content | Markdown content collections for notices and minutes; TypeScript data files for gallery, contacts, committee, FAQs and site constants |
| Styling | Hand-written CSS in `src/styles/global.css` plus scoped component/page styles; design tokens; mobile-first |
| Interactivity | Small vanilla TypeScript modules in `src/scripts/` bundled by Astro; no client framework |
| Bilingual | Server-rendered `.lang-en` / `.lang-hi` spans toggled by `html[data-lang]`; preference saved in `localStorage` key `ddarwa-lang`; `ddarwa:langchange` custom event re-renders dynamic UIs |
| Search | Pagefind 1.6, indexed at build time (`pagefind --site dist`), loaded client-side from `dist/pagefind/` |
| Fonts | Self-hosted via `@fontsource-variable/noto-sans` and `@fontsource-variable/noto-sans-devanagari` (no external font CDN) |
| Hosting | GitHub Pages (Actions artifact deployment) — free, HTTPS, no server |
| CI/CD | `.github/workflows/deploy.yml` on push to `main` and manual dispatch |

Key files for configuration:

- `astro.config.mjs` — `site`, `base`, sitemap (filters out `/search/` and `/404.html`)
- `src/data/site.ts` — site constants, address, map, `isLive`, `formEndpoint`, `goatcounter`
- `src/layouts/BaseLayout.astro` — meta/robots/canonical/OG/JSON-LD, skip link, analytics, `data-pagefind-body`
- `src/pages/robots.txt.ts` — generates `robots.txt` at build time
- `src/content.config.ts` — Zod schemas for `notices` and `minutes` collections
- `.github/workflows/deploy.yml` — CI build + deploy

---

## 2. Environment variables

Variables are read at **build time** (static site). Change them and rebuild/redeploy for them to take effect.

| Variable | Used by | Default | Notes |
| --- | --- | --- | --- |
| `SITE_URL` | `astro.config.mjs`, `BaseLayout`, `robots.txt.ts` | workflow: `https://sharmaispinku.github.io`; local: same | Origin only, no trailing slash. Used for canonical/OG URLs, JSON-LD, sitemap, `robots.txt` sitemap line |
| `BASE_PATH` | `astro.config.mjs` | workflow: `/ddarwa-lig-website/`; local: `/` | Sub-path for GitHub Pages project sites. Use `/` for a custom domain or root Pages site. Trailing slash is normalised |
| `SITE_LIVE` | `src/data/site.ts` (`isLive`) | `false` | `true` only after RWA approval. Controls robots meta, `robots.txt`, sitemap link, preview banner, analytics loading, Pagefind indexing of pages |
| `PUBLIC_FORM_ENDPOINT` | `src/data/site.ts` → `contact.astro` | empty | When empty, the contact page renders a **disabled preview form** with an explanatory notice. When set, the live form posts to this URL |
| `PUBLIC_GOATCOUNTER` | `src/data/site.ts` → `BaseLayout.astro` | empty | GoatCounter `count.js` URL. Loaded only when `SITE_LIVE=true` and the value is non-empty |

`PUBLIC_*` variables are inlined into client code by Astro; never put secrets in them. Formspree/GoatCounter endpoints are public identifiers.

### Setting variables in GitHub

1. Repository → **Settings** → **Secrets and variables** → **Actions** → **Variables** tab.
2. Click **New repository variable** for each: `SITE_URL`, `BASE_PATH`, `SITE_LIVE`, `PUBLIC_FORM_ENDPOINT`, `PUBLIC_GOATCOUNTER`.
3. Re-run the workflow (Actions → Deploy to GitHub Pages → Run workflow) or push a commit.

The workflow uses `vars.X || 'default'` for `SITE_URL`, `BASE_PATH` and `SITE_LIVE`, so the site deploys safely as a preview even before any variables are created. For `PUBLIC_FORM_ENDPOINT` and `PUBLIC_GOATCOUNTER`, an unset variable is an empty string (features disabled).

### Local usage (PowerShell)

`.env` is read by Vite/Astro for `PUBLIC_*` variables, but `astro.config.mjs`, `src/data/site.ts` and `robots.txt.ts` read `process.env` directly, so set all five in the shell before building a production-like preview:

```powershell
$env:BASE_PATH='/ddarwa-lig-website/'
$env:SITE_URL='https://sharmaispinku.github.io'
$env:SITE_LIVE='false'
npm run check
npm run build
npx astro preview --host 127.0.0.1 --port 4321
# → http://127.0.0.1:4321/ddarwa-lig-website/
```

`npm run dev` serves at `http://localhost:4321/` (base `/`), which is fine for day-to-day editing.

---

## 3. Local development

- **Node:** `>=22.23.4` (CI uses Node 24). npm with the committed `package-lock.json`.
- **Install:** `npm ci` (or `npm install` when updating dependencies).
- **Useful commands:**

```bash
npm run dev          # dev server, HMR
npm run check        # astro check — TypeScript + Astro diagnostics; must be 0 errors
npm run build        # astro build + pagefind --site dist
npm run preview      # serves dist/ with the configured base path
npm run sample:pdfs  # regenerate sample notice/minute PDFs
npm run sample:art   # regenerate gallery placeholder SVGs
npm run brand        # regenerate og-cover.png, favicons and app icons (uses sharp)
```

> **Search in dev:** Pagefind only indexes the production build. `npm run dev` loads Pagefind from `dist/pagefind/` if it exists, so run `npm run build` at least once to use `/search/` locally. If the index is missing the search page shows its "search unavailable" callout.

### Asset generators

- `scripts/make-sample-pdfs.mjs` writes 10 sample notice PDFs to `public/notices/` and 3 sample agenda + 3 sample minutes PDFs to `public/minutes/`. Every page is watermarked as a sample. Outputs are committed so CI does not need to regenerate them.
- `scripts/make-gallery-art.mjs` writes the 8 illustrated placeholder SVGs in `public/gallery/`.
- `scripts/make-brand-assets.mjs` draws the brand mark with Sharp and writes `public/og-cover.png` (1200×630), `favicon-32.png`, `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png`. `public/favicon.svg` and `public/logo.svg` are hand-maintained.

These generators are development aids; normal content changes should not need them.

---

## 4. GitHub Pages setup

Repository: `sharmaispinku/ddarwa-lig-website` (public).

### One-time setup

1. **Enable Pages with Actions as the source:**
   - UI: **Settings** → **Pages** → **Build and deployment** → **Source: GitHub Actions**.
   - Or via CLI (once the workflow file exists on the default branch):

     ```bash
     gh api -X POST repos/sharmaispinku/ddarwa-lig-website/pages -f build_type=workflow
     # if Pages already exists:
     gh api -X PUT repos/sharmaispinku/ddarwa-lig-website/pages -f build_type=workflow
     ```

2. **Check workflow permissions:** Settings → Actions → General → Workflow permissions should allow **Read and write permissions** (or at least allow the workflow's declared `pages: write` and `id-token: write`). The workflow declares:

   ```yaml
   permissions:
     contents: read
     pages: write
     id-token: write
   ```

3. **Environment:** the deploy job targets the `github-pages` environment, which GitHub creates automatically. If you add protection rules to it, allow `main` deployments and don't require manual approval for routine content updates unless the RWA wants that control.

4. **Repository variables:** leave unset for the default preview deployment at `https://sharmaispinku.github.io/ddarwa-lig-website/`, or set them as described in [section 2](#2-environment-variables).

### Workflow behaviour

`.github/workflows/deploy.yml`:

- Triggers: push to `main`; manual `workflow_dispatch`.
- Concurrency group `pages` with `cancel-in-progress: true` — only the latest deployment runs.
- Job **build**: checkout → setup Node 24 with npm cache → `npm ci` → `npm run check` → `npm run build` → `actions/configure-pages@v5` → `actions/upload-pages-artifact@v3` (`dist`) .
- Job **deploy**: `actions/deploy-pages@v4` against the `github-pages` environment.
- Total runtime: a couple of minutes.

If a run fails during `npm run check` or `npm run build`, nothing is deployed and the previous live version stays in place.

### Project site vs user site vs custom domain

| Scenario | `SITE_URL` | `BASE_PATH` | URL |
| --- | --- | --- | --- |
| Default project site (preview) | `https://sharmaispinku.github.io` | `/ddarwa-lig-website/` | `https://sharmaispinku.github.io/ddarwa-lig-website/` |
| Custom domain | `https://ddarwanarela.org.in` (example) | `/` | `https://ddarwanarela.org.in/` |
| Renamed repository | `https://<owner>.github.io` | `/<new-repo-name>/` | `https://<owner>.github.io/<new-repo-name>/` |

`src/lib/url.ts` and `src/lib/format.ts` prefix internal links and assets with `BASE_PATH`; `public/` files are referenced with `url('path')` so they resolve correctly under the base path.

---

## 5. Custom domain and DNS

Do this only when the RWA has decided on a domain and has access to its DNS.

1. In the repository: **Settings** → **Pages** → **Custom domain**, enter the domain (e.g. `www.ddarwanarela.org.in` or the apex `ddarwanarela.org.in`) and save. GitHub writes a `CNAME` file / Pages configuration.
2. At the DNS provider:
   - **Apex domain** (`ddarwanarela.org.in`): four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (and optionally `AAAA` records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`).
   - **`www` subdomain:** `CNAME` record to `sharmaispinku.github.io`.
3. Wait for DNS to propagate, then tick **Enforce HTTPS** in Pages settings (the certificate is provisioned automatically).
4. Set repository variables: `SITE_URL=https://your-domain` (no trailing slash) and `BASE_PATH=/`.
5. Update the canonical domain in `public/robots.txt`? Not needed — `robots.txt` is generated from `SITE_URL`. `public/site.webmanifest` uses relative paths and needs no change. Review `src/data/site.ts` and `src/pages/privacy.astro` for any hard-coded references.
6. Re-run the workflow and verify canonical URLs, sitemap, OG URLs and the search index all use the new domain.

If you later move away from a custom domain, delete the custom domain in Pages settings, reset `SITE_URL`/`BASE_PATH` and redeploy.

---

## 6. Contact form (Formspree)

Without an endpoint the contact page shows the form in a disabled **preview state** (fieldset disabled, submit disabled, explanatory callout) and no data is sent anywhere. This is intentional until the RWA approves a recipient inbox.

**To activate with Formspree:**

1. Create an account at [formspree.io](https://formspree.io) using the RWA's official inbox.
2. Create a new form (e.g. "Website contact form"); copy its endpoint `https://formspree.io/f/<form-id>`.
3. Configure the form's recipient email and spam protection (Formspree reCAPTCHA or honeypot). Free tier has a monthly submission limit.
4. Add repository variable `PUBLIC_FORM_ENDPOINT=https://formspree.io/f/<form-id>` and re-run the workflow.
5. Submit a test message on the live contact page and confirm it arrives at the RWA inbox. Check the form's subject/`_replyto` behaviour in Formspree.

**How the code works:**

- `src/pages/contact.astro` renders `<form action={formEndpoint} method="POST" data-contact-form>` when `formEndpoint` is non-empty; otherwise the disabled preview variant. Honeypot-style and subject select fields are included.
- `src/scripts/contact.ts` intercepts submit, sends `FormData` with `fetch` and `Accept: application/json`, disables the button while sending, announces status via `[data-contact-status]` (`aria-live`), reveals and focuses `[data-contact-success]` on success, and shows an error message (with the 112 reminder) on failure.
- Fields are validated client-side and server-side (`required`, `type="email"`, etc.).
- The form collects name, flat/block, phone/email and message. Update `src/pages/privacy.astro` to describe the actual Formspree processing and retention before launch.

Any endpoint that accepts a standard HTML form POST and returns 2xx works (e.g. Basin, Getform, Netlify Forms via a proxy, or a Google Apps Script web app) — if it does not speak JSON, adjust `src/scripts/contact.ts` accordingly. Do not point it at a personal email address via a `mailto:` action.

---

## 7. Privacy-friendly analytics (GoatCounter)

Analytics are **off by default** and load **only when `SITE_LIVE=true`**.

1. Create a GoatCounter account at [goatcounter.com](https://www.goatcounter.com/) (e.g. site code `ddarwa`).
2. Set repository variable `PUBLIC_GOATCOUNTER=https://ddarwa.goatcounter.com/count`.
3. When `SITE_LIVE=true`, `BaseLayout.astro` adds `<script async data-goatcounter="..." src="https://gc.zgo.at/count.js"></script>`. GoatCounter is cookieless and stores aggregate counts only.
4. Mention the analytics provider in `src/pages/privacy.astro` before launch.

To disable analytics, clear the variable and redeploy. No code changes needed.

---

## 8. Search (Pagefind)

- **Build:** `npm run build` runs `astro build` then `pagefind --site dist`, producing `dist/pagefind/` (index, WASM, fragments). Never deploy a `dist/` built with plain `astro build` — search would show its unavailable callout.
- **What is indexed:** elements with `data-pagefind-body` (the `<main>` in `BaseLayout`). Pages marked non-indexable (`404`, `search` — see `indexable` prop in `BaseLayout.astro`) and the site chrome (header/footer) are excluded.
- **Bilingual indexing:** every page contains both English and Hindi text; Pagefind reports one language (`en`) but indexes both scripts, so queries like `water`, `पानी`, `lift` and `meeting` return results. Result titles use `data-pagefind-meta="title"` (English) and `data-pagefind-meta="title_hi"` (Hindi) set via the `T` component's `titleMeta` prop, `index.astro` hero and `notices/[id].astro` heading. `src/scripts/search.ts` chooses `title` or `title_hi` based on the active language.
- **Result links:** Pagefind returns site paths including the base path; `search.ts` normalises them with `withBase` so links are not double-prefixed, and prefixes them when testing under `/`.
- **URL state:** `?q=<query>` is kept in sync (via `history.replaceState`) and read on load, so searches can be shared.
- **Suggestions & empty states:** suggestion chips fill and run a query; zero-result searches show guidance; an index-load failure reveals `[data-search-unavailable]`.
- **Tuning:** Pagefind supports `data-pagefind-weight` and `data-pagefind-ignore`; add `data-pagefind-ignore` to blocks that should not be searchable (e.g. long legal text). Search is rebuilt automatically on every deploy. No separate service or API key is required.

Quick check after a build:

```powershell
Test-Path dist\pagefind\pagefind.js
Select-String -Path dist\search\index.html -Pattern 'data-pagefind-body'
```

---

## 9. SEO and preview protection

| State | `<meta name="robots">` | `/robots.txt` | Sitemap link | Preview banner | Pagefind indexing | Analytics |
| --- | --- | --- | --- | --- | --- | --- |
| `SITE_LIVE` not `true` (default) | `noindex, nofollow` | `User-agent: *` / `Disallow: /` | not emitted | shown in top bar | on (so search works in preview; `/search/` and `404` excluded) | not loaded |
| `SITE_LIVE=true` | `index, follow, max-image-preview:large` (except 404/search) | `Allow: /` + `Sitemap: <SITE_URL><base>sitemap-index.xml` | emitted | hidden | on | loaded if configured |

Other SEO features present on every page: canonical URL, Open Graph + Twitter card with `og-cover.png`, a single bilingual document whose `lang` attribute follows the active language, descriptive titles/descriptions, `@astrojs/sitemap` (excludes `/search/` and `/404.html`), and JSON-LD (`Organization` + `WebSite` defaults from `BaseLayout.astro`; `NewsArticle` + `BreadcrumbList` on notice pages; `FAQPage` passed from `faq.astro`).

> **Important:** Do not set `SITE_LIVE=true` while any sample notice, sample minutes, sample PDF, placeholder gallery illustration or "awaiting confirmation" label remains live. Search engines that have indexed preview pages can take weeks to drop them.

If a preview URL is accidentally indexed, keep `SITE_LIVE=false`, and optionally add HTTP `X-Robots-Tag: noindex` via a custom header (not possible on GitHub Pages without a proxy) or request removal in Google Search Console.

---

## 10. Accessibility and performance notes

Verified in the preview (desktop 1366×900 and mobile 390×844):

- Semantic landmarks (`header`, `nav`, `main`, `footer`), a skip-to-content link, one `<h1>` per page, logical heading order.
- Keyboard and screen-reader support: mobile menu (`aria-expanded`, `aria-controls`, Escape closes, focus returns), notice/FAQ/gallery filters with `aria-pressed`, live-region status messages, native `<details>` FAQ, native `<dialog>` lightbox with focus trap/restore, keyboard arrows and Escape, focus-visible outlines.
- Images have descriptive `alt` text (both languages) unless decorative; decorative SVG icons are `aria-hidden="true"`.
- Colour contrast checked on the palette; `prefers-reduced-motion` disables transitions/animations; tap targets are ≥ 40px on mobile.
- No layout-blocking third-party scripts; fonts are self-hosted; JS is small and page-specific; images are width/height sized to avoid layout shift.

When changing styles, keep using the CSS variables in `src/styles/global.css` and re-test keyboard navigation, mobile menu, filters and the lightbox.

> **Astro scoping gotcha:** styles inside a component's `<style>` block are scoped to that template. To style an HTML element rendered by a child component (e.g. an `<Icon>`'s `<svg>`, or a `<NoticeCard>` class from another file), use `:global(...)` or write the rule in the component that renders the element. All SVG icon rules in component/page styles already use `:global(svg)`; follow the same pattern.

---

## 11. Launch checklist

Complete **every** item before setting `SITE_LIVE=true`. Phase 1 content is currently sample content.

**Content**
- [ ] Every sample notice replaced by a real, RWA-approved notice **or** removed; no notice has `sample: true`.
- [ ] Every sample minutes record replaced or removed; real records have `status: approved` (or `draft` only where the RWA agrees to publish drafts) and `sample: false`.
- [ ] Sample PDFs removed from `public/notices/` and `public/minutes/` if no longer referenced; real PDFs uploaded and linked.
- [ ] Hindi fields (`titleHi`, `summaryHi`, body translations) reviewed by a Hindi-speaking volunteer.
- [ ] Gallery illustrations replaced with real, consented photographs; “placeholder/illustration” labels removed.
- [ ] Residents guide updated from draft to approved content (house rules, timings, rates, procedures).
- [ ] Committee page: names, designations and consent obtained, or the page clearly states roles only; no “awaiting” placeholders remain unintentionally.
- [ ] Official email, phone, office hours and exact map location filled in `src/data/site.ts` (or intentionally left as “awaited” in the live text).
- [ ] Emergency helplines re-verified (`src/data/contacts.ts`, `HELPLINES_REVIEWED` updated); local numbers confirmed by the RWA.
- [ ] FAQs reviewed; no stale “sample” or “coming soon” wording.
- [ ] Privacy policy reviewed against the actual form endpoint/analytics in use.

**Configuration**
- [ ] `SITE_URL` and `BASE_PATH` match the final host (custom domain: `BASE_PATH=/`; project site: `/ddarwa-lig-website/`).
- [ ] Custom domain configured with HTTPS enforced (if applicable).
- [ ] `PUBLIC_FORM_ENDPOINT` set, test submission received by the RWA, spam protection enabled; or form deliberately left in preview mode.
- [ ] `PUBLIC_GOATCOUNTER` set (optional) and mentioned in the privacy policy.
- [ ] `npm run check` passes with 0 errors locally and in CI.
- [ ] `npm run build` succeeds and `dist/pagefind/` exists.
- [ ] Headers/footers, sitemap, canonical, OG image and favicons verified on the deployed preview.

**Set live**
- [ ] Set repository variable `SITE_LIVE=true`; re-run **Deploy to GitHub Pages**.
- [ ] Confirm the preview banner is gone.
- [ ] Confirm `https://<host><base>robots.txt` returns `Allow: /` with the sitemap line.
- [ ] Confirm page source shows `<meta name="robots" content="index, follow, max-image-preview:large">` on the home page.
- [ ] Submit `sitemap-index.xml` in Google Search Console (and Bing Webmaster Tools) if the RWA wants search visibility.
- [ ] Test on a real phone: language toggle persists, mobile menu works, `tel:` links open the dialer, PDFs download, gallery lightbox and search work.
- [ ] Walk through the contact form and search on the live URL.

---

## 12. Maintenance schedule

| Frequency | Task |
| --- | --- |
| Each deployment | Check the Actions run is green; spot-check the changed page on mobile and desktop |
| Quarterly | Re-verify emergency helplines and update `HELPLINES_REVIEWED`; check for broken PDFs/links; update npm dependencies (`npm outdated`, `npm audit`, then `npm ci && npm run check && npm run build && npm run brand` if Sharp changed) |
| Half-yearly | Review privacy policy, form endpoint quota, analytics; archive very old notices if the board gets long (remove from `src/content/notices/` and delete PDFs); rotate site maintainer access |
| As needed | Replace sample/draft content; add notices and minutes; back up PDFs (the git repository is the backup) |

**Accounts and access to hand over:** GitHub repository owner (`sharmaispinku` or an RWA organisation), Formspree account (RWA inbox), GoatCounter account, domain registrar/DNS account, Google Search Console property.

---

## 13. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Actions fails at `npm run check` | Type error or bad frontmatter in content | Run `npm run check` locally; fix all reported errors. Check `src/content.config.ts` field names and enum values |
| Actions fails at `npm run build` — collection schema error | Invalid frontmatter (`category`, `meetingType`, `status`, date format) | Compare the file with the templates in `MAINTENANCE.md`. `date` must be `YYYY-MM-DD`; enum values are case-sensitive |
| Deploy job fails with "Pages is not enabled" / "Get Pages site failed" | Repository Pages source not set to GitHub Actions | Settings → Pages → Source: GitHub Actions (or `gh api -X POST .../pages -f build_type=workflow`) |
| Deploy job fails with `Resource not accessible by integration` | Workflow permissions or environment rules | Check Settings → Actions → General permissions and that the `github-pages` environment allows `main` |
| Artifact upload fails or 404s after deploy | Pages artifact/action version incompatibility | Update `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages` to their latest major versions |
| Site loads without CSS/JS or links 404 | `BASE_PATH`/`SITE_URL` mismatch (e.g. deployed at `/` but built with base `/ddarwa-lig-website/`) | Set `BASE_PATH` to the path the site is actually served from; `SITE_URL` to the origin without path/trailing slash; redeploy |
| Search page says "Search is unavailable" | `dist/pagefind/` missing (deployed `astro build` without Pagefind) or opened via `file://` | Always build with `npm run build`; access via http(s). In dev, run `npm run build` once first |
| Search finds English but not Hindi terms (or vice versa) | Stale index before bilingual content change | Rebuild (`npm run build`) so Pagefind re-indexes both language spans; hard-refresh to bypass cached JS |
| Search result links have a doubled `/ddarwa-lig-website/ddarwa-lig-website/...` | Base path handling in `src/scripts/search.ts` (`withBase`) when base is `/` or changed | `withBase` should only prefix when Pagefind's URL omits the base; test with the configured base and inspect the anchor hrefs |
| Contact form still shows preview | `PUBLIC_FORM_ENDPOINT` not set or build not rerun | Set the repository variable for `PUBLIC_FORM_ENDPOINT` and re-run the workflow; check it does not contain spaces or quotes |
| Form submit shows an error | Formspree form ID wrong, form disabled/over quota, or CORS/network issue | Check the endpoint in a browser/curl; check the Formspree dashboard; confirm `Accept: application/json` handling |
| Hindi toggle shows English in some places | Missing Hindi field in content or data file | Add `titleHi`/`summaryHi`/Hindi body or data `*Hi` values; rebuild |
| A `<svg>` icon is huge/uncoloured | Scoped CSS not reaching child component markup | Use `:global(svg)` in the parent's `<style>` block (or style in the component that renders the icon) |
| Preview banner or noindex still visible after launch | `SITE_LIVE` variable not `true` on the latest run, or CDN/browser cache | Verify the variable, re-run the workflow, hard-refresh; check page source for `noindex` |
| Large PDFs slow the site | Uncompressed scans uploaded | Compress PDFs under a few MB; keep them in `public/` (not imported through the bundler) |
| Build succeeds locally but not in CI | Node version difference (local <22.23.4) or uncommitted files | Use Node 22.23.4+ / 24; check `git status`; push all new files under `src/`, `public/`, `scripts/` |

Logs are in the repository's **Actions** tab → select the run → expand the failing step.

---

## 14. Rollback and recovery

- **Content rollback:** find the last good deployment in **Actions** → its commit SHA, or use `git revert <commit>` and push. GitHub Pages keeps previous deployments in the `github-pages` environment history if you need to inspect them.
- **Emergency unpublish:** set repository variable `SITE_LIVE=false` and redeploy (adds noindex and disallows crawling), or in Settings → Pages temporarily unpublish. To take the whole site down quickly, disable Pages or make the repository private (note: Pages availability depends on plan; disabling Pages is immediate).
- **Lost repository access:** ensure at least two RWA office-bearers have admin access or recovery codes for the GitHub owner account. The repository contains the complete site and all content, so a clone is a full backup.
- **Restore a deleted content file:** GitHub commit history preserves it — open the file path in the repo's history (Commits → find the deletion → **Revert**), or `git checkout <sha> -- src/content/notices/<file>.md`.

For content-specific questions, see [MAINTENANCE.md](MAINTENANCE.md). For scope and roadmap, see [PROJECT_PLAN.md](PROJECT_PLAN.md).
