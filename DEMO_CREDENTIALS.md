# Naya Sahara (नयाँ सहारा) — Demo Credentials & Testing Guide

This document lists the pre-configured accounts, handover codes, and credentials for testing all roles in the Naya Sahara application.

The application operates completely offline and client-side using `localStorage`. No backend server or cloud API is required to test or demonstrate full functionality.

---

## 1. Credentials by Category

### Category 1: Woman Login (2 Accounts)

Use these pseudonymous accounts to access the Woman Dashboard, personalised milestones, support journey, community directory, and peer messaging at `/login`.

#### Account 1 — Sajilo
- **Login URL**: `/login`
- **Nickname**: `Sajilo`
- **Password**: `Member2026!`
- **Role**: Woman Member (`member`)
- **Associated NGO**: Asha Sathi Nepal (Lalitpur)
- **Assigned Caseworker**: Maya Sharma
- **Profile**: Avatar 1, Lalitpur, Community Directory Opted-in
- **Capabilities**: View support roadmap & case progress (`/portal/cases`), browse opportunities (`/portal/opportunities`), connect with peers (`/portal/community`), confidential direct messaging (`/portal/messages`), edit profile and quick exit.

#### Account 2 — Prakriti
- **Login URL**: `/login`
- **Nickname**: `Prakriti`
- **Password**: `Member2026!`
- **Role**: Woman Member (`member`)
- **Associated NGO**: Samjhana Women’s Collective (Kathmandu)
- **Assigned Caseworker**: Deepa Gurung
- **Profile**: Avatar 2, Kathmandu, Community Directory Opted-in
- **Capabilities**: View personalized support journey (`/portal/cases`), browse opportunities (`/portal/opportunities`), message caseworkers and peers (`/portal/messages`), privacy controls (`/portal/privacy`).

---

### Category 2: Woman Registration (2 Fresh Registration Codes)

Use these active handover codes to test fresh intake and account registration at `/register`. Each code binds the newly registered member to the issuing NGO and initializes a confidential support case.

#### Registration Entry 1 — Asha Sathi Nepal Intake
- **Registration URL**: `/register`
- **Handover Code**: `NS-ASHA2026`
- **Issuing NGO**: Asha Sathi Nepal (Patan, Lalitpur)
- **Assigned Caseworker**: Maya Sharma
- **Status**: Active & Ready for Intake (30-day validity)
- **How to Test**:
  1. Go to `/register`.
  2. Enter code `NS-ASHA2026`.
  3. Enter a new unique nickname (e.g., `Sarita` or `Anjali`), set a password (min 8 characters), and choose an avatar.
  4. Complete registration to reach the member portal immediately bound to Asha Sathi Nepal.

#### Registration Entry 2 — Samjhana Collective Intake
- **Registration URL**: `/register`
- **Handover Code**: `NS-SAMJHANA`
- **Issuing NGO**: Samjhana Women's Collective (Kathmandu)
- **Assigned Caseworker**: Deepa Gurung
- **Status**: Active & Ready for Intake (30-day validity)
- **How to Test**:
  1. Go to `/register`.
  2. Enter code `NS-SAMJHANA`.
  3. Choose a nickname (e.g., `Kopila` or `Binita`), password, and avatar.
  4. Complete registration to reach the member portal bound to Samjhana Women's Collective.

> **Expired/Superseded Codes**: Previous codes `NS-NEW2026` and `NS-HOPE01` have expired and will be rejected by the intake validator. Code `NS-USED01` is marked as already consumed.

---

### Category 3: Verified NGO Login (2 Accounts)

Use these accounts to access the NGO Dashboard, generate handover codes, record case notes, manage caseworker directories, publish notices, and respond to member message requests at `/ngo/login`.

#### NGO Account 1 — Asha Sathi Nepal
- **Login URL**: `/ngo/login`
- **Email**: `asha@ashasathi.example`
- **Password**: `AshaNgo2026!`
- **Organization**: Asha Sathi Nepal (Patan, Lalitpur)
- **Staff Member**: Maya Sharma (Senior Caseworker & Admin)
- **Role**: NGO Administrator (`ngo_admin`)
- **Capabilities**:
  - Issue fresh 72-hour handover intake codes (`/portal/cases`)
  - Manage member case files, update milestones, add member-visible vs internal notes (`/portal/cases`)
  - Manage staff roster & caseworker directory (`/portal/team`)
  - Draft and submit NGO notices for moderation (`/portal/notices`)
  - Respond to incoming member chat requests (`/portal/messages`)
  - View Live Operational Overview on the improved NGO dashboard

#### NGO Account 2 — Samjhana Women's Collective
- **Login URL**: `/ngo/login`
- **Email**: `samjhana@samjhana.example`
- **Password**: `SamjhanaNgo2026!`
- **Organization**: Samjhana Women’s Collective (Kathmandu)
- **Staff Member**: Deepa Gurung (Community Coordinator & Admin)
- **Role**: NGO Administrator (`ngo_admin`)
- **Capabilities**:
  - Issue handover codes for Kathmandu valley intake (`/portal/cases`)
  - Manage distinct organization cases and milestones
  - Submit notices and manage organization profile (`/portal/organizations`)
  - Coordinate community peer assistance and member messages (`/portal/messages`)

---

### Category 4: Platform Administrator Login (2 Accounts)

Use these accounts to access the Platform Admin Dashboard, review NGO accreditation applications, moderate public and NGO notices, create official government notices, and inspect activity logs at `/admin/login`.

#### Admin Account 1 — Platform Administrator (Lead)
- **Login URL**: `/admin/login`
- **Email**: `admin@nayasahara.org` *(aliases: `dhungana21@gmail.com`, `admin@example.com`)*
- **Password**: `Admin2026!`
- **Name**: Platform Administrator
- **Designation**: Naya Sahara Platform Lead
- **Role**: Platform Administrator (`platform_admin`)
- **Capabilities**:
  - Review and moderate NGO verification applications (`/portal/review`)
  - Moderate NGO drafted notices (Approve / Reject / Publish / Archive)
  - Create and publish official Government Notices with priority badges
  - Inspect pseudonymous Member Directory without accessing private case details (`/portal/members`)
  - Inspect system audit trail in Activity Log (`/portal/activity`)
  - Manage Platform Settings (`/portal/settings`)

#### Admin Account 2 — Operations Supervisor (Compliance & Audit)
- **Login URL**: `/admin/login`
- **Email**: `supervisor@nayasahara.org` *(aliases: `admin2@nayasahara.org`, `audit@nayasahara.org`)*
- **Password**: `Admin2026!`
- **Name**: Operations Supervisor
- **Designation**: Platform Operations & Compliance
- **Role**: Platform Administrator (`platform_admin`)
- **Capabilities**:
  - Full platform administrative and moderation permissions
  - Inspect NGO verification queue and audit records
  - Review flagged content and system activity logs (`/portal/activity`)

---

## 2. Summary Credentials Quick Reference Table

| Category | Identifier (Email / Nickname / Code) | Secret / Password | Role / Issuing Entity | Target Dashboard |
|---|---|---|---|---|
| **Woman Login #1** | `Sajilo` | `Member2026!` | Member (Asha Sathi) | `/portal/home` (Member) |
| **Woman Login #2** | `Prakriti` | `Member2026!` | Member (Samjhana) | `/portal/home` (Member) |
| **Woman Registration #1** | `NS-ASHA2026` | *(Set on register)* | Asha Sathi Nepal | `/portal/home` (New Member) |
| **Woman Registration #2** | `NS-SAMJHANA` | *(Set on register)* | Samjhana Women's Coll. | `/portal/home` (New Member) |
| **NGO Login #1** | `asha@ashasathi.example` | `AshaNgo2026!` | NGO Admin (Asha Sathi) | `/portal/home` (NGO Dashboard) |
| **NGO Login #2** | `samjhana@samjhana.example` | `SamjhanaNgo2026!` | NGO Admin (Samjhana) | `/portal/home` (NGO Dashboard) |
| **Platform Admin #1** | `admin@nayasahara.org` | `Admin2026!` | Platform Lead Admin | `/portal/home` (Admin Dashboard) |
| **Platform Admin #2** | `supervisor@nayasahara.org` | `Admin2026!` | Operations Supervisor | `/portal/home` (Admin Dashboard) |
