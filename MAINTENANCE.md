# Maintenance Guide — Updating Website Content

This guide is written for **RWA volunteers and office-bearers who are not programmers**. You only need a web browser and a GitHub account that has been given write access to the repository `sharmaispinku/ddarwa-lig-website`.

> **Golden rule:** Every notice, minute and photo must be approved by the RWA before it is published. Never upload personal phone numbers, resident names, signatures or complaint details without written consent.

## Contents

1. [How the site gets updated](#1-how-the-site-gets-updated)
2. [Add a notice](#2-add-a-notice)
3. [Add meeting minutes or an agenda](#3-add-meeting-minutes-or-an-agenda)
4. [Add or replace PDFs](#4-add-or-replace-pdfs)
5. [Replace sample content with official content](#5-replace-sample-content-with-official-content)
6. [Update the gallery](#6-update-the-gallery)
7. [Update committee, contacts and site details](#7-update-committee-contacts-and-site-details)
8. [Turn the website live](#8-turn-the-website-live)
9. [Checklist before every change](#9-checklist-before-every-change)
10. [Common mistakes](#10-common-mistakes)

---

## 1. How the site gets updated

Every push to the `main` branch automatically rebuilds and republishes the site (usually 1–3 minutes).

**Editing on the GitHub website (no software needed):**

1. Sign in at [github.com](https://github.com) and open [github.com/sharmaispinku/ddarwa-lig-website](https://github.com/sharmaispinku/ddarwa-lig-website).
2. Go to the file you want to change (paths in this guide start from the top of the repository).
3. To edit: click the file → click the **pencil icon** (Edit this file) → make changes → click **Commit changes…** → choose **Commit directly to the `main` branch** → **Commit changes**.
4. To add a new file: open the folder → **Add file** → **Create new file** → type the filename and content → **Commit changes…** → commit to `main`.
5. Open the **Actions** tab. Wait for “Deploy to GitHub Pages” to show a green tick. Refresh the website (Ctrl+F5) to see your change.

If anything is wrong in the file, the Actions run turns red and the live site keeps showing the previous good version. Open the failed run, click the red step, and read the error — or contact the web admin.

**Editing with a code editor (optional, for web admin):**

```bash
npm install
npm run dev        # preview while editing at http://localhost:4321
npm run check      # catch errors before committing
npm run build      # production build + search index
```

---

## 2. Add a notice

Notices are Markdown files in **`src/content/notices/`**. Each notice automatically gets its own page, appears on the Notice Board (`/notices/`) and in site search, and is included in the sitemap.

### Step 1 — Decide the filename

Use the date plus a short English title in lowercase with hyphens:

```text
YYYY-MM-DD-short-title.md
```

Example: `2027-01-15-water-tanker-schedule.md` → page URL `/notices/2027-01-15-water-tanker-schedule/`.

Do **not** use spaces, `&`, `/` or Hindi characters in the filename. The date in the filename should match the `date` field.

### Step 2 — Create the file

In GitHub: open `src/content/notices` → **Add file** → **Create new file** → type the filename → paste the template below → fill it in → commit.

### Step 3 — Fill in the details

```markdown
---
title: "Water tanker schedule for Pocket-4 (sample notice)"
titleHi: "पॉकेट-4 के लिए पानी के टैंकर का कार्यक्रम (नमूना सूचना)"
summary: "One or two sentences summarising the notice. Shown on cards and in search results."
summaryHi: "सूचना का सार एक-दो वाक्यों में।"
date: 2027-01-15
category: general
pinned: false
pdf: notices/2027-01-15-water-tanker-schedule.pdf
sample: false
---

## What residents need to know

Write the notice body here in simple English using short paragraphs and bullet points.

## Please note

- Use bullet points for timings, locations and instructions.
- Keep the most important point first.
```

**Frontmatter fields (the block between the two `---` lines):**

| Field | Required? | What to enter |
| --- | --- | --- |
| `title` | Yes | English title. Keep it clear and under about 70 characters. |
| `titleHi` | Recommended | Hindi title. If left out, the English title is shown in Hindi mode. |
| `summary` | Yes | English summary, 1–2 sentences. Used on notice cards, search and social previews. |
| `summaryHi` | Recommended | Hindi summary. |
| `date` | Yes | Date the notice is issued, written `YYYY-MM-DD` (for example `2027-01-15`). |
| `category` | Yes | One of: `general`, `meeting`, `works`, `emergency`. |
| `pinned` | No | `true` keeps the notice at the top of the board; `false` (default) lists it normally. Use sparingly for urgent notices. |
| `pdf` | No | Path to the PDF inside `public/`, for example `notices/2027-01-15-water-tanker-schedule.pdf`. Remove the line if there is no PDF. |
| `sample` | Yes for real content | `false` for a real, approved notice. `true` marks it as sample content with visible “Sample content” labels. |

**Categories:**

- `general` — everyday announcements, reminders, office matters
- `meeting` — General Body, Executive Committee or special meeting notices
- `works` — repair, maintenance, cleanliness and development works
- `emergency` — urgent advisories (water shutdown, safety, weather)

**Writing tips:**

- Use `##` headings (two hashes) and simple bullet points. Avoid tables and raw HTML.
- Separate paragraphs with a blank line.
- You can bold important words like `**4:00 pm**`.
- If you mention a helpline, always add: “For immediate danger to life, call **112**.”
- End sample or draft content with a line such as: `*Draft for RWA review — not an official notice.*`
- For a real notice, do **not** copy the sample footer sentence — replace the body with the actual text.

**Unpublish a notice** (without deleting it): open the file, click the three-dot menu → **Delete file** → commit. To keep it for the record instead, remove the `pdf` link and replace the body with a short “This notice has been withdrawn” note.

---

## 3. Add meeting minutes or an agenda

Meeting records live in **`src/content/minutes/`** and appear at `/minutes/`, grouped by year. Use the same filename rule: `YYYY-MM-DD-short-title.md` (for example `2027-01-11-general-body.md`).

```markdown
---
title: "General Body Meeting — January 2027 (sample minutes)"
titleHi: "महासभा — जनवरी 2027 (नमूना कार्यवृत्त)"
summary: "One or two sentences about what the meeting covered."
summaryHi: "बैठक में क्या चर्चा हुई, इसका सार।"
date: 2027-01-11
meetingType: General Body Meeting
meetingTypeHi: "महासभा"
agendaPdf: minutes/2027-01-11-general-body-agenda.pdf
minutesPdf: minutes/2027-01-11-general-body-minutes.pdf
attendanceSummary: "Quorum met; 42 residents attended."
attendanceSummaryHi: "कोरम पूरा; 42 निवासी उपस्थित।"
status: draft
sample: true
---

## Record

- **Meeting:** General Body Meeting
- **Date:** Monday, 11 January 2027, 6:30 pm
- **Venue:** Community Hall, Pocket-4
- **Chair:** President

## Summary of discussions

1. Write each decision or discussion point as a numbered item.

## Action points

- Note who will do what, and by when.
```

| Field | Required? | What to enter |
| --- | --- | --- |
| `title`, `titleHi` | `title` yes | Record title. |
| `summary`, `summaryHi` | `summary` yes | Short summary for cards and search. |
| `date` | Yes | Meeting date, `YYYY-MM-DD`. |
| `meetingType` | Yes | Exactly one of `General Body Meeting`, `Executive Committee Meeting`, `Special Meeting`. |
| `meetingTypeHi` | Recommended | Hindi label for the meeting type. |
| `agendaPdf` | No | PDF path inside `public/`, e.g. `minutes/....pdf`. |
| `minutesPdf` | No | PDF path inside `public/`, e.g. `minutes/....pdf`. |
| `attendanceSummary` | Yes | One line on attendance/quorum. |
| `attendanceSummaryHi` | Recommended | Hindi version. |
| `status` | No (defaults to `sample`) | `sample`, `draft` (awaiting RWA approval) or `approved` (final minutes adopted by the RWA). |
| `sample` | Yes for real content | `false` for real, approved records. |

You can publish only an agenda first (`agendaPdf` set, no `minutesPdf`) and add the minutes PDF later once they are approved. Setting `status: approved` and `sample: false` removes the sample/draft badges for that record.

---

## 4. Add or replace PDFs

PDFs are ordinary files stored in:

- **`public/notices/`** — notice PDFs, referenced as `notices/filename.pdf`
- **`public/minutes/`** — agenda and minutes PDFs, referenced as `minutes/filename.pdf`

**To upload in GitHub:** open the folder (`public/notices` or `public/minutes`) → **Add file** → **Upload files** → drag in your PDF → make sure the filename has lowercase letters, numbers and hyphens only (no spaces) → **Commit changes**.

Then reference the exact filename in the notice/minute `pdf` field (for example `pdf: notices/2027-01-15-water-tanker-schedule.pdf`).

**Before uploading any PDF, check that it:**

- is in English, Hindi or both, as appropriate for residents;
- does **not** contain bank account numbers, personal phone numbers, signatures, home addresses of individual residents or other private data that should not be public;
- is text-searchable if possible (exported from a document, not a blurry scan);
- is reasonably small (compress large scans; aim for under 3–5 MB);
- has a clear filename, because names are visible in the download link.

To replace a PDF, upload the new file with the **same filename** (delete the old one first in GitHub, then upload), so every notice link stays correct. To remove a PDF, delete the file and remove the `pdf:` line from the notice.

---

## 5. Replace sample content with official content

The preview currently contains **10 sample notices, 3 sample meeting records (each with an agenda and minutes PDF), 8 gallery illustrations and role-only committee descriptions**. All are labelled as samples.

For each real item:

1. **Notices** — create a new file in `src/content/notices/` with the real, approved text, or edit an existing sample file (replace the title, summary, body, date and PDF). Set `sample: false` and delete any sample footer line. Upload the real PDF to `public/notices/` and update `pdf:`.
2. **Minutes** — same process in `src/content/minutes/`: replace the text and PDFs, set `status: approved` (or `draft` until approved) and `sample: false`. Upload real PDFs to `public/minutes/`.
3. **Delete the leftover sample PDFs** from `public/notices/` and `public/minutes/` (for example `2026-12-21-water-supply-advisory.pdf`) once the matching sample notice/minute is removed or replaced. Never leave a sample PDF linked from a real notice.
4. **Gallery** — see [section 6](#6-update-the-gallery).
5. **Committee and contact details** — see [section 7](#7-update-committee-contacts-and-site-details).
6. **Residents guide and FAQs** — the residents guide text in `src/pages/residents/index.astro` is marked as a draft; the web admin should update the house rules, timings, rates and procedures once the RWA approves them. FAQs live in `src/data/faqs.ts`.

> **Tip:** Don't delete all samples until you have the real content ready — an empty notice board looks broken to visitors. Replace items one by one.

Sample files currently in the repository:

- Notices: `2026-09-25-house-rules-feedback`, `2026-10-01-annual-general-body-meeting`, `2026-11-15-cleanliness-drive`, `2026-11-22-street-light-repair`, `2026-11-28-community-hall-feedback`, `2026-12-05-minutes-published`, `2026-12-10-maintenance-reminder`, `2026-12-15-lift-maintenance`, `2026-12-18-general-body-meeting`, `2026-12-21-water-supply-advisory`
- Minutes: `2026-09-14-general-body`, `2026-10-12-general-body`, `2026-11-09-executive-committee`
- Gallery illustrations: `diwali-milan`, `republic-day`, `health-camp`, `general-body`, `committee-meeting`, `park-rejuvenation`, `street-lighting`, `lift-upgrade`

---

## 6. Update the gallery

Gallery items are listed in **`src/data/gallery.ts`**. The current images are **illustrated placeholders, not photographs** of real events.

1. Upload real photographs to **`public/gallery/`** (use `.jpg` or `.webp`, at least 1200 pixels wide, ideally under 400 KB each, with lowercase hyphenated filenames like `diwali-milan-2026.jpg`). Only upload photos of consenting adults/residents; avoid close-ups of children without parental consent.
2. Open `src/data/gallery.ts` and either edit an existing entry or add a new one:

```ts
  {
    id: 'diwali-milan-2026',                 // unique, lowercase, hyphens only
    src: 'gallery/diwali-milan-2026.jpg',    // path inside public/
    category: 'events',                      // 'events' | 'meetings' | 'works'
    captionEn: 'Diwali Milan 2026 at the community park',
    captionHi: 'सामुदायिक पार्क में दीपावली मिलन 2026',
    altEn: 'Residents gathered around diyas at the community park during Diwali Milan 2026.',
    altHi: 'दीपावली मिलन 2026 में सामुदायिक पार्क में दीयों के आसपास एकत्र निवासी।',
  },
```

3. Write a real **alt text** (what the photo shows, for visually impaired visitors) and captions in both languages.
4. Delete the old placeholder SVG from `public/gallery/` once no entry uses it.
5. The gallery page currently shows a small “Illustration” badge and the line “Showing N illustrations” because the content is illustrative. When real photographs replace the illustrations, the web admin should remove that badge in `src/pages/gallery.astro` (search for `gallery-card__sample` and “illustrations”).

---

## 7. Update committee, contacts and site details

These are stored in small data files and are best edited by the web admin or a volunteer comfortable editing code:

| What | File | Notes |
| --- | --- | --- |
| RWA address, official phone/email, office hours, map | `src/data/site.ts` | `email`, `phone` and `officeHours` are `null` until the RWA confirms them; fill them in and they appear on the contact page and footer. The map is currently an approximate area view — replace `map.embed` and `map.link` with the exact location when confirmed. |
| Committee roles, responsibilities, seats | `src/data/committee.ts` | Currently roles only, with “Awaiting RWA confirmation”. Adding actual member names/photos requires a template update to the committee page — coordinate with the web admin and obtain each member's consent. |
| Helplines and emergency numbers | `src/data/contacts.ts` | Public national/Delhi helplines only. Re-verify every number before launch and whenever the list is updated; local RWA/neighbourhood numbers must be confirmed by the RWA first. |
| FAQs | `src/data/faqs.ts` | Each FAQ has `category` (`about`, `notices`, `services`, `website`), English and Hindi question and answer. |
| Residents guide | `src/pages/residents/index.astro` | Draft content prepared from the project plan; update house rules, timings and procedures once approved. |
| Gallery | `src/data/gallery.ts` | See [section 6](#6-update-the-gallery). |
| Privacy policy | `src/pages/privacy.astro` | Review before launch so it matches the final form endpoint and analytics setup. |

**Removing a draft/awaiting label:** Labels such as “Awaiting confirmation” or “Draft guide” are written into the page/data text. Once the RWA confirms the real details, replace that wording and the related badge in the same file.

---

## 8. Turn the website live

Only after the RWA has signed off on **every** page, notice, minute, PDF, photo and contact detail:

1. Ask the web admin to set the repository variable `SITE_LIVE` to `true` (GitHub → repository **Settings** → **Secrets and variables** → **Actions** → **Variables** → edit `SITE_LIVE`). See [ADMIN_GUIDE.md](ADMIN_GUIDE.md#launch-checklist).
2. Re-run the **Deploy to GitHub Pages** workflow (Actions → Deploy to GitHub Pages → Run workflow) or push any commit.
3. After deployment, the preview banner disappears, `robots.txt` starts allowing search engines, and pages are submitted to search engines via the sitemap.

Do not set `SITE_LIVE=true` while sample notices or “awaiting confirmation” placeholders remain.

---

## 9. Checklist before every change

- [ ] Content is approved by the RWA (or clearly marked as draft/sample if not final).
- [ ] Filename is lowercase, hyphenated and starts with the date (`YYYY-MM-DD-short-title.md`).
- [ ] `title`, `summary`, `date`, `category` (or `meetingType` / `attendanceSummary`) are filled in, and Hindi fields are provided where possible.
- [ ] `sample: false` is set only on real, approved content; minutes also have `status: approved` when adopted.
- [ ] Any PDF/photo was uploaded to the correct `public/` folder and the path matches exactly (including capitalisation).
- [ ] No private personal data (phone numbers, signatures, resident names, bank details) appears in the page text or PDF.
- [ ] Any emergency information still tells residents to call **112** for immediate danger.
- [ ] The GitHub Actions deployment finished with a green tick, and you checked the live page on a phone.

---

## 10. Common mistakes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| The site didn't change | Commit was made to another branch, or the Actions run is still going / failed | Check the **Actions** tab for the latest run; re-run if needed |
| Notice missing from the board | Wrong folder (`src/content/notices/` is required) or wrong file extension (must be `.md`) | Move/rename the file |
| A red “sample” badge is still showing | `sample: true` was not changed to `false` | Edit the frontmatter and commit |
| Frontmatter error in the build | Missing quote, wrong field name, or an invalid `category`/`meetingType`/`status` value | Compare with the template above; check spelling and capitalisation |
| PDF link returns 404 | PDF not uploaded, filename typo, or path written as `public/notices/...` instead of `notices/...` | Upload to `public/notices/` and use `notices/your-file.pdf` in `pdf:` |
| Page shows English text in Hindi mode | The Hindi field is missing | Add `titleHi`, `summaryHi` or the Hindi body text |
| An entirely blank page in Hindi mode | A Hindi value was left empty in a component (`hi=""`) | Contact the web admin |
| Old file still appears after deletion | Deployment not finished yet | Wait for the green tick, then hard-refresh (Ctrl+F5) |

For build failures, rollback, domain or form issues, see [ADMIN_GUIDE.md](ADMIN_GUIDE.md#troubleshooting).
