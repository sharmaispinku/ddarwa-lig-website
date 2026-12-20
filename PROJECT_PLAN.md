# Project Plan — Official Website for DDA RWA LIG Flats, Pocket-4, Sector G7/G8, Narela, Delhi 110040

**Project Name:** DDA RWA LIG Narela — Official Community Website
**Repository:** `ddarwa-lig-website`
**Version:** 1.0
**Date:** December 2026
**Status:** Planning / Kickoff

---

## 1. Executive Summary

The Residents' Welfare Association (RWA) of DDA LIG Flats in Pocket-4, Sector G7/G8, Narela (Delhi – 110040) requires a modern, secure, and easy-to-use website to serve as the single digital hub for all residents. The website will centralize information, improve transparency of RWA functioning, digitize resident services (complaints, notices, notices for meetings, facility bookings), and strengthen community communication — including for residents who are working and cannot attend physical meetings or collect printed notices.

The website will be a static-first, low-maintenance, mobile-friendly site (with optional dynamic modules for complaints and bookings), hosted on free/low-cost infrastructure (GitHub Pages or similar), and maintained by RWA volunteers with a designated web-admin.

---

## 2. Background & Context

- **Location:** DDA LIG (Low Income Group) flats, Pocket-4, Sector 7 & Sector 8, Narela, Delhi – 110040.
- **Beneficiary group:** Residents of LIG flats (DDA leasehold/convertible lease flats), approximately 250–400 households (to be finalized with RWA records).
- **Current communication methods:** WhatsApp groups, printed notice boards at entry gates, occasional general body meetings, word-of-mouth.
- **Problems with current methods:**
  - Notices get lost; no single authoritative source.
  - No archive of past decisions, minutes, and financials.
  - Complaints (lifts, water pressure, common-area lighting, leakage, security) are not tracked.
  - New residents or tenants lack a reference for house rules, DDA terms, and contacts.
  - Working residents miss meetings and circulars.

---

## 3. Project Objectives

1. Provide an **official, credible online identity** for the RWA.
2. Publish **notices, circulars, and meeting minutes** in one place with an archive.
3. Enable **online complaint registration and tracking** (optional Phase 2 module).
4. Enable **facility booking** (community hall, sports grounds, etc.) — optional Phase 2 module.
5. Improve **transparency**: committee composition, decisions taken, fund usage summaries.
6. Offer **resident directories and emergency contacts** (water, electricity, police, fire, hospital, RWA numbers).
7. Be **mobile-first**, low-bandwidth friendly, and usable by residents of all ages and tech levels.
8. Support **Hindi (primary) and English** content.

---

## 4. Scope

### 4.1 In Scope

- Responsive website (desktop, tablet, mobile).
- Content pages (Home, About RWA, Committee, Notice Board, Gallery, FAQ, Contact, Documents, Emergency Contacts).
- Notice board with downloadable PDFs and categorization (General, Meeting, Tender/Work, Emergency).
- Archive of past meeting minutes and decisions.
- Complaint form (Phase 2 — integrated with Google Forms or a lightweight backend).
- Facility booking calendar (Phase 2 — optional).
- SEO basics so residents can find the site via search ("DDA RWA Narela").
- Admin workflow: how office-bearers add/update notices without coding.
- Deployment, domain setup, and handover documentation.

### 4.2 Out of Scope (for now)

- Resident login with personal accounts (privacy-sensitive; defer).
- Online maintenance fee payment (can be added later via payment gateway if RWA decides).
- Native mobile app (website will be PWA-friendly instead).
- CCTV/elevator IoT integration.
- Polling/voting online (can be Phase 3 if required).

---

## 5. Stakeholders

| Stakeholder | Role |
|---|---|
| RWA Executive Committee | Owners; approve content, policies, and launch |
| RWA Secretary / President | Primary content approvers |
| Web Admin (1–2 volunteers) | Day-to-day updates (notices, gallery) |
| IT/Volunteer Team | Build, deploy, maintain |
| Residents (all LIG flats, Pocket-4) | End users |
| DDA (Delhi Development Authority) | External reference for flat-related rules (no integration) |
| Local authorities (police station, fire, hospital, MCD, DHBVN) | Emergency contact listings |

---

## 6. Website Structure (Sitemap)

```
Home
├── About Us
│   ├── About the RWA
│   ├── Our Committee (Members & Contacts)
│   ├── Constitution & Rules (PDF uploads)
│   └── Milestones / History of Pocket-4
├── Notice Board
│   ├── Latest Notices
│   ├── Meeting Notices & Minutes (Archive)
│   ├── Works / Tenders / Estimates
│   └── Emergency Notices
├── Residents
│   ├── House Rules & Do's and Don'ts
│   ├── Maintenance Guidelines
│   ├── Emergency Contacts (Police, Fire, Hospital, RWA, DDA, MCD)
│   └── Useful Links (DDA portal, CPWD, electricity board, water board)
├── Gallery (Photos & Events)
├── Complaints (Phase 2 — form + status)
├── Facility Booking (Phase 2 — community hall / grounds)
├── FAQ
└── Contact Us (form + map + addresses)
```

---

## 7. Key Features

### 7.1 Phase 1 (MVP — Launch)

1. **Responsive static site** built with HTML/CSS/JS or a static site generator (recommended: **Astro** or plain HTML for simplicity; alternative: Hugo for speed).
2. **Notice Board**: list of notices with date, category, and PDF download. Sorted newest-first. Pinned emergency notices at top.
3. **Meeting Minutes Archive**: year-wise sections; each meeting has date, agenda (PDF), minutes (PDF), attendance summary.
4. **Committee Page**: photos, designations, terms, contact (email/phone — optional per member consent).
5. **Emergency Contacts Page**: one-tap call links on mobile (`tel:` links).
6. **Gallery**: categorized albums (events, functions, development works).
7. **Contact Page**: form (via Formspree/Google Forms, no server needed) + embedded map of Pocket-4, Sector G7/G8, Narela.
8. **Search**: client-side search over notices and pages (e.g., Pagefind or lunr.js).
9. **Hindi + English toggle** (static content duplication; Phase 1 can be English + Hindi side-by-side for key notices).
10. **Accessibility**: WCAG 2.1 AA target — readable fonts, contrast, alt text, keyboard navigation.
11. **SEO**: meta tags, Open Graph, sitemap.xml, robots.txt, structured data (Organization).
12. **Analytics**: privacy-friendly (e.g., GoatCounter or Plausible self-hosted) or GA4 if RWA prefers.

### 7.2 Phase 2 (Post-launch, 1–3 months later)

1. **Complaint Management Module**
   - Online complaint form (category: lift, water, electricity, cleanliness, security, common area, parking).
   - Auto-generated complaint ID; status visible via ID lookup (static: stored in a JSON/CSV or Google Sheet; Phase 2.5: lightweight backend with DB).
   - Email/SMS notification to complainant (optional).
2. **Facility Booking**
   - Calendar of community hall/grounds; booking request form; admin approval workflow (manual approval via email in v1).
   - Rules and charges displayed.
3. **Maintenance/Dues Info Page** (informational only; no payment gateway in Phase 2).
4. **Newsletter** (email via Mailchimp free tier or self-hosted list; optional).

### 7.3 Phase 3 (Future / On demand)

- Resident login (basic auth; OTP via SMS gateway).
- Online maintenance payment (Razorpay/RazorpayX or UPI collect links).
- Online resolutions/voting for general body meetings.
- Asset register (lift AMC, generator, water tank cleaning schedules).
- PWA with offline access to latest notices.

---

## 8. Technology Stack (Recommended)

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Astro** (or plain HTML/CSS if team prefers zero build) | Fast, SEO-friendly, content-focused, minimal JS |
| Styling | Tailwind CSS or plain CSS | Rapid, responsive UI |
| Content | Markdown files in repo | Non-technical editing via GitHub web UI |
| Forms | Google Forms / Formspree | No backend needed for MVP |
| Search | Pagefind | Static search, free |
| Hosting | **GitHub Pages** (free) + custom domain | Zero cost, reliable, matches repo workflow |
| Domain | `ddarwanarela.org.in` or `.in` / `.com` (approx ₹500–900/yr) | Trust; optional |
| Email | Google Workspace or Zoho Mail (optional) | Official RWA email identity |
| Analytics | GoatCounter (free) | Privacy-friendly |
| Version control | GitHub (this repository) | Collaboration, history, backups |

**Alternative (if RWA wants dynamic features sooner):** Next.js + Supabase/Firebase (free tiers) — higher maintenance; not recommended for volunteer-run site.

---

## 9. Content Plan

| Content | Owner | Frequency |
|---|---|---|
| Notices & circulars | Secretary | As issued |
| Meeting minutes | Secretary | After each meeting |
| Gallery photos | Media volunteer | After events |
| Committee info | President | On change |
| Emergency contacts | Web admin | Quarterly review |
| FAQ | Web admin | Quarterly review |
| House rules | Committee | On revision |

**Content checklist before launch:**
- [ ] RWA registration/lease details page
- [ ] Committee list with photos and consent
- [ ] At least 10 recent notices uploaded
- [ ] Past 6 months of meeting minutes
- [ ] Emergency contacts verified
- [ ] House rules PDF
- [ ] Gallery with 20+ photos

---

## 10. Design Guidelines

- **Language:** Primary Hindi + English (bilingual notices where feasible).
- **Colors:** Suggest RWA colors (e.g., DDA blue/green); high contrast.
- **Typography:** Noto Sans Devanagari + Noto Sans (Google Fonts, self-hosted for speed).
- **Mobile-first:** 60%+ traffic expected from phones.
- **Branding:** RWA logo on header/footer; favicon.
- **Accessibility:** Minimum 16px body text, 4.5:1 contrast, skip-to-content link.

---

## 11. Project Phases & Timeline

> Total estimated duration: **10–12 weeks** for Phase 1 (MVP), assuming part-time volunteer effort.

### Phase 0 — Initiation (Week 1)
- [ ] RWA resolution approving the website project and budget.
- [ ] Appoint Web Admin + content team.
- [ ] Create GitHub organization/account and repository (this repo).
- [ ] Collect logo, RWA details, committee list, existing notices.

### Phase 1 — Design & Setup (Weeks 2–3)
- [ ] Finalize sitemap and wireframes (Figma or paper).
- [ ] Choose domain and register (or use GitHub Pages subdomain initially).
- [ ] Set up repository structure, CI (GitHub Actions to build & deploy).
- [ ] Set up hosting (GitHub Pages) and DNS.

### Phase 2 — Build MVP (Weeks 4–8)
- [ ] Build home, about, committee, contact pages.
- [ ] Build notice board + minutes archive with Markdown workflow.
- [ ] Build gallery, FAQ, emergency contacts.
- [ ] Implement search, SEO, analytics.
- [ ] Content entry: upload notices, minutes, photos.
- [ ] Internal review by committee.

### Phase 3 — Testing & Review (Week 9)
- [ ] Cross-browser/device testing (mobile, tablet, desktop).
- [ ] Accessibility audit (Lighthouse + manual).
- [ ] Content proofreading (Hindi/English).
- [ ] Security review (HTTPS, form spam protection).
- [ ] Committee sign-off.

### Phase 4 — Launch (Week 10)
- [ ] Point domain / announce GitHub Pages URL.
- [ ] Publish via WhatsApp groups, notice boards (QR code), and gate meetings.
- [ ] Resident feedback period (2 weeks).

### Phase 5 — Post-launch & Phase 2 (Weeks 11+)
- [ ] Fix feedback items.
- [ ] Begin complaints module design (Phase 2).
- [ ] Establish monthly content review cycle.

---

## 12. Team & Roles

| Role | Responsibility | Effort |
|---|---|---|
| Project Champion (RWA member) | Oversight, approvals | 2 h/week |
| Web Admin | Content updates, minor fixes | 3–5 h/week |
| Developer(s) (volunteer) | Build, deploy, fixes | Front-loaded |
| Content Team (Secretary + volunteers) | Notices, minutes, photos | As needed |
| Translator | Hindi content | As needed |

---

## 13. Budget Estimate (Phase 1)

| Item | Cost (₹) | Notes |
|---|---|---|
| Domain (.in/.org.in, 1 yr) | 500–900 | Optional; GitHub Pages subdomain is free |
| Hosting | 0 | GitHub Pages free |
| SSL | 0 | Let's Encrypt / GitHub Pages |
| Email (optional Zoho Mail Free) | 0 | 5 users free |
| Logo design (if needed) | 0–2,000 | Volunteer or one-time |
| Development | 0 | Volunteer effort |
| **Total (minimum)** | **₹0–3,000** | Mostly optional items |

Phase 2 (complaints/booking) may add ₹0 (Google Sheets free tier) or small costs for SMS gateway if OTP/SMS needed (~₹300–500 per 1,000 SMS).

---

## 14. Security & Privacy

1. **HTTPS enforced** (GitHub Pages provides free SSL).
2. **No resident PII stored** on the site in Phase 1 (complaints in Phase 2 will store minimal data: name, flat no., phone, complaint text — with consent notice).
3. **Form spam protection** (honeypot + reCAPTCHA optional).
4. **Repository access control:** only Web Admin and developer have write access; content changes via PR or direct commit with review.
5. **Backups:** GitHub repository is the source of truth; monthly export of gallery/notices PDFs.
6. **Privacy policy page** describing what data is collected (especially Phase 2 forms).
7. **No tracking of minors**; analytics cookie-less where possible.

---

## 15. Maintenance Plan

- **Weekly:** Check for broken links/forms; respond to complaint inbox (Phase 2).
- **Monthly:** Publish new notices/minutes; update gallery; review emergency contacts quarterly.
- **Quarterly:** Dependency updates (if build tooling used); content audit; analytics review.
- **Annually:** Domain renewal; committee page refresh after elections; full accessibility re-check.
- **Handover doc:** `MAINTENANCE.md` will document how to add a notice (step-by-step for non-coders: edit Markdown file in GitHub web UI or use a simple CMS later).

---

## 16. Success Metrics

| Metric | Target (6 months post-launch) |
|---|---|
| Monthly unique visitors | 150+ (30–50% of households) |
| Notices published | 100% of RWA notices online within 24h |
| Complaint form usage (Phase 2) | 20+ complaints/month tracked |
| Page load time | < 3s on 4G |
| Mobile usability score (Lighthouse) | > 90 |
| Resident satisfaction (survey) | > 4/5 |

---

## 17. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Volunteer attrition | High | High | Document everything; train 2+ admins; keep stack simple |
| Content stagnation | Medium | High | Monthly review reminder (calendar); assign clear owners |
| Low resident adoption | Medium | Medium | QR codes on gates, WhatsApp announcements, printouts with URL |
| Domain/DNS mismanagement | Low | Medium | Keep domain with RWA's payment method; document credentials |
| Privacy concerns (Phase 2) | Medium | Medium | Minimal data, consent notice, privacy policy |
| Form spam | Medium | Low | Honeypot, rate limiting |
| Cost overrun | Low | Low | Free-tier stack; budget approved by RWA |

---

## 18. Legal & Compliance

- Website content approved by RWA executive committee.
- Respect DDA rules regarding use of society/common area for communication.
- Photo consent for residents in gallery (opt-out available).
- Compliance with IT Act 2000 and SPDI Rules for any personal data (Phase 2).
- No political or communal content on the site.

---

## 19. Communication Plan

- **Launch announcement:** WhatsApp groups + notice boards with QR + general body meeting demo.
- **Ongoing:** Monthly "what's new" note in WhatsApp; archive link shared in meeting minutes.
- **Feedback channel:** Contact form + dedicated email (`contact@ddarwanarela...` or Gmail initially).

---

## 20. Acceptance Criteria (Phase 1 Launch)

- [ ] All sitemap pages live and responsive on mobile.
- [ ] At least 10 notices and 3 sets of minutes published.
- [ ] Emergency contacts verified and call-working.
- [ ] Lighthouse: Performance > 85, Accessibility > 90, SEO > 90 on mobile.
- [ ] HTTPS with valid certificate.
- [ ] Contact form delivers to RWA email.
- [ ] Committee sign-off recorded in minutes.
- [ ] Handover documentation (`MAINTENANCE.md`, `ADMIN_GUIDE.md`) complete.

---

## 21. Repository Structure (planned)

```
ddarwa-lig-website/
├── README.md               # Project overview
├── PROJECT_PLAN.md         # This document
├── MAINTENANCE.md          # How to update content (non-coder guide)
├── ADMIN_GUIDE.md          # Technical admin guide
├── src/                    # Site source (Astro or plain HTML)
│   ├── pages/
│   ├── components/
│   └── styles/
├── public/
│   ├── notices/            # PDF notices
│   ├── minutes/            # Meeting minutes PDFs
│   ├── gallery/            # Images
│   └── docs/               # House rules, constitution, etc.
├── .github/
│   └── workflows/          # CI/CD (build & deploy to Pages)
└── content/                # Markdown notices & minutes
```

---

## 22. Immediate Next Steps

1. RWA general body meeting: approve plan, budget, and web admin.
2. Create GitHub account/org for RWA and push this repository.
3. Collect content: logo, committee list, 10 notices, 3 minutes, 20 photos.
4. Register domain (optional, can start with `username.github.io`).
5. Kick off Phase 1 build.

---

*Prepared for the Residents' Welfare Association, DDA LIG Flats, Pocket-4, Sector G7/G8, Narela, Delhi – 110040.*