# IMAGE_REPLACEMENT_GUIDE.md — Naya Sahara

Use this guide to locate and replace every photograph and image placeholder in the application.
When you have a real photograph, drop it into the listed path with one of the listed extensions
(`.jpg`, `.jpeg`, `.png`, `.webp`) — the app will pick it up automatically without any code changes.

**Slot images** (most of the app) try extensions in order: `jpg → jpeg → png → webp → svg`.  
**Logo URL images** (org logos in `localStore.js`) must be updated manually in the data file.

---

## Full Image Inventory

| # | Category | Displayed name / title | Filename (replace with real photo) | Full relative path from project root | Page / Component | Status |
|---|----------|------------------------|------------------------------------|--------------------------------------|------------------|--------|
| 1 | Team portrait | Sita Adhikari | `member1.jpg` | `frontend/public/images/team/member1.jpg` | About page — Team section (`PublicPages.jsx`) | Placeholder |
| 2 | Team portrait | Pooja Kumari Bastola | `member2.jpg` | `frontend/public/images/team/member2.jpg` | About page — Team section (`PublicPages.jsx`) | Placeholder |
| 3 | Team portrait | Harihar Acharya | `member3.jpg` | `frontend/public/images/team/member3.jpg` | About page — Team section (`PublicPages.jsx`) | Placeholder |
| 4 | Team portrait | Reeta Pradhan | `member4.jpg` | `frontend/public/images/team/member4.jpg` | About page — Team section (`PublicPages.jsx`) | Placeholder |
| 5 | Team portrait | Sundar Prasad Kattel | `member5.jpg` | `frontend/public/images/team/member5.jpg` | About page — Team section (`PublicPages.jsx`) | Placeholder |
| 6 | Organisation cover | Organisation 1 (Asha Sathi Nepal) | `org1-cover.jpeg` | `frontend/public/images/organizations/org1-cover.jpeg` | Landing org cards, Org directory, Org profile (`Landing.jsx`, `PublicOrganizations.jsx`) | **Existing image** |
| 7 | Organisation logo | Organisation 1 (Asha Sathi Nepal) | `org1-logo.jpeg` | `frontend/public/images/organizations/org1-logo.jpeg` | NGO portal, Admin org list, Public org panel (`Organizations.jsx`, `PublicPages.jsx`) | **Existing image** |
| 8 | Organisation cover | Organisation 2 (Samjhana Women's Collective) | `org2-cover.jpeg` | `frontend/public/images/organizations/org2-cover.jpeg` | Landing org cards, Org directory, Org profile | **Existing image** |
| 9 | Organisation logo | Organisation 2 (Samjhana Women's Collective) | `org2-logo.jpeg` | `frontend/public/images/organizations/org2-logo.jpeg` | NGO portal, Admin org list, Public org panel | **Existing image** |
| 10 | Organisation cover | Organisation 3 (Chetana Mahila Kendra) | `org3-cover.jpeg` | `frontend/public/images/organizations/org3-cover.jpeg` | Landing org cards, Org directory, Org profile | **Existing image** |
| 11 | Organisation logo | Organisation 3 (Chetana Mahila Kendra) | `org3-logo.jpeg` | `frontend/public/images/organizations/org3-logo.jpeg` | NGO portal, Admin org list, Public org panel | **Existing image** |
| 12 | Organisation cover | Organisation 4 (Prerana Rehabilitation Foundation) | `org4-cover.jpeg` | `frontend/public/images/organizations/org4-cover.jpeg` | Landing org cards, Org directory, Org profile | **Existing image** |
| 13 | Organisation logo | Organisation 4 (Prerana Rehabilitation Foundation) | `org4-logo.jpeg` | `frontend/public/images/organizations/org4-logo.jpeg` | NGO portal, Admin org list, Public org panel | **Existing image** |
| 14 | Organisation cover | Organisation 5 (Ujjwal Support Centre) | `org5-cover.jpeg` | `frontend/public/images/organizations/org5-cover.jpeg` | Landing org cards, Org directory, Org profile | **Existing image** |
| 15 | Organisation logo | Organisation 5 (Ujjwal Support Centre) | `org5-logo.jpeg` | `frontend/public/images/organizations/org5-logo.jpeg` | NGO portal, Admin org list, Public org panel | **Existing image** |
| 16 | Organisation cover | Organisation 6 (Shanti Sahara Nepal) | `org6-cover.jpeg` | `frontend/public/images/organizations/org6-cover.jpeg` | Landing org cards, Org directory, Org profile | **Existing image** |
| 17 | Organisation logo | Organisation 6 (Shanti Sahara Nepal) | `org6-logo.jpeg` | `frontend/public/images/organizations/org6-logo.jpeg` | NGO portal, Admin org list, Public org panel | **Existing image** |
| 18 | Organisation cover | Organisation 7 (Didi Bahini Foundation) | `org7-cover.jpeg` | `frontend/public/images/organizations/org7-cover.jpeg` | Landing org cards, Org directory, Org profile | **Existing image** |
| 19 | Organisation logo | Organisation 7 (Didi Bahini Foundation) | `org7-logo.jpeg` | `frontend/public/images/organizations/org7-logo.jpeg` | NGO portal, Admin org list, Public org panel | **Existing image** |
| 20 | Organisation cover | Organisation 8 (Karnali Nari Vikas Manch) | `org8-cover.jpeg` | `frontend/public/images/organizations/org8-cover.jpeg` | Landing org cards, Org directory, Org profile | **Existing image** |
| 21 | Organisation logo | Organisation 8 (Karnali Nari Vikas Manch) | `org8-logo.jpeg` | `frontend/public/images/organizations/org8-logo.jpeg` | NGO portal, Admin org list, Public org panel | **Existing image** |
| 22 | Notice image | Vocational Training Stipend Support Scheme (notice-gov-1) | `notice1.jpeg` | `frontend/public/images/notices/notice1.jpeg` | Landing cards, Notices directory, Notice detail (`Landing.jsx`, `PublicNotices.jsx`) | **Existing image** |
| 23 | Notice image | Free Legal Aid & Civil Documentation Clinic (notice-gov-2) | `notice2.jpeg` | `frontend/public/images/notices/notice2.jpeg` | Landing cards, Notices directory, Notice detail | **Existing image** |
| 24 | Notice image | Emergency Reintegration Housing & Transitional Shelter (notice-gov-3) | `notice3.jpeg` | `frontend/public/images/notices/notice3.jpeg` | Landing cards, Notices directory, Notice detail | **Existing image** |
| 25 | Notice image | Micro-Enterprise Seed Capital & Tool Subsidy (notice-gov-4) | `notice4.png` | `frontend/public/images/notices/notice4.png` | Landing cards, Notices directory, Notice detail | **Existing image** |
| 26 | Notice image | Silai Sathi Four-Week Tailoring Workshop (notice-ngo-1) | `notice5.jpeg` | `frontend/public/images/notices/notice5.jpeg` | Landing cards, Notices directory, Notice detail, Org detail (`PublicOrganizations.jsx`) | **Existing image** |
| 27 | Notice image | Inclusive Workplace Orientation & Kitchen Apprentice (notice-ngo-2) | `notice6.jpeg` | `frontend/public/images/notices/notice6.jpeg` | Landing cards, Notices directory, Notice detail, Org detail | **Existing image** |
| 28 | Notice image | Safe Motherhood & Mental Health Peer Group (notice-ngo-3) | `notice7.jpeg` | `frontend/public/images/notices/notice7.jpeg` | Landing cards, Notices directory, Notice detail, Org detail | **Existing image** |
| 29 | Notice image | Handloom Dhaka Weaving & Cooperative Market Fair (notice-ngo-4) | `notice8.jpeg` | `frontend/public/images/notices/notice8.jpeg` | Landing cards, Notices directory, Notice detail, Org detail | **Existing image** |
| 30 | Notice image | Winter Cold Wave Relief Blanket & Hygiene Kit (notice-gov-review-1) | `notice9.jpeg` | `frontend/public/images/notices/notice9.jpeg` | Admin review queue, Notices directory, Notice detail | **Existing image** |
| 31 | Notice image | Community Vocational Cooperative Subsidy (notice-gov-review-2) | `notice10.jpeg` | `frontend/public/images/notices/notice10.jpeg` | Admin review queue, Notices directory, Notice detail | **Existing image** |
| 32 | Notice image | Basic Mobile & Computer Literacy Winter Session (notice-ngo-review-1) | `notice1.jpeg` | `frontend/public/images/notices/notice1.jpeg` | Admin review queue, Notices directory, Notice detail | **Existing image** |
| 33 | Notice image | Two-Wheeler Maintenance & Electrical Repair Cohort (notice-ngo-review-2) | `notice2.jpeg` | `frontend/public/images/notices/notice2.jpeg` | Admin review queue, Notices directory, Notice detail | **Existing image** |
| 34 | Notice image | Handmade Soap & Incense Production Workshop (notice-ngo-draft-1) | `notice4.png` | `frontend/public/images/notices/notice4.png` | NGO notice drafts | **Existing image** |
| 35 | Caseworker portrait | Maya Sharma (Asha Sathi Nepal) | `caseworker1.jpeg` | `frontend/public/images/caseworkers/caseworker1.jpeg` | NGO Caseworker Directory (`Team.jsx`) | **Existing photo** |
| 36 | Caseworker portrait | Deepa Gurung (Samjhana Collective) | `caseworker2.jpeg` | `frontend/public/images/caseworkers/caseworker2.jpeg` | NGO Caseworker Directory (`Team.jsx`) | **Existing photo** |
| 37 | Landing hero | Home page — women in community | `home-hero.jpg` | `frontend/public/images/hero/home-hero.jpg` | Landing page hero section (`Landing.jsx`) | **Existing photo** |
| 38 | Privacy section | Home page — private review area | `privacy-main.png` | `frontend/public/images/privacy/privacy-main.png` | Landing / Public pages privacy section | **Existing photo** |
| 39 | About hero | About page — community network | `about-hero.webp` | `frontend/public/images/about/about-hero.webp` | About page hero (`PublicPages.jsx`) | **Existing photo** |
| 40 | About mission | About page — planning steps | `mission.jpeg` | `frontend/public/images/about/mission.jpeg` | About page mission section | **Existing photo** |
| 41 | About approach | About — woman choosing support info | `approach-1.jpg` | `frontend/public/images/about/approach-1.jpg` | About page approach grid | **Existing photo** |
| 42 | About approach | About — caseworker and woman planning | `approach-2.jpeg` | `frontend/public/images/about/approach-2.jpeg` | About page approach grid | **Existing photo** |
| 43 | About approach | About — woman finding opportunities | `approach-3.jpeg` | `frontend/public/images/about/approach-3.jpeg` | About page approach grid | **Existing photo** |
| 44 | How it works | Women's Dashboard — woman reviewing device | `women.jpg` | `frontend/public/images/how-it-works/women.jpg` | "How It Works" section (`PublicPages.jsx`) | Placeholder |
| 45 | How it works | NGO Casework — caseworker preparing handover | `ngo.jpg` | `frontend/public/images/how-it-works/ngo.jpg` | "How It Works" section | Placeholder |
| 46 | How it works | Administration — admin reviewing notice | `admin.jpg` | `frontend/public/images/how-it-works/admin.jpg` | "How It Works" section | Placeholder |
| 47 | Auth panel | Member login/register — woman reviewing account | `member.jpg` | `frontend/public/images/auth/member.jpg` | Member auth layout panel (`AuthLayout.jsx`) | Placeholder |
| 48 | Auth panel | NGO login/register — caseworker at workspace | `ngo.jpg` | `frontend/public/images/auth/ngo.jpg` | NGO auth layout panel (`AuthLayout.jsx`) | Placeholder |
| 49 | Auth panel | Admin login — admin at platform | `admin.jpg` | `frontend/public/images/auth/admin.jpg` | Admin auth layout panel (`AuthLayout.jsx`) | Placeholder |
| 50 | Donate hero | Contribute/Donate page — community giving | `donate-hero.jpg` | `frontend/public/images/donate/donate-hero.jpg` | Contribute page hero (`PublicPages.jsx`) | Placeholder |
| 51 | Contact hero | Contact page — woman speaking to support | `contact-hero.jpg` | `frontend/public/images/contact/contact-hero.jpg` | Contact page hero (`PublicPages.jsx`) | Placeholder |

---

## Notes

- **Shared notice images**: Notices with the same category share the same image file. If you want each notice to have a truly unique image, you will need to rename the notice slugs or add a per-notice `imageSlug` field to the data.
- **Org logos via `logoUrl`**: After replacing an org logo file, also update `logoUrl` in `frontend/src/services/localStore.js` to point to the new `.jpg` path.
- **Org covers via slot system**: Covers are found automatically via `orgImage(id, 'cover')` → `SlotImage`. Just drop the file in; no code change needed.
- **Team portraits via slot system**: Portraits are found automatically via the `team.*` slots. Drop a `.jpg` in and the placeholder is replaced.
- **Auth panels via slot system**: Drop `.jpg` files in `frontend/public/images/auth/` — no code changes needed.
- **Image ratio guide**: covers = 4:3, heroes = 16:9, portraits = 1:1 square, auth panels = 3:4 portrait, wide banner = 21:9.
- **Recommended delivery format**: `.jpg` at 85% quality, 1200px wide for covers and heroes, 600px for portraits.
