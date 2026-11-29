# IMAGE_ASSETS.md — Naya Sahara Image Asset Catalogue

All image assets used in the Naya Sahara frontend, including placeholders awaiting replacement with real photography.

**Last updated:** November 2026
**Image resolution system:** `SlotImage` component tries `.jpg → .jpeg → .png → .webp → .svg` for each slot base path, then falls back to a toned SVG placeholder.

---

## Directory Structure

```
frontend/public/images/
├── about/            Hero, mission and approach images for the About page
├── auth/             Side-panel images for login/register pages
├── avatars/          Illustrated avatar options for woman members
├── branding/         Logo, favicon and emblem assets
├── caseworkers/      Caseworker portrait photographs
├── contact/          Hero image for the Contact page
├── donate/           Hero image for the Contribute/Donate page
├── hero/             Landing page hero illustrations and photograph
├── how-it-works/     Illustrations for the "How It Works" section
├── icons/            UI icon assets
├── illustrations/    Empty-state illustrations
├── ngos/             Legacy NGO logo images (now superseded by /organizations/)
├── notices/          Category images for notice cards and detail pages
├── organizations/    Per-organisation cover and logo images
├── placeholders/     Reusable toned SVG placeholder shapes
├── privacy/          Privacy section image
└── team/             Team member portrait images
```

---

## 1. Branding

| File | Path | Used in | Notes |
|------|------|---------|-------|
| `logo-placeholder.png` | `/images/branding/logo-placeholder.png` | `Brand.jsx`, all layouts | Active logo — replace with real logo PNG |
| `logo-mark.svg` | `/images/branding/logo-mark.svg` | `Brand.jsx` (fallback) | Fallback if PNG unavailable |
| `logo.svg` | `/images/branding/logo.svg` | Available for use | Alternative SVG logo |
| `favicon.svg` | `/images/branding/favicon.svg` | Browser tab | Site favicon |

---

## 2. Team Portraits — About Page

Each entry maps to an `IMAGE_SLOTS` entry. `SlotImage` resolves extensions automatically.

| Person | Slot | Base path | Placeholder file | Used in |
|--------|------|-----------|-----------------|---------|
| Sita Adhikari | `team.aarya` | `/images/team/member1` | `member1.svg` ✓ | `PublicPages.jsx` About page |
| Pooja Kumari Bastola | `team.komal` | `/images/team/member2` | `member2.svg` ✓ | `PublicPages.jsx` About page |
| Harihar Acharya | `team.samjhana` | `/images/team/member3` | `member3.svg` ✓ | `PublicPages.jsx` About page |
| Reeta Pradhan | `team.member4` | `/images/team/member4` | `member4.svg` ✓ | `PublicPages.jsx` About page |
| Sundar Prasad Kattel | `team.member5` | `/images/team/member5` | `member5.svg` ✓ | `PublicPages.jsx` About page |

---

## 3. Organisation Images

Each organisation is mapped to its active user-provided image (`org1-logo.jpeg` through `org8-logo.jpeg`), with companion aliases (`org<n>.jpeg`, `org<n>-cover.jpeg`, `org<n>.jpg`) for cross-component support.

**Cover images** are resolved via `orgImage(id, 'cover')` in `SlotImage` on `Landing.jsx` and `PublicOrganizations.jsx`.  
**Logo images** are referenced via `org.logoUrl` on `Organizations.jsx`, `Dashboard.jsx`, and `PublicPages.jsx`.

| Organisation | Mapped ID | Relative file path | Format | Pages / Components | Status |
|---|---|---|---|---|---|
| Asha Sathi Nepal | `org-asha` | `frontend/public/images/organizations/org1-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile (`Landing.jsx`, `PublicOrganizations.jsx`, `Organizations.jsx`) | **Existing image** |
| Samjhana Women's Collective | `org-samjhana` | `frontend/public/images/organizations/org2-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile | **Existing image** |
| Chetana Mahila Kendra | `org-chetana` | `frontend/public/images/organizations/org3-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile | **Existing image** |
| Prerana Rehabilitation Foundation | `org-prerana` | `frontend/public/images/organizations/org4-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile | **Existing image** |
| Ujjwal Support Centre | `org-ujjwal` | `frontend/public/images/organizations/org5-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile | **Existing image** |
| Shanti Sahara Nepal | `org-shanti` | `frontend/public/images/organizations/org6-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile | **Existing image** |
| Didi Bahini Foundation | `org-didi` | `frontend/public/images/organizations/org7-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile | **Existing image** |
| Karnali Nari Vikas Manch | `org-karnali` | `frontend/public/images/organizations/org8-logo.jpeg` | JPEG | Landing cards, Org directory, Org profile | **Existing image** |

---

## 4. Notice Images

Notice images map directly to the 10 user-provided notice images (`notice1.jpeg` through `notice10.jpeg`, including `notice4.png`).  
Lookups are handled by `noticeImage(notice)` in `src/config/images.js`, ensuring consistency between listing cards and detail pages.

| Notice ID | Title | Relative file path | Format | Pages / Components | Status |
|---|---|---|---|---|---|
| `notice-gov-1` | Vocational Training Stipend Support Scheme (2083) | `frontend/public/images/notices/notice1.jpeg` | JPEG | Landing cards, Notices directory, Notice detail (`Landing.jsx`, `PublicNotices.jsx`) | **Existing image** |
| `notice-gov-2` | Free Legal Aid & Civil Documentation Clinic | `frontend/public/images/notices/notice2.jpeg` | JPEG | Landing cards, Notices directory, Notice detail | **Existing image** |
| `notice-gov-3` | Emergency Reintegration Housing & Transitional Shelter Grant | `frontend/public/images/notices/notice3.jpeg` | JPEG | Landing cards, Notices directory, Notice detail | **Existing image** |
| `notice-gov-4` | Micro-Enterprise Seed Capital & Tool Subsidy (2083) | `frontend/public/images/notices/notice4.png` | PNG | Landing cards, Notices directory, Notice detail | **Existing image** |
| `notice-ngo-1` | Silai Sathi Four-Week Tailoring & Artisan Workshop | `frontend/public/images/notices/notice5.jpeg` | JPEG | Landing cards, Notices directory, Notice detail, Org detail (`PublicOrganizations.jsx`) | **Existing image** |
| `notice-ngo-2` | Inclusive Workplace Orientation & Kitchen Apprentice Vacancy | `frontend/public/images/notices/notice6.jpeg` | JPEG | Landing cards, Notices directory, Notice detail, Org detail | **Existing image** |
| `notice-ngo-3` | Safe Motherhood & Mental Health Peer Group Sessions | `frontend/public/images/notices/notice7.jpeg` | JPEG | Landing cards, Notices directory, Notice detail, Org detail | **Existing image** |
| `notice-ngo-4` | Handloom Dhaka Weaving & Cooperative Market Fair | `frontend/public/images/notices/notice8.jpeg` | JPEG | Landing cards, Notices directory, Notice detail, Org detail | **Existing image** |
| `notice-gov-review-1` | Winter Cold Wave Relief Blanket & Hygiene Kit Distribution Scheme | `frontend/public/images/notices/notice9.jpeg` | JPEG | Admin review queue, Notices directory, Notice detail | **Existing image** |
| `notice-gov-review-2` | Community Vocational Cooperative Subsidy Grant (2083) | `frontend/public/images/notices/notice10.jpeg` | JPEG | Admin review queue, Notices directory, Notice detail | **Existing image** |

---

## 5. About Page Images

| Slot | Base path | Ratio | Used in |
|------|-----------|-------|---------|
| `about.hero` | `/images/about/about-hero` | 21:9 | `PublicPages.jsx` About section |
| `about.mission` | `/images/about/mission` | 4:3 | `PublicPages.jsx` About section |
| `about.approach1` | `/images/about/approach-1` | 4:3 | `PublicPages.jsx` |
| `about.approach2` | `/images/about/approach-2` | 4:3 | `PublicPages.jsx` |
| `about.approach3` | `/images/about/approach-3` | 4:3 | `PublicPages.jsx` |

Files `about-hero.webp`, `approach-1.jpg`, `approach-2.jpeg`, `approach-3.jpeg`, `mission.jpeg` already exist.

---

## 6. Landing Page & Home Images

| Slot | Base path | Ratio | Used in |
|------|-----------|-------|---------|
| `home.hero` | `/images/hero/home-hero` | 16:9 | `Landing.jsx` hero section |
| `home.privacy` | `/images/privacy/privacy-main` | 4:3 | `Landing.jsx` / `PublicPages.jsx` privacy section |

`home-hero.jpg` exists. `privacy-main.png` exists.

---

## 7. How It Works Images

| Slot | File | Ratio | Used in |
|------|------|-------|---------|
| `how.women` | `/images/how-it-works/women.svg` ✓ | 4:3 | `PublicPages.jsx` |
| `how.ngo` | `/images/how-it-works/ngo.svg` ✓ | 4:3 | `PublicPages.jsx` |
| `how.admin` | `/images/how-it-works/admin.svg` ✓ | 4:3 | `PublicPages.jsx` |

---

## 8. Auth Page Side Panels

| Slot | Base path | Ratio | Used in |
|------|-----------|-------|---------|
| `auth.member` | `/images/auth/member` | 3:4 | `AuthLayout.jsx` member login/register |
| `auth.ngo` | `/images/auth/ngo` | 3:4 | `AuthLayout.jsx` NGO login/register |
| `auth.admin` | `/images/auth/admin` | 3:4 | `AuthLayout.jsx` admin login |

SVG placeholders created.

---

## 9. Donate & Contact Heroes

| Slot | Base path | Ratio | Used in |
|------|-----------|-------|---------|
| `donate.hero` | `/images/donate/donate-hero` | 16:9 | `PublicPages.jsx` Contribute page |
| `contact.hero` | `/images/contact/contact-hero` | 16:9 | `PublicPages.jsx` Contact page |

SVG placeholders created.

---

## 10. Caseworker Portraits

Used in `Team.jsx` (NGO caseworker directory) via `worker.photoUrl`.

| Slug | File | Used for |
|------|------|---------|
| `caseworker1` | `/images/caseworkers/caseworker1.jpeg` (also `.jpg`) | Maya Sharma (Asha Sathi Nepal) — verified portrait photo |
| `caseworker2` | `/images/caseworkers/caseworker2.jpeg` (also `.jpg`) | Deepa Gurung (Samjhana Women's Collective) — verified portrait photo |
| `caseworker-placeholder` | `/images/caseworkers/caseworker-placeholder.svg` | Generic fallback |

---

## 11. Member Avatars (Illustrated — not photographs)

| ID | File | Label |
|----|------|-------|
| `avatar1` | `/images/avatars/avatar1.svg` | Lotus bloom |
| `avatar2` | `/images/avatars/avatar2.svg` | Rising sun |
| `avatar3` | `/images/avatars/avatar3.svg` | Green hills |
| `avatar4` | `/images/avatars/avatar4.svg` | Mountain light |
| _(fallback)_ | `/images/avatars/avatar-placeholder.svg` | Generic fallback |

These are illustrated icons, not photographs. No replacement needed.

---

## 12. Illustrations (Empty States)

| File | Used in |
|------|---------|
| `/images/illustrations/empty-community.svg` | Community empty state |
| `/images/illustrations/empty-notices.svg` | Notices empty state |
| `/images/illustrations/no-results.svg` | Search no-results |
| `/images/illustrations/welcome-illustration.svg` | Member dashboard welcome card |

Illustrations are purposefully non-photographic.

---

## 13. Placeholder Library

Reusable toned SVG placeholders used as fallbacks by `SlotImage`:

| File | Shape | Tone |
|------|-------|------|
| `landscape-plum.svg` | 16:9 wide | Aubergine/plum |
| `landscape-marigold.svg` | 16:9 wide | Marigold |
| `landscape-sage.svg` | 16:9 wide | Sage |
| `landscape-slate.svg` | 16:9 wide | Slate |
| `landscape.svg` | 16:9 wide | Neutral |
| `standard-plum.svg` | 4:3 | Aubergine/plum |
| `standard-marigold.svg` | 4:3 | Marigold |
| `standard-sage.svg` | 4:3 | Sage |
| `standard-slate.svg` | 4:3 | Slate |
| `standard.svg` | 4:3 | Neutral |
| `wide.svg` | 21:9 | Neutral |
| `square.svg` | 1:1 | Neutral |
| `portrait.svg` | 3:4 | Neutral |

---

## Replacement Instructions

1. To replace a **team portrait**: create `frontend/public/images/team/<slug>.jpg` (or `.png`). Remove or keep the `.svg` placeholder — `SlotImage` tries `.jpg` first.
2. To replace an **organisation cover**: create `frontend/public/images/organizations/org<1-8>-cover.jpg` (or `org<1-8>.jpg`).
3. To replace an **organisation logo**: create `frontend/public/images/organizations/org<1-8>-logo.jpg` and update `logoUrl` in `localStore.js` if necessary.
4. To replace a **notice image**: drop `notice<1-10>.jpeg` (or `.png`/`.jpg`) directly into `frontend/public/images/notices/`.
5. To replace an **auth panel**: create `frontend/public/images/auth/<member|ngo|admin>.jpg`.
6. To replace a **how-it-works image**: create `frontend/public/images/how-it-works/<women|ngo|admin>.jpg`.
