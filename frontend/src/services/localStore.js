/**
 * localStore.js — Unified, Persistent Local Data Layer for Naya Sahara
 *
 * Provides a complete client-side data store with localStorage persistence,
 * initial seed data (5+ NGOs, 1 Admin, 2 NGO Admins, 2 Woman Members, Handover Codes,
 * Notices, Opportunities, Cases, Conversations, and Activity Logs).
 *
 * Ensures all role experiences (Guest, Woman, NGO, Admin) interact with
 * the same shared records locally without requiring backend API availability.
 */

import { IMAGE_PATHS, IMAGE_PLACEHOLDERS } from '../config/images.js'

const STORAGE_KEY = 'naya_sahara_store_v1.1'
const EVENT_KEY = 'naya_sahara_store_change'

// ─── INITIAL SEED DATA ────────────────────────────────────────────────────────

export const initialOrganizationsData = [
  {
    id: 'org-asha',
    name: 'Asha Sathi Nepal',
    location: 'Lalitpur',
    category: 'Skills & Reintegration',
    focus: 'Community support, vocational tailoring, and psychosocial reintegration',
    shortDescription: 'Community support and vocational skills training for women rebuilding independent livelihoods.',
    mission: 'Empowering women transitioning through and after incarceration with dignified skills, sustainable livelihoods, and safe peer networks.',
    areasOfSupport: ['Tailoring & Handicrafts', 'Psychosocial Counseling', 'Family Reintegration', 'Emergency Stipends'],
    services: [
      'Four-week vocational tailoring and cutting apprenticeships with starter kits',
      'One-on-one trauma-informed counseling and mental wellness sessions',
      'Assistance in acquiring citizenship records and government identity cards',
      'Transitional shelter referrals and temporary accommodation support',
    ],
    districtsServed: ['Lalitpur', 'Kathmandu', 'Bhaktapur', 'Kavrepalanchok'],
    contactPhone: '+977-01-5550101',
    contactEmail: 'contact@ashasathi.example',
    website: 'https://ashasathi.example',
    programmes: [
      'Silai Sathi (Tailoring & Artisan Craft)',
      'Punarmilan (Family & Community Reconnection)',
      'Nagarikta Sahayog (Civil Documentation Aid)',
    ],
    status: 'approved',
    verificationStatus: 'verified',
    logoUrl: '/images/organizations/org1-logo.jpeg',
    caseworkerCount: 2,
    associatedCount: 3,
    applicantName: 'Maya Sharma',
    applicantEmail: 'asha@ashasathi.example',
    createdAt: '2026-10-15T08:00:00.000Z',
    verifiedAt: '2026-10-16T10:30:00.000Z',
  },
  {
    id: 'org-samjhana',
    name: 'Samjhana Women’s Collective',
    location: 'Kathmandu',
    category: 'Employment & Peer Support',
    focus: 'Employment readiness, computer basics, and peer circles',
    shortDescription: 'Workplace readiness training, employer liaisons, and anonymous peer sharing circles.',
    mission: 'Bridging the transition from release to sustained financial independence through ethical employment and collective solidarity.',
    areasOfSupport: ['Digital Literacy', 'Workplace Readiness', 'Peer Support Circles', 'Micro-enterprise Mentorship'],
    services: [
      'Basic computer literacy and mobile-banking financial training',
      'Direct interview preparation and referral to vetted inclusive employers',
      'Weekly safe peer reflection and mutual encouragement circles',
      'Small business planning and artisan cooperative membership',
    ],
    districtsServed: ['Kathmandu', 'Lalitpur', 'Dhading', 'Nuwakot'],
    contactPhone: '+977-01-5550103',
    contactEmail: 'contact@samjhana.example',
    website: 'https://samjhana.example',
    programmes: [
      'Swavalamban (Self-Reliance Job Readiness)',
      'Saheli Samuha (Peer Community Circles)',
      'Bittiya Gyan (Financial & Banking Literacy)',
    ],
    status: 'approved',
    verificationStatus: 'verified',
    logoUrl: '/images/organizations/org2-logo.jpeg',
    caseworkerCount: 2,
    associatedCount: 2,
    applicantName: 'Deepa Gurung',
    applicantEmail: 'samjhana@samjhana.example',
    createdAt: '2026-10-20T09:00:00.000Z',
    verifiedAt: '2026-10-21T11:00:00.000Z',
  },
  {
    id: 'org-chetana',
    name: 'Chetana Mahila Kendra',
    location: 'Kathmandu',
    category: 'Legal Aid & Rights',
    focus: 'Legal representation, bail documentation, and human rights awareness',
    shortDescription: 'Free legal counseling, court documentation support, and post-release rights literacy.',
    mission: 'Ensuring every woman has access to competent legal protection, civil remedies, and uncompromised dignity under the law.',
    areasOfSupport: ['Pro-bono Legal Aid', 'Civil Registry Support', 'Bail & Release Documentation', 'Rights Education'],
    services: [
      'Confidential legal consultations with licensed advocate volunteers',
      'Assistance in filing civil identity, birth certificates, and property claims',
      'Workshops on constitutional rights, domestic safety, and labor protection laws',
    ],
    districtsServed: ['Kathmandu', 'Bhaktapur', 'Sindhupalchok'],
    contactPhone: '+977-01-5550104',
    contactEmail: 'contact@chetana.example',
    website: 'https://chetana.example',
    programmes: [
      'Kanooni Sahara (Legal Relief Clinic)',
      'Adhikar Abhiyan (Rights Awareness Drive)',
    ],
    status: 'approved',
    verificationStatus: 'verified',
    logoUrl: '/images/organizations/org3-logo.jpeg',
    caseworkerCount: 2,
    associatedCount: 1,
    applicantName: 'Advocate Sita Thapa',
    applicantEmail: 'sita@chetana.example',
    createdAt: '2026-10-25T11:00:00.000Z',
    verifiedAt: '2026-10-26T14:00:00.000Z',
  },
  {
    id: 'org-prerana',
    name: 'Prerana Rehabilitation Foundation',
    location: 'Lalitpur',
    category: 'Healthcare & Wellbeing',
    focus: 'Primary healthcare checkups, trauma counseling, and maternal support',
    shortDescription: 'Holistic health assessments, nutritional support, and trauma recovery for mothers and children.',
    mission: 'Healing the unseen physical and psychological harms of incarceration so women can thrive in family and community life.',
    areasOfSupport: ['Trauma Recovery', 'Maternal & Child Health', 'Nutritional Aid', 'De-addiction Referrals'],
    services: [
      'Comprehensive medical screening upon release with necessary prescriptions',
      'Specialized postpartum health and infant nutritional packages',
      'Individual psychotherapy and grief counseling led by certified therapists',
    ],
    districtsServed: ['Lalitpur', 'Makwanpur', 'Chitwan'],
    contactPhone: '+977-01-5550105',
    contactEmail: 'contact@prerana.example',
    website: 'https://prerana.example',
    programmes: [
      'Arogya Nari (Women’s Wellness Initiative)',
      'Matri Suraksha (Mother & Child Recovery)',
    ],
    status: 'approved',
    verificationStatus: 'verified',
    logoUrl: '/images/organizations/org4-logo.jpeg',
    caseworkerCount: 2,
    associatedCount: 1,
    applicantName: 'Dr. Rita Shrestha',
    applicantEmail: 'rita@prerana.example',
    createdAt: '2026-11-01T10:00:00.000Z',
    verifiedAt: '2026-11-02T13:00:00.000Z',
  },
  {
    id: 'org-ujjwal',
    name: 'Ujjwal Support Centre',
    location: 'Pokhara',
    category: 'Wellbeing & Referrals',
    focus: 'Post-release wellbeing, regional shelter referrals, and emergency relief',
    shortDescription: 'Safe transitional intake, travel stipends, and community shelter linkages in Gandaki Province.',
    mission: 'Providing an immediate sanctuary of safety and compassionate orientation for women released in western Nepal.',
    areasOfSupport: ['Emergency Lodging', 'Travel Grants', 'Crisis Intervention', 'Vocational Referrals'],
    services: [
      'Short-term safe stay arrangements up to 14 days during transition',
      'Subsidized bus and transit fare to safe hometown destinations',
      'Connection to local government ward allowances and skill training centers',
    ],
    districtsServed: ['Kaski', 'Tanahun', 'Syangja', 'Gorkha'],
    contactPhone: '+977-061-5550102',
    contactEmail: 'contact@ujjwal.example',
    website: 'https://ujjwal.example',
    programmes: [
      'Prathamic Aashraya (First Shelter)',
      'Ghar Farka (Safe Return Travel Grant)',
    ],
    status: 'pending',
    verificationStatus: 'pending',
    logoUrl: '/images/organizations/org5-logo.jpeg',
    caseworkerCount: 1,
    associatedCount: 1,
    applicantName: 'Sunita Adhikari',
    applicantEmail: 'sunita@ujjwal.example',
    createdAt: '2026-11-10T12:00:00.000Z',
    verifiedAt: null,
  },
  {
    id: 'org-shanti',
    name: 'Shanti Sahara Nepal',
    location: 'Biratnagar',
    category: 'Agriculture & Livelihoods',
    focus: 'Organic farming training, kitchen gardening, and small livestock support',
    shortDescription: 'Rural livelihood training, seed capital, and cooperative farming for women in Koshi Province.',
    mission: 'Fostering long-term food security and economic autonomy through sustainable community agriculture.',
    areasOfSupport: ['Organic Farming', 'Poultry & Livestock', 'Micro-savings Groups', 'Community Gardens'],
    services: [
      'Organic vegetable cultivation training with seed and tool provisions',
      'Small livestock distribution (poultry, goat rearing) with veterinary backup',
      'Formation of women-led village savings and credit collectives',
    ],
    districtsServed: ['Morang', 'Sunsari', 'Jhapa'],
    contactPhone: '+977-021-5550106',
    contactEmail: 'contact@shantisahara.example',
    website: 'https://shantisahara.example',
    programmes: [
      'Harit Jivika (Green Livelihoods)',
      'Nari Krishi Samuha (Women Farmers Alliance)',
    ],
    status: 'approved',
    verificationStatus: 'verified',
    logoUrl: '/images/organizations/org6-logo.jpeg',
    caseworkerCount: 1,
    associatedCount: 1,
    applicantName: 'Devaki Basnet',
    applicantEmail: 'devaki@shantisahara.example',
    createdAt: '2026-11-05T09:30:00.000Z',
    verifiedAt: '2026-11-06T15:00:00.000Z',
  },
  {
    id: 'org-didi',
    name: 'Didi Bahini Foundation',
    location: 'Butwal',
    category: 'Vocational Training & Microcredit',
    focus: 'Cottage craft, handloom weaving, financial literacy, and cooperative market linkages',
    shortDescription: 'Cottage handicrafts, handloom weaving apprenticeships, and cooperative marketing for women in Lumbini Province.',
    mission: 'Empowering marginalized women to achieve sustainable financial independence through traditional crafts and modern cooperative entrepreneurship.',
    areasOfSupport: ['Weaving & Handicrafts', 'Financial Literacy', 'Market Linkage', 'Emergency Micro-grants'],
    services: [
      'Three-month Dhaka and carpet weaving apprenticeship with tool grants',
      'Micro-credit group savings and low-interest equipment loans',
      'Direct collective stall placement at regional trade fairs and handicraft expos',
    ],
    districtsServed: ['Rupandehi', 'Kapilvastu', 'Palpa', 'Nawalparasi'],
    contactPhone: '+977-071-5550107',
    contactEmail: 'contact@didibahini.example',
    website: 'https://didibahini.example',
    programmes: [
      'Dhaka Silp (Handloom Weaving Apprenticeship)',
      'Laxmi Bikas (Cooperative Savings & Credit)',
    ],
    status: 'approved',
    verificationStatus: 'verified',
    logoUrl: '/images/organizations/org7-logo.jpeg',
    caseworkerCount: 1,
    associatedCount: 1,
    applicantName: 'Parvati Poudel',
    applicantEmail: 'parvati@didibahini.example',
    createdAt: '2026-11-08T08:30:00.000Z',
    verifiedAt: '2026-11-09T11:00:00.000Z',
  },
  {
    id: 'org-karnali',
    name: 'Karnali Nari Vikas Manch',
    location: 'Surkhet',
    category: 'Emergency Shelter & Legal Advocacy',
    focus: 'Transitional housing, legal support, and remote community outreach in western Nepal',
    shortDescription: 'Transitional shelter, paralegal support, and community advocacy for women reintegrating in Karnali Province.',
    mission: 'Ensuring safety, justice, and community acceptance for women returning to remote communities across Karnali.',
    areasOfSupport: ['Transitional Shelter', 'Paralegal Services', 'Rural Outreach', 'Psychosocial Support'],
    services: [
      'Safe shelter stay and nutritious meals for up to 30 days during crisis',
      'Paralegal guidance for inheritance, domestic disputes, and civil documentation',
      'Mobile community visits and mediation with village leaders',
    ],
    districtsServed: ['Surkhet', 'Dailekh', 'Jajarkot', 'Jumla'],
    contactPhone: '+977-083-5550108',
    contactEmail: 'contact@karnalimancho.example',
    website: 'https://karnalimancho.example',
    programmes: [
      'Surakshit Aashraya (Safe Harbor Shelter)',
      'Kanooni Sahodari (Sister Paralegal Network)',
    ],
    status: 'approved',
    verificationStatus: 'verified',
    logoUrl: '/images/organizations/org8-logo.jpeg',
    caseworkerCount: 1,
    associatedCount: 1,
    applicantName: 'Bimala Rawat',
    applicantEmail: 'bimala@karnalimancho.example',
    createdAt: '2026-11-12T09:00:00.000Z',
    verifiedAt: '2026-11-13T14:30:00.000Z',
  },
]

export const initialUsersData = [
  // 2 Platform Administrators
  {
    uid: 'admin-platform-1',
    email: 'admin@nayasahara.org',
    aliases: ['admin@example.com', 'dhungana21@gmail.com'],
    password: 'Admin2026!',
    name: 'Platform Administrator',
    role: 'platform_admin',
    status: 'active',
    designation: 'Naya Sahara Platform Lead',
    createdAt: '2026-10-01T00:00:00.000Z',
  },
  {
    uid: 'admin-platform-2',
    email: 'supervisor@nayasahara.org',
    aliases: ['admin2@nayasahara.org', 'audit@nayasahara.org'],
    password: 'Admin2026!',
    name: 'Operations Supervisor',
    role: 'platform_admin',
    status: 'active',
    designation: 'Platform Operations & Compliance',
    createdAt: '2026-10-05T00:00:00.000Z',
  },
  // 2 NGO Administrators
  {
    uid: 'staff-asha-1',
    email: 'asha@ashasathi.example',
    aliases: ['contact@ashasathi.example', 'nayakiran@example.com'],
    password: 'AshaNgo2026!',
    name: 'Maya Sharma',
    role: 'ngo_admin',
    orgId: 'org-asha',
    orgName: 'Asha Sathi Nepal',
    designation: 'Senior Caseworker & Admin',
    status: 'active',
    createdAt: '2026-10-15T08:00:00.000Z',
  },
  {
    uid: 'staff-samjhana-1',
    email: 'samjhana@samjhana.example',
    aliases: ['contact@samjhana.example'],
    password: 'SamjhanaNgo2026!',
    name: 'Deepa Gurung',
    role: 'ngo_admin',
    orgId: 'org-samjhana',
    orgName: 'Samjhana Women’s Collective',
    designation: 'Community Coordinator & Admin',
    status: 'active',
    createdAt: '2026-10-20T09:00:00.000Z',
  },
  // 2 Woman Members
  {
    uid: 'mem-1',
    nickname: 'Sajilo',
    password: 'Member2026!',
    avatarId: 'avatar1',
    associatedOrgId: 'org-asha',
    associatedOrgName: 'Asha Sathi Nepal',
    caseWorkerId: 'staff-asha-1',
    caseWorkerName: 'Maya Sharma',
    role: 'member',
    status: 'active',
    joinedDate: 'Nov 2026',
    district: 'Lalitpur',
    interests: ['Tailoring', 'Handicrafts'],
    communityOptIn: true,
    showDistrict: true,
    showInterests: true,
    createdAt: '2026-11-01T10:00:00.000Z',
  },
  {
    uid: 'mem-2',
    nickname: 'Prakriti',
    password: 'Member2026!',
    avatarId: 'avatar2',
    associatedOrgId: 'org-samjhana',
    associatedOrgName: 'Samjhana Women’s Collective',
    caseWorkerId: 'staff-samjhana-1',
    caseWorkerName: 'Deepa Gurung',
    role: 'member',
    status: 'active',
    joinedDate: 'Nov 2026',
    district: 'Kathmandu',
    interests: ['Computer Basics', 'Cooking'],
    communityOptIn: true,
    showDistrict: true,
    showInterests: true,
    createdAt: '2026-11-05T12:00:00.000Z',
  },
]

export const initialHandoverCodesData = [
  // Fresh, Active Handover Codes (30-day intake validity)
  {
    code: 'NS-ASHA2026',
    orgId: 'org-asha',
    orgName: 'Asha Sathi Nepal',
    caseWorkerId: 'staff-asha-1',
    caseWorkerName: 'Maya Sharma',
    status: 'active',
    used: false,
    usedBy: null,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
  },
  {
    code: 'NS-SAMJHANA',
    orgId: 'org-samjhana',
    orgName: 'Samjhana Women’s Collective',
    caseWorkerId: 'staff-samjhana-1',
    caseWorkerName: 'Deepa Gurung',
    status: 'active',
    used: false,
    usedBy: null,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
  },
  // Superseded & Expired Codes (Replaced as requested)
  {
    code: 'NS-NEW2026',
    orgId: 'org-asha',
    orgName: 'Asha Sathi Nepal',
    caseWorkerId: 'staff-asha-1',
    caseWorkerName: 'Maya Sharma',
    status: 'expired',
    used: false,
    usedBy: null,
    createdAt: '2026-10-01T08:00:00.000Z',
    expiresAt: '2026-10-04T08:00:00.000Z',
  },
  {
    code: 'NS-HOPE01',
    orgId: 'org-samjhana',
    orgName: 'Samjhana Women’s Collective',
    caseWorkerId: 'staff-samjhana-1',
    caseWorkerName: 'Deepa Gurung',
    status: 'expired',
    used: false,
    usedBy: null,
    createdAt: '2026-10-01T08:00:00.000Z',
    expiresAt: '2026-10-04T08:00:00.000Z',
  },
  {
    code: 'NS-USED01',
    orgId: 'org-asha',
    orgName: 'Asha Sathi Nepal',
    caseWorkerId: 'staff-asha-1',
    caseWorkerName: 'Maya Sharma',
    status: 'used',
    used: true,
    usedBy: 'mem-1',
    createdAt: '2026-10-31T08:00:00.000Z',
    expiresAt: '2026-11-03T08:00:00.000Z',
  },
]

export const initialCasesData = [
  {
    id: 'case-1',
    memberId: 'mem-1',
    nickname: 'Sajilo',
    avatarId: 'avatar1',
    orgId: 'org-asha',
    caseWorkerId: 'staff-asha-1',
    caseWorkerName: 'Maya Sharma',
    status: 'Active Support',
    startDate: 'Nov 2, 2026',
    summary: 'Tailoring apprenticeship enrollment and civil documentation support.',
    timeline: [
      {
        id: 'tl-1',
        date: 'Nov 2, 2026',
        title: 'Initial Intake & Handover Completed',
        description: 'Completed onboarding interview, safe accommodation confirmed in Lalitpur.',
        memberVisible: true,
      },
      {
        id: 'tl-2',
        date: 'Nov 8, 2026',
        title: 'Enrolled in Silai Sathi Workshop',
        description: 'Received initial materials, scissors and introductory fabric measurements kit.',
        memberVisible: true,
      },
      {
        id: 'tl-3',
        date: 'Nov 18, 2026',
        title: 'Mid-term Progress Check',
        description: 'Basic garment cutting mastered with positive mentor review.',
        memberVisible: true,
      },
    ],
    notes: [
      {
        id: 'note-1',
        date: 'Nov 2, 2026',
        author: 'Maya Sharma',
        text: 'Welcome to Asha Sathi! Your support journey begins with safe housing and tailoring skill modules.',
        memberVisible: true,
      },
      {
        id: 'note-2',
        date: 'Nov 5, 2026',
        author: 'Maya Sharma',
        text: 'Internal caseworker note: Verified Lalitpur municipal ward recommendation and family communication consent.',
        memberVisible: false, // Strictly internal — not visible to woman
      },
      {
        id: 'note-3',
        date: 'Nov 18, 2026',
        author: 'Maya Sharma',
        text: 'Great attendance and consistent craftsmanship in the intermediate cutting unit.',
        memberVisible: true,
      },
      {
        id: 'note-4',
        date: 'Nov 20, 2026',
        author: 'Maya Sharma',
        text: 'Internal caseworker note: Coordinating with ward office for citizenship renewal paperwork next Tuesday.',
        memberVisible: false, // Strictly internal — not visible to woman
      },
    ],
    lastUpdated: '2026-11-20T14:30:00.000Z',
  },
  {
    id: 'case-2',
    memberId: 'mem-2',
    nickname: 'Prakriti',
    avatarId: 'avatar2',
    orgId: 'org-samjhana',
    caseWorkerId: 'staff-samjhana-1',
    caseWorkerName: 'Deepa Gurung',
    status: 'Active Support',
    startDate: 'Nov 6, 2026',
    summary: 'Digital literacy coaching and cooperative kitchen apprenticeship.',
    timeline: [
      {
        id: 'tl-21',
        date: 'Nov 6, 2026',
        title: 'Handover & Orientation',
        description: 'Introduction to Samjhana Women’s Collective and setting learning milestones.',
        memberVisible: true,
      },
      {
        id: 'tl-22',
        date: 'Nov 14, 2026',
        title: 'Computer Basics Module Started',
        description: 'Learning document typing, spreadsheet entry, and secure digital safety practices.',
        memberVisible: true,
      },
    ],
    notes: [
      {
        id: 'note-21',
        date: 'Nov 6, 2026',
        author: 'Deepa Gurung',
        text: 'Glad to have you with us! We have planned digital training classes every Monday and Thursday.',
        memberVisible: true,
      },
      {
        id: 'note-22',
        date: 'Nov 10, 2026',
        author: 'Deepa Gurung',
        text: 'Internal caseworker note: Participant showed interest in part-time catering cooperative; coordinating schedule.',
        memberVisible: false,
      },
      {
        id: 'note-23',
        date: 'Nov 22, 2026',
        author: 'Deepa Gurung',
        text: 'Completed first digital safety assignment. Progressing on mobile banking and account keeping.',
        memberVisible: true,
      },
    ],
    lastUpdated: '2026-11-22T16:00:00.000Z',
  },
]

export const initialNoticesData = [
  // Government Notices
  {
    id: 'notice-gov-1',
    title: 'Vocational Training Stipend Support Scheme (2083)',
    nepaliTitle: 'व्यावसायिक सीप तालिम छात्रवृत्ति सहयोग कार्यक्रम (२०८३)',
    source: 'gov',
    sourceType: 'government',
    sourceName: 'Ministry of Women, Children and Senior Citizens',
    refNumber: 'MWCSC-2083/04-A',
    category: 'Training',
    location: 'All Nepal',
    publicationDate: '2026-11-10T00:00:00.000Z',
    publishedAt: '2026-11-10T00:00:00.000Z',
    deadline: '2026-12-30T00:00:00.000Z',
    original: 'Eligible women transitioning into community reintegration may apply through verified local NGOs for quarterly skill training stipends covering transportation and learning kits in approved technical categories.',
    nepaliTranslation: 'समुदायमा पुनःस्थापना भइरहेका योग्य महिलाहरूले स्वीकृत प्राविधिक विधामा यातायात र सिकाइ सामग्री समेट्ने गरी त्रैमासिक सीप तालिम छात्रवृत्तिका लागि स्थानीय संस्थामार्फत आवेदन दिन सक्नेछन्।',
    englishTranslation: 'Eligible women transitioning into community reintegration may apply through verified local NGOs for quarterly skill training stipends covering transportation and learning kits in approved technical categories.',
    simplifiedSummary: 'स्वीकृत सीप तालिममा भाग लिने महिलाहरूका लागि यातायात र सिकाइ सामग्री खर्च समेट्ने सरकारी छात्रवृत्ति कार्यक्रम।',
    contactInstructions: 'Visit your local municipal social development division or contact an approved Naya Sahara partner NGO to assist with filing.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: null,
    rejectionReason: null,
  },
  {
    id: 'notice-gov-2',
    title: 'Free Legal Aid & Civil Documentation Clinic',
    nepaliTitle: 'निःशुल्क कानुनी सहायता तथा नागरिकता परामर्श शिविर',
    source: 'gov',
    sourceType: 'government',
    sourceName: 'National Legal Aid Commission',
    refNumber: 'NLAC-KTM-83/12',
    category: 'Legal Aid',
    location: 'Kathmandu Valley',
    publicationDate: '2026-11-14T00:00:00.000Z',
    publishedAt: '2026-11-14T00:00:00.000Z',
    deadline: '2026-12-15T00:00:00.000Z',
    original: 'Pro-bono advocates provide free consultation regarding missing identity documentation, property rights clarification, and civil appeals for women without independent financial means.',
    nepaliTranslation: 'आफ्नै आर्थिक स्रोत नभएका महिलाहरूका लागि हराएको पहिचानपत्र, सम्पत्ति अधिकार र देवानी मुद्दामा निःशुल्क कानुनी परामर्श उपलब्ध छ।',
    englishTranslation: 'Pro-bono advocates provide free consultation regarding missing identity documentation, property rights clarification, and civil appeals for women without independent financial means.',
    simplifiedSummary: 'नागरिकता, जन्मदर्ता र अन्य कानुनी कागजपत्र बनाउन निःशुल्क अधिवक्ता परामर्श।',
    contactInstructions: 'Direct walk-ins accepted every Friday at Kathmandu District Court Legal Aid desk, or ask your caseworker for advance appointment booking.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: null,
    rejectionReason: null,
  },
  {
    id: 'notice-gov-3',
    title: 'Emergency Reintegration Housing & Transitional Shelter Grant',
    nepaliTitle: 'आपतकालीन पुनःस्थापना आवास तथा अस्थायी आश्रय अनुदान',
    source: 'gov',
    sourceType: 'government',
    sourceName: 'Department of Social Welfare',
    refNumber: 'DSW-SHELTER-2083/02',
    category: 'Shelter',
    location: 'Bagmati & Gandaki',
    publicationDate: '2026-11-18T00:00:00.000Z',
    publishedAt: '2026-11-18T00:00:00.000Z',
    deadline: '2027-01-20T00:00:00.000Z',
    original: 'Municipal welfare boards announce transitional housing vouchers for vulnerable women without safe family lodging upon transition. Provides up to 30 days safe stay and meal subsidies.',
    nepaliTranslation: 'सुरक्षित पारिवारिक बासस्थान नभएका महिलाका लागि नगरपालिका कल्याणकारी बोर्डले ३० दिने निःशुल्क सुरक्षित आश्रय तथा खाना सुविधा उपलब्ध गराउने व्यवस्था गरेको छ।',
    englishTranslation: 'Municipal welfare boards announce transitional housing vouchers for vulnerable women without safe family lodging upon transition. Provides up to 30 days safe stay and meal subsidies.',
    simplifiedSummary: 'घरवारविहीन वा सुरक्षित बासस्थान नभएका महिलाका लागि ३० दिने निःशुल्क सुरक्षित आश्रय तथा खाना सुविधा।',
    contactInstructions: 'Apply through your assigned caseworker or municipal social welfare desk with your transition release certificate.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: null,
    rejectionReason: null,
  },
  {
    id: 'notice-gov-4',
    title: 'Micro-Enterprise Seed Capital & Tool Subsidy (2083)',
    nepaliTitle: 'साना उद्यम बिउपुँजी तथा उपकरण अनुदान (२०८३)',
    source: 'gov',
    sourceType: 'government',
    sourceName: 'Ministry of Industry, Commerce and Supplies',
    refNumber: 'MICS-SME-2083/11',
    category: 'Entrepreneurship',
    location: 'All Nepal',
    publicationDate: '2026-11-20T00:00:00.000Z',
    publishedAt: '2026-11-20T00:00:00.000Z',
    deadline: '2027-02-15T00:00:00.000Z',
    original: 'Small business support program providing matching equipment subsidies up to NPR 25,000 for women-led cooperatives and independent artisans producing local handicrafts and organic foods.',
    nepaliTranslation: 'स्थानीय हस्तकला तथा घरेलु उत्पादनमा संलग्न महिलाहरूलाई आफ्नै व्यवसाय सुरु गर्न रु. २५,००० सम्मको औजार तथा बिउपुँजी अनुदान कार्यक्रम।',
    englishTranslation: 'Small business support program providing matching equipment subsidies up to NPR 25,000 for women-led cooperatives and independent artisans producing local handicrafts and organic foods.',
    simplifiedSummary: 'आफ्नै सानो व्यवसाय सुरु गर्न चाहने महिलाहरूलाई रु. २५,००० सम्मको औजार तथा बिउपुँजी अनुदान।',
    contactInstructions: 'Submit a simple 1-page business plan through an approved partner NGO or local cottage industry office.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: null,
    rejectionReason: null,
  },
  // Published NGO Notices
  {
    id: 'notice-ngo-1',
    title: 'Silai Sathi Four-Week Tailoring & Artisan Workshop',
    nepaliTitle: 'सिलाइ साथी चार हप्ते आधारभूत सिलाइ तथा हस्तकला तालिम',
    source: 'ngo',
    sourceType: 'ngo',
    sourceName: 'Asha Sathi Nepal',
    refNumber: 'ASN-TRN-2026/08',
    category: 'Training',
    location: 'Lalitpur',
    publicationDate: '2026-11-12T00:00:00.000Z',
    publishedAt: '2026-11-12T00:00:00.000Z',
    deadline: '2026-12-20T00:00:00.000Z',
    original: 'Asha Sathi Nepal opens 12 seats for our beginner tailoring course. Includes cloth cutting, sewing machine maintenance, daily travel allowance, and a certificate upon graduation.',
    nepaliTranslation: 'आशा साथी नेपालले १२ जनाका लागि आधारभूत सिलाइ तालिम खुला गरेको छ। यसमा कपडा काट्ने, मेसिन मर्मत, दैनिक खाजा-भाडा र प्रमाणपत्र समावेश छ।',
    englishTranslation: 'Asha Sathi Nepal opens 12 seats for our beginner tailoring course. Includes cloth cutting, sewing machine maintenance, daily travel allowance, and a certificate upon graduation.',
    simplifiedSummary: 'कपडा कटिङ, सिलाइ र मेसिन चलाउन सिक्ने १२ जनाका लागि निःशुल्क व्यावहारिक तालिम।',
    contactInstructions: 'Contact Asha Sathi caseworkers via the Naya Sahara message desk or visit our Lalitpur center.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: 'org-asha',
    rejectionReason: null,
  },
  {
    id: 'notice-ngo-2',
    title: 'Inclusive Workplace Orientation & Kitchen Apprentice Vacancy',
    nepaliTitle: 'समावेशी कार्यस्थल अभिमुखीकरण तथा भान्छा प्रशिक्षार्थी अवसर',
    source: 'ngo',
    sourceType: 'ngo',
    sourceName: 'Samjhana Women’s Collective',
    refNumber: 'SWC-JOB-2026/03',
    category: 'Employment',
    location: 'Kathmandu',
    publicationDate: '2026-11-16T00:00:00.000Z',
    publishedAt: '2026-11-16T00:00:00.000Z',
    deadline: '2026-12-25T00:00:00.000Z',
    original: 'Partner cooperative cafe offers 3 paid kitchen assistant apprentice placements with friendly mentorship, flexible shifts, and on-the-job food safety training.',
    nepaliTranslation: 'सहयोगी सहकारी क्याफेमा मैत्रीपूर्ण वातावरण, लचिलो समय र खाना सुरक्षा तालिमसहित ३ जनाका लागि सशुल्क भान्छा सहायक अवसर।',
    englishTranslation: 'Partner cooperative cafe offers 3 paid kitchen assistant apprentice placements with friendly mentorship, flexible shifts, and on-the-job food safety training.',
    simplifiedSummary: 'लचिलो समय र मासिक पारिश्रमिकसहित क्याफेमा सहायक कामको अवसर।',
    contactInstructions: 'Send a conversation request to Samjhana Women’s Collective on Naya Sahara to arrange an introductory visit.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: 'org-samjhana',
    rejectionReason: null,
  },
  {
    id: 'notice-ngo-3',
    title: 'Safe Motherhood & Mental Health Peer Group Sessions',
    nepaliTitle: 'सुरक्षित मातृत्व तथा मानसिक स्वास्थ्य समूह परामर्श',
    source: 'ngo',
    sourceType: 'ngo',
    sourceName: 'Prerana Rehabilitation Foundation',
    refNumber: 'PRF-HLT-2026/05',
    category: 'Healthcare',
    location: 'Lalitpur',
    publicationDate: '2026-11-22T00:00:00.000Z',
    publishedAt: '2026-11-22T00:00:00.000Z',
    deadline: '2026-12-28T00:00:00.000Z',
    original: 'Weekly trauma recovery and maternal wellness support group sessions facilitated by registered counselors. Nutritious snacks and child-friendly play areas provided during sessions.',
    nepaliTranslation: 'दर्तावाला मनोपरामर्शदाताद्वारा सञ्चालित साप्ताहिक मानसिक स्वास्थ्य तथा मातृ स्याहार समूह सत्रहरू। सत्र अवधिमा पोषणयुक्त खाजा र बालमैत्री वातावरणको व्यवस्था।',
    englishTranslation: 'Weekly trauma recovery and maternal wellness support group sessions facilitated by registered counselors. Nutritious snacks and child-friendly play areas provided during sessions.',
    simplifiedSummary: 'मानसिक तनाव कम गर्न र शिशु स्याहारसम्बन्धी अनुभवी चिकित्सक तथा सहजकर्ताबाट निःशुल्क परामर्श सत्र।',
    contactInstructions: 'Register through your Naya Sahara caseworker or call Prerana clinic desk.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: 'org-prerana',
    rejectionReason: null,
  },
  {
    id: 'notice-ngo-4',
    title: 'Handloom Dhaka Weaving & Cooperative Market Fair',
    nepaliTitle: 'हाते तान ढाका बुनाइ तथा सहकारी मेला',
    source: 'ngo',
    sourceType: 'ngo',
    sourceName: 'Didi Bahini Foundation',
    refNumber: 'DBF-MKT-2026/01',
    category: 'Livelihoods',
    location: 'Butwal',
    publicationDate: '2026-11-24T00:00:00.000Z',
    publishedAt: '2026-11-24T00:00:00.000Z',
    deadline: '2027-01-10T00:00:00.000Z',
    original: 'Regional handicraft collective invites independent artisan women to display handwoven textiles, Dhaka shawls, and bamboo crafts at the Winter Community Trade Fair.',
    nepaliTranslation: 'क्षेत्रीय हस्तकला समूहले हिउँदे सामुदायिक मेलामा हाते बुनाइका कपडा, ढाकाका सल र बाँसका सामग्री प्रदर्शन गर्न महिला उद्यमीहरूलाई आमन्त्रण गर्दछ।',
    englishTranslation: 'Regional handicraft collective invites independent artisan women to display handwoven textiles, Dhaka shawls, and bamboo crafts at the Winter Community Trade Fair.',
    simplifiedSummary: 'हस्तकला उत्पादक महिलाहरूका लागि निःशुल्क स्टल र सोझै ग्राहकसँग व्यापार गर्ने अवसर।',
    contactInstructions: 'Book a free stall by contacting Didi Bahini Foundation caseworkers on Naya Sahara.',
    status: 'approved',
    publicationStatus: 'published',
    reviewStatus: 'approved',
    orgId: 'org-didi',
    rejectionReason: null,
  },
  // Under-Review Notices (for Admin Review Queue)
  {
    id: 'notice-gov-review-1',
    title: 'Winter Cold Wave Relief Blanket & Hygiene Kit Distribution Scheme',
    nepaliTitle: 'हिउँदे शीतलहर राहत कम्बल तथा सरसफाइ किट वितरण कार्यक्रम',
    source: 'gov',
    sourceType: 'government',
    sourceName: 'Department of Women and Children',
    refNumber: 'DWC-WINTER-2083/09',
    category: 'Aid',
    location: 'Kathmandu Valley & Terai',
    publicationDate: '2026-11-28T00:00:00.000Z',
    publishedAt: null,
    deadline: '2027-01-25T00:00:00.000Z',
    original: 'Public welfare scheme providing warm clothing, thermal blankets, and essential daily care kits for women transitioning into independent community residences.',
    nepaliTranslation: 'समुदायमा पुनःस्थापना भएका महिलाहरूका लागि न्यानो लत्ताकपडा, कम्बल र आवश्यक स्याहार सामग्री वितरण गर्ने सरकारी राहत कार्यक्रम।',
    englishTranslation: 'Public welfare scheme providing warm clothing, thermal blankets, and essential daily care kits for women transitioning into independent community residences.',
    simplifiedSummary: 'न्यानो लुगा र आवश्यक दैनिक किट वितरणसम्बन्धी सरकारी योजना।',
    contactInstructions: 'Requires administrative approval before displaying on the public and member notice board.',
    status: 'under_review',
    publicationStatus: 'under_review',
    reviewStatus: 'pending_review',
    orgId: null,
    rejectionReason: null,
  },
  {
    id: 'notice-gov-review-2',
    title: 'Community Vocational Cooperative Subsidy Grant (2083)',
    nepaliTitle: 'सामुदायिक सीपमूलक सहकारी अनुदान कार्यक्रम (२०८३)',
    source: 'gov',
    sourceType: 'government',
    sourceName: 'Ministry of Labour, Employment and Social Security',
    refNumber: 'MOLESS-COOP-83/03',
    category: 'Livelihoods',
    location: 'Gandaki & Bagmati',
    publicationDate: '2026-11-28T00:00:00.000Z',
    publishedAt: null,
    deadline: '2027-02-28T00:00:00.000Z',
    original: 'Matching grant support for registered women-led cooperative groups, providing tool subsidies and partial workshop lease support.',
    nepaliTranslation: 'महिला सहकारी समूहहरूका लागि उपकरण खरिद र कार्यशाला भाडामा अनुदान सहयोग।',
    englishTranslation: 'Matching grant support for registered women-led cooperative groups, providing tool subsidies and partial workshop lease support.',
    simplifiedSummary: 'सहकारीमार्फत सामूहिक व्यवसाय गर्ने महिलाहरूका लागि उपकरण र भाडा अनुदान।',
    contactInstructions: 'Review and approve for public portal listing.',
    status: 'under_review',
    publicationStatus: 'under_review',
    reviewStatus: 'pending_review',
    orgId: null,
    rejectionReason: null,
  },
  {
    id: 'notice-ngo-review-1',
    title: 'Basic Mobile & Computer Literacy Winter Session',
    nepaliTitle: 'आधारभूत कम्प्युटर तथा मोबाइल साक्षरता हिउँदे सत्र',
    source: 'ngo',
    sourceType: 'ngo',
    sourceName: 'Samjhana Women’s Collective',
    refNumber: 'SWC-DIG-2026/04',
    category: 'Education',
    location: 'Kathmandu',
    publicationDate: '2026-11-26T00:00:00.000Z',
    publishedAt: null,
    deadline: '2027-01-15T00:00:00.000Z',
    original: 'Free two-week introductory workshop covering smartphone banking, safe internet browsing, and resume writing for job applications.',
    nepaliTranslation: 'स्मार्टफोन बैंकिङ, सुरक्षित इन्टरनेट प्रयोग र जागिरको आवेदन लेख्न सिकाउने दुई हप्ते निःशुल्क कार्यशाला।',
    englishTranslation: 'Free two-week introductory workshop covering smartphone banking, safe internet browsing, and resume writing for job applications.',
    simplifiedSummary: 'मोबाइल र कम्प्युटर चलाउन सिक्ने उपयोगी हिउँदे कक्षा।',
    contactInstructions: 'Review and approve for publication on the public notice board.',
    status: 'under_review',
    publicationStatus: 'under_review',
    reviewStatus: 'pending_review',
    orgId: 'org-samjhana',
    rejectionReason: null,
  },
  {
    id: 'notice-ngo-review-2',
    title: 'Two-Wheeler Maintenance & Electrical Repair Cohort',
    nepaliTitle: 'दुईपाङ्ग्रे सवारी मर्मत तथा आधारभूत विद्युतीय तालिम',
    source: 'ngo',
    sourceType: 'ngo',
    sourceName: 'Asha Sathi Nepal',
    refNumber: 'ASN-TECH-2026/02',
    category: 'Training',
    location: 'Lalitpur',
    publicationDate: '2026-11-27T00:00:00.000Z',
    publishedAt: null,
    deadline: '2027-01-20T00:00:00.000Z',
    original: 'Comprehensive practical training cohort for women interested in vehicle maintenance and domestic electrical wiring, with travel stipend.',
    nepaliTranslation: 'सवारी मर्मत र घरेलु बिजुली जडानमा रुचि भएका महिलाहरूका लागि छात्रवृत्तिसहितको व्यावहारिक तालिम।',
    englishTranslation: 'Comprehensive practical training cohort for women interested in vehicle maintenance and domestic electrical wiring, with travel stipend.',
    simplifiedSummary: 'स्कुटर-साइकल मर्मत र घरायसी बिजुली काम सिक्ने व्यावहारिक तालिम।',
    contactInstructions: 'Submitted for platform administrator review.',
    status: 'under_review',
    publicationStatus: 'under_review',
    reviewStatus: 'pending_review',
    orgId: 'org-asha',
    rejectionReason: null,
  },
  // Draft NGO Notice (for NGO workspace)
  {
    id: 'notice-ngo-draft-1',
    title: 'Handmade Soap & Incense Production Workshop (Draft)',
    nepaliTitle: 'हस्तनिर्मित साबुन तथा धुप उत्पादन तालिम (मस्यौदा)',
    source: 'ngo',
    sourceType: 'ngo',
    sourceName: 'Asha Sathi Nepal',
    refNumber: 'ASN-DRAFT-09',
    category: 'Entrepreneurship',
    location: 'Lalitpur',
    publicationDate: '2026-11-27T00:00:00.000Z',
    publishedAt: null,
    deadline: '2027-01-30T00:00:00.000Z',
    original: 'Draft proposal for micro-enterprise cottage training with home production raw materials.',
    nepaliTranslation: 'घरेलु उत्पादनका कच्चा पदार्थसहित साना उद्यम तालिमको मस्यौदा प्रस्ताव।',
    englishTranslation: 'Draft proposal for micro-enterprise cottage training with home production raw materials.',
    simplifiedSummary: 'घरमै गर्न सकिने साना उद्यम सीप तालिम।',
    contactInstructions: 'Pending internal caseworker schedule finalization.',
    status: 'draft',
    publicationStatus: 'draft',
    reviewStatus: 'pending',
    orgId: 'org-asha',
    rejectionReason: null,
  },
]

export const initialOpportunitiesData = [
  {
    id: 'opp-1',
    title: 'Tailoring & Garment Construction Apprenticeship',
    nepaliTitle: 'सिलाइ तथा कपडा निर्माण प्रशिक्षार्थी तालिम',
    type: 'Vocational training',
    category: 'Vocational training',
    provider: 'Asha Sathi Nepal',
    location: 'Lalitpur (Patan)',
    deadline: 'Dec 20, 2026',
    description: 'Beginner-friendly four-week training with provided materials, sewing machine practice, and starter toolkit assistance upon completion.',
    nepaliDescription: 'सामग्रीसहित चार हप्ताको आधारभूत सिलाइ तालिम, मेसिन अभ्यास र समापनमा प्रारम्भिक सामग्री सहयोग।',
    eligibility: 'Women transitioning to independent livelihood; no prior sewing experience required.',
    instructions: 'Request connection through Naya Sahara or visit Asha Sathi center with your caseworker handover slip.',
  },
  {
    id: 'opp-2',
    title: 'Community Cooperative Kitchen Assistant',
    nepaliTitle: 'सामुदायिक सहकारी भान्छा सहायक',
    type: 'Employment',
    category: 'Employment',
    provider: 'Samjhana Women’s Collective',
    location: 'Kathmandu (Baneshwor)',
    deadline: 'Applications open ongoing',
    description: 'Part-time morning shifts preparing lunches for cooperative schools. Friendly supervision, fair hourly pay, and daily meal provided.',
    nepaliDescription: 'सहकारी विद्यालयका लागि दिवा खाजा तयार गर्ने पार्ट-टाइम बिहानी काम। उचित पारिश्रमिक र खानाको व्यवस्था।',
    eligibility: 'Open to registered Naya Sahara members seeking reliable part-time income.',
    instructions: 'Message Samjhana Women’s Collective on Naya Sahara to arrange an informal trial shift.',
  },
  {
    id: 'opp-3',
    title: 'Foundational Digital & Financial Literacy Class',
    nepaliTitle: 'आधारभूत डिजिटल तथा वित्तीय साक्षरता कक्षा',
    type: 'Financial literacy',
    category: 'Financial literacy',
    provider: 'Samjhana Women’s Collective',
    location: 'Kathmandu & Online',
    deadline: 'Jan 10, 2027',
    description: 'Learn smartphone banking, bill payments, digital security, and basic household budgeting in a supportive, judgment-free environment.',
    nepaliDescription: 'स्मार्टफोनबाट बैंकिङ, महसुल भुक्तानी र घरायसी बजेट व्यवस्थापन सिक्ने सहयोगी कक्षा।',
    eligibility: 'Any woman with access to a basic smartphone.',
    instructions: 'Enroll directly through the notices directory or contact your caseworker.',
  },
  {
    id: 'opp-4',
    title: 'Micro-Enterprise Seed Capital Grant & Mentorship',
    nepaliTitle: 'साना उद्यम बीउ पुँजी अनुदान तथा परामर्श',
    type: 'Entrepreneurship',
    category: 'Entrepreneurship',
    provider: 'Women Entrepreneurs Support Fund',
    location: 'Kathmandu Valley',
    deadline: 'Jan 25, 2027',
    description: 'Small grants (NPR 15,000–30,000) for tea stalls, tailoring corners, or kitchen gardening, coupled with weekly bookkeeping guidance.',
    nepaliDescription: 'चिया पसल, सिलाइ वा तरकारी खेतीका लागि साना अनुदान (रु. १५,०००–३०,०००) र साप्ताहिक परामर्श।',
    eligibility: 'Must have completed an accredited vocational course or possess verifiable craft experience.',
    instructions: 'Submit a simple one-page plan with recommendation from an approved Naya Sahara NGO.',
  },
  {
    id: 'opp-5',
    title: 'Secondary Education & Open Schooling Enrollment',
    nepaliTitle: 'माध्यमिक खुला विद्यालय भर्ना सहयोग',
    type: 'Education',
    category: 'Education',
    provider: 'Open Learning Nepal Support Desk',
    location: 'Lalitpur & Kathmandu',
    deadline: 'Feb 15, 2027',
    description: 'Assistance registering for flexible government open school exams (SEE equivalency) with free evening tuition and textbooks.',
    nepaliDescription: 'निःशुल्क साँझको ट्युसन र पाठ्यपुस्तकसहित खुला विद्यालय एसईई समकक्ष परीक्षा भर्ना सहयोग।',
    eligibility: 'Adult learners wishing to complete basic or secondary school education.',
    instructions: 'Drop in to Chetana Mahila Kendra on Tuesdays for educational assessment.',
  },
  {
    id: 'opp-6',
    title: 'Mother & Child Nutrition & Wellness Support Circle',
    nepaliTitle: 'आमा तथा शिशु पोषण र स्वास्थ्य सहयोग समूह',
    type: 'Support programmes',
    category: 'Support programmes',
    provider: 'Prerana Rehabilitation Foundation',
    location: 'Lalitpur',
    deadline: 'Every Thursday',
    description: 'Weekly peer check-ins with pediatric nurses, infant nutrition packages, and supportive maternal recovery circles.',
    nepaliDescription: 'बालरोग नर्ससँग साप्ताहिक भेट, शिशु पोषण सामग्री र आमाहरूका लागि सहयोगी स्वास्थ्य समूह।',
    eligibility: 'Mothers with young children under 5 years.',
    instructions: 'Coordinate through your caseworker or contact Prerana Foundation on Naya Sahara.',
  },
  {
    id: 'opp-7',
    title: 'Artisan Paper Crafting & Gift Packaging Skills',
    nepaliTitle: 'नेपाली हाते कागज तथा उपहार प्याकेजिङ सीप',
    type: 'Skills development',
    category: 'Skills development',
    provider: 'Asha Sathi Nepal',
    location: 'Bhaktapur',
    deadline: 'Jan 5, 2027',
    description: 'Traditional Lokta handmade paper products and decorative box craft training with guaranteed cooperative purchase of finished goods.',
    nepaliDescription: 'तयार सामानको सहकारी खरिद सुनिश्चिततासहित नेपाली हाते कागज र उपहार बक्स निर्माण तालिम।',
    eligibility: 'No prerequisites; flexible morning or afternoon batches available.',
    instructions: 'Apply through Asha Sathi Nepal notice board or ask your caseworker.',
  },
]

export const initialConversationsData = [
  {
    id: 'conv-1',
    participants: ['mem-1', 'org-asha'],
    participantDetails: {
      'mem-1': {
        name: 'Sajilo',
        avatar: IMAGE_PATHS.avatars.avatar1,
        role: 'member',
        subtitle: 'Community Peer · Lalitpur',
      },
      'org-asha': {
        name: 'Asha Sathi Nepal',
        avatar: IMAGE_PATHS.ngos.ngo1,
        role: 'ngo',
        subtitle: 'Skills & Reintegration · Lalitpur',
      },
    },
    status: 'accepted',
    initiatedBy: 'mem-1',
    type: 'ngo',
    lastMessage: 'Your starter tailoring kit has arrived at our Lalitpur branch.',
    lastMessageAt: '2026-11-20T10:15:00.000Z',
    unreadCount: { 'mem-1': 0, 'org-asha': 0 },
    messages: [
      {
        id: 'msg-1',
        senderId: 'mem-1',
        senderName: 'Sajilo',
        text: 'Namaste Maya di, I had a question about the class timing on Thursday.',
        timestamp: '2026-11-19T09:00:00.000Z',
        read: true,
      },
      {
        id: 'msg-2',
        senderId: 'org-asha',
        senderName: 'Maya Sharma (Asha Sathi)',
        text: 'Namaste Sajilo! The Thursday cutting batch starts at 11:00 AM as usual.',
        timestamp: '2026-11-19T09:30:00.000Z',
        read: true,
      },
      {
        id: 'msg-3',
        senderId: 'org-asha',
        senderName: 'Maya Sharma (Asha Sathi)',
        text: 'Your starter tailoring kit has arrived at our Lalitpur branch.',
        timestamp: '2026-11-20T10:15:00.000Z',
        read: true,
      },
    ],
  },
  {
    id: 'conv-2',
    participants: ['mem-1', 'mem-2'],
    participantDetails: {
      'mem-1': {
        name: 'Sajilo',
        avatar: IMAGE_PATHS.avatars.avatar1,
        role: 'member',
        subtitle: 'Community Peer · Lalitpur',
      },
      'mem-2': {
        name: 'Prakriti',
        avatar: IMAGE_PATHS.avatars.avatar2,
        role: 'member',
        subtitle: 'Community Peer · Kathmandu',
      },
    },
    status: 'accepted',
    initiatedBy: 'mem-2',
    type: 'member',
    lastMessage: 'Good luck with the class! Let us catch up on Saturday.',
    lastMessageAt: '2026-11-21T15:00:00.000Z',
    unreadCount: { 'mem-1': 0, 'mem-2': 0 },
    messages: [
      {
        id: 'msg-201',
        senderId: 'mem-2',
        senderName: 'Prakriti',
        text: 'Namaste! I saw your profile in the community directory. How is the tailoring going?',
        timestamp: '2026-11-21T14:30:00.000Z',
        read: true,
      },
      {
        id: 'msg-202',
        senderId: 'mem-1',
        senderName: 'Sajilo',
        text: 'Namaste Prakriti! It is going well, learning pattern cutting this week.',
        timestamp: '2026-11-21T14:45:00.000Z',
        read: true,
      },
      {
        id: 'msg-203',
        senderId: 'mem-2',
        senderName: 'Prakriti',
        text: 'Good luck with the class! Let us catch up on Saturday.',
        timestamp: '2026-11-21T15:00:00.000Z',
        read: true,
      },
    ],
  },
  {
    id: 'conv-3',
    participants: ['mem-2', 'org-samjhana'],
    participantDetails: {
      'mem-2': {
        name: 'Prakriti',
        avatar: IMAGE_PATHS.avatars.avatar2,
        role: 'member',
        subtitle: 'Community Peer · Kathmandu',
      },
      'org-samjhana': {
        name: 'Samjhana Women’s Collective',
        avatar: IMAGE_PATHS.ngos.ngo3,
        role: 'ngo',
        subtitle: 'Employment & Peer Support · Kathmandu',
      },
    },
    status: 'accepted',
    initiatedBy: 'mem-2',
    type: 'ngo',
    lastMessage: 'See you on Monday for the computer basics session.',
    lastMessageAt: '2026-11-23T11:00:00.000Z',
    unreadCount: { 'mem-2': 0, 'org-samjhana': 0 },
    messages: [
      {
        id: 'msg-301',
        senderId: 'mem-2',
        senderName: 'Prakriti',
        text: 'Hello Deepa ma’am, I have completed the registration form for the kitchen shift.',
        timestamp: '2026-11-23T10:00:00.000Z',
        read: true,
      },
      {
        id: 'msg-302',
        senderId: 'org-samjhana',
        senderName: 'Deepa Gurung (Samjhana)',
        text: 'See you on Monday for the computer basics session.',
        timestamp: '2026-11-23T11:00:00.000Z',
        read: true,
      },
    ],
  },
]

export const initialAdminActivityData = [
  {
    id: 'act-1',
    timestamp: '2026-10-16T10:30:00.000Z',
    actor: 'Platform Administrator',
    action: 'Verified Organization',
    target: 'Asha Sathi Nepal (org-asha)',
    details: 'Reviewed municipal registration credentials and approved public profile.',
  },
  {
    id: 'act-2',
    timestamp: '2026-10-21T11:00:00.000Z',
    actor: 'Platform Administrator',
    action: 'Verified Organization',
    target: 'Samjhana Women’s Collective (org-samjhana)',
    details: 'Approved employment cooperative verification and caseworker accounts.',
  },
  {
    id: 'act-3',
    timestamp: '2026-11-10T00:00:00.000Z',
    actor: 'Platform Administrator',
    action: 'Published Government Notice',
    target: 'Vocational Training Stipend Support Scheme (2083)',
    details: 'Standardized source reference MWCSC-2083/04-A and published with Nepali translation.',
  },
  {
    id: 'act-4',
    timestamp: '2026-11-12T10:00:00.000Z',
    actor: 'Platform Administrator',
    action: 'Approved NGO Notice',
    target: 'Silai Sathi Four-Week Tailoring Workshop (org-asha)',
    details: 'Reviewed content, verified non-discriminatory criteria, and published to directory.',
  },
]

// ─── LOCAL STORAGE INITIALIZATION & STORE ACCESS ─────────────────────────────

function createInitialStore() {
  return {
    version: '1.0',
    organizations: initialOrganizationsData,
    users: initialUsersData,
    handoverCodes: initialHandoverCodesData,
    cases: initialCasesData,
    notices: initialNoticesData,
    opportunities: initialOpportunitiesData,
    conversations: initialConversationsData,
    activityLog: initialAdminActivityData,
    currentUser: null,
  }
}

export function getStore() {
  if (typeof window === 'undefined') return createInitialStore()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const init = createInitialStore()
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(init))
      return init
    }
    const parsed = JSON.parse(raw)
    // Guarantee arrays exist if upgrading
    if (!parsed.organizations || parsed.organizations.length < 5) {
      parsed.organizations = initialOrganizationsData
    } else {
      const initialMap = new Map(initialOrganizationsData.map((o) => [o.id, o.logoUrl]))
      parsed.organizations = parsed.organizations.map((org) => {
        const updatedLogo = initialMap.get(org.id)
        if (updatedLogo && org.logoUrl !== updatedLogo) {
          return { ...org, logoUrl: updatedLogo }
        }
        return org
      })
    }
    if (!parsed.opportunities || parsed.opportunities.length < 5) {
      parsed.opportunities = initialOpportunitiesData
    }
    if (!parsed.notices || parsed.notices.length < 10) {
      const existingIds = new Set((parsed.notices || []).map((n) => n.id))
      const missing = initialNoticesData.filter((n) => !existingIds.has(n.id))
      parsed.notices = [...(parsed.notices || []), ...missing]
    }
    if (!parsed.cases) parsed.cases = initialCasesData
    if (!parsed.users) {
      parsed.users = initialUsersData
    } else {
      // Ensure all initial demo users exist and have up-to-date credentials
      const existingUserUids = new Set(parsed.users.map((u) => u.uid))
      const missingUsers = initialUsersData.filter((u) => !existingUserUids.has(u.uid))
      if (missingUsers.length > 0) {
        parsed.users = [...parsed.users, ...missingUsers]
      }
    }
    if (!parsed.handoverCodes) {
      parsed.handoverCodes = initialHandoverCodesData
    } else {
      // Ensure fresh active demo codes exist and expired ones are invalidated
      const existingCodeMap = new Map(parsed.handoverCodes.map((c) => [c.code, c]))
      const missingCodes = initialHandoverCodesData.filter((c) => !existingCodeMap.has(c.code))
      parsed.handoverCodes = [...parsed.handoverCodes, ...missingCodes].map((c) => {
        if (c.code === 'NS-NEW2026' || c.code === 'NS-HOPE01') {
          return { ...c, status: 'expired', expiresAt: '2026-10-04T08:00:00.000Z' }
        }
        return c
      })
    }
    if (!parsed.conversations) parsed.conversations = initialConversationsData
    if (!parsed.activityLog) parsed.activityLog = initialAdminActivityData
    return parsed
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[localStore] Failed reading localStorage, resetting to initial', err)
    const init = createInitialStore()
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(init)) } catch { /* ignore */ }
    return init
  }
}

export function saveStore(store) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    window.dispatchEvent(new CustomEvent(EVENT_KEY, { detail: store }))
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[localStore] Failed saving to localStorage', err)
  }
}

export function resetLocalStore() {
  const init = createInitialStore()
  saveStore(init)
  return init
}

export function subscribeToStore(callback) {
  if (typeof window === 'undefined') return () => {}
  const handler = (event) => callback(event.detail || getStore())
  window.addEventListener(EVENT_KEY, handler)
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) callback(getStore())
  })
  return () => {
    window.removeEventListener(EVENT_KEY, handler)
  }
}

// ─── AUTHENTICATION OPERATIONS ───────────────────────────────────────────────

export function localLoginMember({ nickname, password }) {
  const store = getStore()
  const trimmed = String(nickname || '').trim()
  const user = store.users.find(
    (u) => u.role === 'member' && u.nickname.toLowerCase() === trimmed.toLowerCase()
  )
  if (!user) {
    return { ok: false, error: 'Nickname not found. Please check your nickname or register.' }
  }
  if (user.password !== password) {
    return { ok: false, error: 'Incorrect password.' }
  }
  store.currentUser = { ...user }
  saveStore(store)
  return { ok: true, user: { ...user } }
}

export function localLoginStaff({ email, password }) {
  const store = getStore()
  const trimmed = String(email || '').trim().toLowerCase()
  const user = store.users.find((u) => {
    if (u.role !== 'platform_admin' && u.role !== 'ngo_admin') return false
    if (u.email && u.email.toLowerCase() === trimmed) return true
    if (Array.isArray(u.aliases) && u.aliases.some((a) => a.toLowerCase() === trimmed)) return true
    return false
  })
  if (!user) {
    return { ok: false, error: 'Account not found with this email address.' }
  }
  if (user.password !== password) {
    return { ok: false, error: 'Incorrect password.' }
  }
  store.currentUser = { ...user }
  saveStore(store)
  return { ok: true, user: { ...user } }
}

export function localProvisionAdmin({ setupKey, name, email, password }) {
  const store = getStore()
  const trimmedKey = String(setupKey || '').trim().toUpperCase()
  const validKeys = new Set(['NS-ADMIN-SETUP-2026', 'NAYA-SAHARA-ADMIN-SECRET', 'NS-ADMIN2026'])
  if (!validKeys.has(trimmedKey)) {
    return { ok: false, error: 'Invalid or unauthorized administrator setup key.' }
  }

  const trimmedEmail = String(email || '').trim().toLowerCase()
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { ok: false, error: 'A valid email address is required.' }
  }

  if (!password || password.length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters.' }
  }

  const existing = store.users.find((u) => u.email && u.email.toLowerCase() === trimmedEmail)
  if (existing) {
    return { ok: false, error: 'An account with this email address already exists.' }
  }

  const newAdmin = {
    uid: `admin-${Date.now()}`,
    email: trimmedEmail,
    name: (name || '').trim() || 'Platform Administrator',
    password,
    role: 'platform_admin',
    status: 'active',
    designation: 'Platform Administrator',
    createdAt: new Date().toISOString(),
  }

  store.users.push(newAdmin)
  store.currentUser = { ...newAdmin }
  saveStore(store)
  return { ok: true, user: { ...newAdmin } }
}

export function localRegisterMember({ code, nickname, password, avatarId }) {
  const store = getStore()
  const normalizedCode = String(code || '').trim().toUpperCase()

  // 1. Find handover code
  const codeIndex = store.handoverCodes.findIndex((c) => c.code === normalizedCode)
  if (codeIndex === -1) {
    return { ok: false, error: 'Invalid handover code. Please check and try again.' }
  }

  const handover = store.handoverCodes[codeIndex]
  if (handover.used || handover.status === 'used') {
    return { ok: false, error: 'This handover code has already been used. Please ask your NGO for a new code.' }
  }
  if (handover.status === 'expired' || (handover.expiresAt && new Date(handover.expiresAt) < new Date())) {
    return { ok: false, error: 'This handover code has expired. Please ask your NGO for a new code.' }
  }
  if (handover.status !== 'active') {
    return { ok: false, error: 'This handover code is no longer active.' }
  }

  // 2. Check nickname uniqueness
  const nicknameExists = store.users.some(
    (u) => u.role === 'member' && u.nickname.toLowerCase() === nickname.trim().toLowerCase()
  )
  if (nicknameExists) {
    return { ok: false, error: 'This nickname is already in use. Please choose another.' }
  }

  const newMemberId = `mem-${Date.now()}`

  // 3. Mark handover code as used
  store.handoverCodes[codeIndex] = {
    ...handover,
    status: 'used',
    used: true,
    usedBy: newMemberId,
    usedAt: new Date().toISOString(),
  }

  // 4. Create new member
  const newMember = {
    uid: newMemberId,
    nickname: nickname.trim(),
    password,
    avatarId: avatarId || 'avatar1',
    associatedOrgId: handover.orgId,
    associatedOrgName: handover.orgName,
    caseWorkerId: handover.caseWorkerId,
    caseWorkerName: handover.caseWorkerName,
    role: 'member',
    status: 'active',
    joinedDate: 'Nov 2026',
    district: '',
    interests: [],
    communityOptIn: false,
    showDistrict: true,
    showInterests: true,
    createdAt: new Date().toISOString(),
  }
  store.users.push(newMember)

  // 5. Create starter case for member associated with this NGO
  const newCase = {
    id: `case-${Date.now()}`,
    memberId: newMemberId,
    nickname: newMember.nickname,
    avatarId: newMember.avatarId,
    orgId: handover.orgId,
    caseWorkerId: handover.caseWorkerId,
    caseWorkerName: handover.caseWorkerName,
    status: 'Active Support',
    startDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    summary: 'New member registration via verified handover code.',
    timeline: [
      {
        id: `tl-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        title: 'Member Account Created',
        description: `Successfully redeemed handover code ${normalizedCode} issued by ${handover.orgName}.`,
        memberVisible: true,
      },
    ],
    notes: [
      {
        id: `note-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        author: handover.caseWorkerName,
        text: 'Welcome to Naya Sahara! Your caseworker is here to support you.',
        memberVisible: true,
      },
      {
        id: `note-${Date.now()}-int`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        author: handover.caseWorkerName,
        text: `Internal caseworker record: Handover code ${normalizedCode} consumed successfully.`,
        memberVisible: false,
      },
    ],
    lastUpdated: new Date().toISOString(),
  }
  store.cases.push(newCase)

  // 6. Update organization associated count
  const orgIndex = store.organizations.findIndex((o) => o.id === handover.orgId)
  if (orgIndex !== -1) {
    store.organizations[orgIndex].associatedCount = (store.organizations[orgIndex].associatedCount || 0) + 1
  }

  // 7. Auto-login new member
  store.currentUser = { ...newMember }
  saveStore(store)
  return { ok: true, user: { ...newMember } }
}

export function localLogout() {
  const store = getStore()
  store.currentUser = null
  saveStore(store)
  return { ok: true }
}

export function localGetCurrentUser() {
  const store = getStore()
  return store.currentUser
}

export function localUpdateMemberProfile(updates) {
  const store = getStore()
  if (!store.currentUser || store.currentUser.role !== 'member') {
    return { ok: false, error: 'Unauthorized' }
  }
  const uid = store.currentUser.uid
  const userIndex = store.users.findIndex((u) => u.uid === uid)
  if (userIndex === -1) return { ok: false, error: 'User not found' }

  const updated = {
    ...store.users[userIndex],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  store.users[userIndex] = updated
  store.currentUser = { ...updated }

  // Update cases nickname/avatar if changed
  if (updates.nickname || updates.avatarId) {
    store.cases.forEach((c) => {
      if (c.memberId === uid) {
        if (updates.nickname) c.nickname = updates.nickname
        if (updates.avatarId) c.avatarId = updates.avatarId
      }
    })
  }

  saveStore(store)
  return { ok: true, user: updated }
}

// ─── ORGANIZATIONS CRUD ──────────────────────────────────────────────────────

export function localGetOrganizations() {
  const store = getStore()
  return store.organizations
}

export function localGetOrganizationById(id) {
  const store = getStore()
  return store.organizations.find((o) => o.id === id) || null
}

export function localApplyOrganization(payload) {
  const store = getStore()
  const orgId = `org-${Date.now().toString(36)}`
  const newOrg = {
    id: orgId,
    name: payload.name.trim(),
    location: payload.location || 'Kathmandu',
    category: payload.category || 'Reintegration & Support',
    focus: payload.focus || '',
    shortDescription: payload.shortDescription || payload.description || payload.focus || '',
    mission: payload.mission || 'Supporting women in transition with practical care.',
    areasOfSupport: payload.areasOfSupport || (payload.workArea ? [payload.workArea] : ['Community Support']),
    services: payload.services || ['Practical casework', 'Community referrals'],
    districtsServed: [payload.location || 'Kathmandu'],
    contactPhone: payload.contactPhone || '',
    contactEmail: payload.contactEmail || payload.adminEmail || '',
    website: payload.website || '',
    programmes: ['General Reintegration Support'],
    status: 'pending',
    verificationStatus: 'pending',
    logoUrl: IMAGE_PLACEHOLDERS.ngo,
    caseworkerCount: 1,
    associatedCount: 0,
    applicantName: payload.applicantName || payload.contactPerson || 'Applicant',
    applicantEmail: payload.applicantEmail || payload.contactEmail || '',
    createdAt: new Date().toISOString(),
    verifiedAt: null,
  }
  store.organizations.push(newOrg)

  // Create corresponding staff user for login
  if (payload.applicantPassword) {
    const newStaff = {
      uid: `staff-${Date.now()}`,
      email: (payload.applicantEmail || payload.contactEmail).trim(),
      password: payload.applicantPassword,
      name: payload.applicantName || payload.contactPerson || 'Staff Admin',
      role: 'ngo_admin',
      orgId,
      orgName: newOrg.name,
      designation: 'Applicant & Lead Caseworker',
      status: 'pending_verification',
      createdAt: new Date().toISOString(),
    }
    store.users.push(newStaff)
  }

  // Log admin activity
  store.activityLog.unshift({
    id: `act-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actor: payload.applicantName || 'NGO Applicant',
    action: 'Submitted Organization Registration',
    target: newOrg.name,
    details: `Application received for ${newOrg.location}; pending Platform Admin review.`,
  })

  saveStore(store)
  return { ok: true, orgId, organization: newOrg }
}

export function localUpdateOrganization(orgId, updates) {
  const store = getStore()
  const index = store.organizations.findIndex((o) => o.id === orgId)
  if (index === -1) return { ok: false, error: 'Organization not found' }
  store.organizations[index] = {
    ...store.organizations[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveStore(store)
  return { ok: true, organization: store.organizations[index] }
}

export function localReviewOrganization(orgId, { action, reason = '' }) {
  const store = getStore()
  const index = store.organizations.findIndex((o) => o.id === orgId)
  if (index === -1) return { ok: false, error: 'Organization not found' }
  const org = store.organizations[index]

  if (action === 'approve') {
    org.status = 'approved'
    org.verificationStatus = 'verified'
    org.verifiedAt = new Date().toISOString()
    org.rejectionReason = null

    // Activate any pending staff for this org
    store.users.forEach((u) => {
      if (u.orgId === orgId) u.status = 'active'
    })

    store.activityLog.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: 'Platform Administrator',
      action: 'Verified Organization',
      target: org.name,
      details: 'Approved public profile and activated organization workspace.',
    })
  } else if (action === 'reject') {
    org.status = 'rejected'
    org.verificationStatus = 'rejected'
    org.rejectionReason = reason

    store.activityLog.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: 'Platform Administrator',
      action: 'Rejected Organization Application',
      target: org.name,
      details: `Rejection reason: ${reason || 'Criteria not met'}`,
    })
  }

  saveStore(store)
  return { ok: true, organization: org }
}

// ─── HANDOVER CODES ──────────────────────────────────────────────────────────

export function localIssueHandoverCode(orgId, staffUser) {
  const store = getStore()
  const org = store.organizations.find((o) => o.id === orgId)
  if (!org) return { ok: false, error: 'Organization not found' }

  // Generate 6-char random alphanumeric
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let randomPart = ''
  for (let i = 0; i < 6; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  const code = `NS-${randomPart}`

  const newCode = {
    code,
    orgId,
    orgName: org.name,
    caseWorkerId: staffUser?.uid || 'staff-asha-1',
    caseWorkerName: staffUser?.name || 'Caseworker',
    status: 'active',
    used: false,
    usedBy: null,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
  }
  store.handoverCodes.unshift(newCode)
  saveStore(store)
  return { ok: true, code: newCode }
}

export function localGetHandoverCodes(orgId) {
  const store = getStore()
  return store.handoverCodes.filter((c) => !orgId || c.orgId === orgId)
}

// ─── CASES & CASEWORKER NOTES ────────────────────────────────────────────────

export function localGetCases(orgId) {
  const store = getStore()
  return store.cases.filter((c) => !orgId || c.orgId === orgId)
}

export function localGetMemberCase(memberId) {
  const store = getStore()
  const found = store.cases.find((c) => c.memberId === memberId)
  if (!found) return null

  // Ensure member only sees memberVisible notes and timeline
  return {
    ...found,
    timeline: (found.timeline || []).filter((t) => t.memberVisible !== false),
    notes: (found.notes || []).filter((n) => n.memberVisible === true),
  }
}

export function localAddCaseNote(caseId, { author, text, memberVisible = true }) {
  const store = getStore()
  const caseItem = store.cases.find((c) => c.id === caseId)
  if (!caseItem) return { ok: false, error: 'Case not found' }

  const newNote = {
    id: `note-${Date.now()}`,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    author,
    text,
    memberVisible: Boolean(memberVisible),
  }
  if (!caseItem.notes) caseItem.notes = []
  caseItem.notes.push(newNote)
  caseItem.lastUpdated = new Date().toISOString()

  saveStore(store)
  return { ok: true, note: newNote, case: caseItem }
}

export function localUpdateCaseStatus(caseId, { status, summary, caseworkerName }) {
  const store = getStore()
  const caseItem = store.cases.find((c) => c.id === caseId)
  if (!caseItem) return { ok: false, error: 'Case not found' }

  if (status) caseItem.status = status
  if (summary) caseItem.summary = summary
  if (caseworkerName) caseItem.caseWorkerName = caseworkerName
  caseItem.lastUpdated = new Date().toISOString()

  saveStore(store)
  return { ok: true, case: caseItem }
}

// ─── NOTICES CRUD & WORKFLOW ─────────────────────────────────────────────────

export function localGetNotices() {
  const store = getStore()
  return store.notices
}

export function localCreateNotice(noticeData) {
  const store = getStore()
  const id = `notice-${Date.now()}`
  const newNotice = {
    id,
    title: noticeData.title || '',
    nepaliTitle: noticeData.nepaliTitle || noticeData.title || '',
    source: noticeData.source || 'ngo',
    sourceType: noticeData.sourceType || noticeData.source || 'ngo',
    sourceName: noticeData.sourceName || 'Organization Notice',
    refNumber: noticeData.refNumber || `REF-${Date.now().toString().slice(-4)}`,
    category: noticeData.category || 'General',
    location: noticeData.location || 'Nepal',
    publicationDate: new Date().toISOString(),
    publishedAt: noticeData.status === 'approved' ? new Date().toISOString() : null,
    deadline: noticeData.deadline || null,
    original: noticeData.original || noticeData.content || '',
    nepaliTranslation: noticeData.nepaliTranslation || noticeData.original || '',
    englishTranslation: noticeData.englishTranslation || noticeData.title || '',
    simplifiedSummary: noticeData.simplifiedSummary || '',
    contactInstructions: noticeData.contactInstructions || '',
    status: noticeData.status || 'draft',
    publicationStatus: noticeData.status === 'approved' ? 'published' : noticeData.status || 'draft',
    reviewStatus: noticeData.status === 'under_review' ? 'pending' : (noticeData.status === 'approved' ? 'approved' : 'none'),
    orgId: noticeData.orgId || null,
    rejectionReason: null,
  }
  store.notices.unshift(newNotice)
  saveStore(store)
  return { ok: true, notice: newNotice }
}

export function localSubmitNoticeForReview(noticeId) {
  const store = getStore()
  const notice = store.notices.find((n) => n.id === noticeId)
  if (!notice) return { ok: false, error: 'Notice not found' }

  notice.status = 'under_review'
  notice.publicationStatus = 'under_review'
  notice.reviewStatus = 'pending'
  notice.rejectionReason = null

  // Activity log for admin
  store.activityLog.unshift({
    id: `act-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actor: notice.sourceName || 'NGO Staff',
    action: 'Submitted Notice for Review',
    target: notice.title,
    details: `Notice in category ${notice.category} submitted for Platform Admin approval.`,
  })

  saveStore(store)
  return { ok: true, notice }
}

export function localApproveNotice(noticeId) {
  const store = getStore()
  const notice = store.notices.find((n) => n.id === noticeId)
  if (!notice) return { ok: false, error: 'Notice not found' }

  notice.status = 'approved'
  notice.publicationStatus = 'published'
  notice.reviewStatus = 'approved'
  notice.publishedAt = new Date().toISOString()
  notice.rejectionReason = null

  store.activityLog.unshift({
    id: `act-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actor: 'Platform Administrator',
    action: 'Approved & Published Notice',
    target: notice.title,
    details: `Notice is now visible on the public and member notice board.`,
  })

  saveStore(store)
  return { ok: true, notice }
}

export function localRejectNotice(noticeId, reason) {
  const store = getStore()
  const notice = store.notices.find((n) => n.id === noticeId)
  if (!notice) return { ok: false, error: 'Notice not found' }

  notice.status = 'rejected'
  notice.publicationStatus = 'rejected'
  notice.reviewStatus = 'rejected'
  notice.rejectionReason = reason || 'Notice content requires revision.'

  store.activityLog.unshift({
    id: `act-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actor: 'Platform Administrator',
    action: 'Rejected Notice',
    target: notice.title,
    details: `Rejection reason: ${notice.rejectionReason}`,
  })

  saveStore(store)
  return { ok: true, notice }
}

export function localUpdateNotice(noticeId, updates) {
  const store = getStore()
  const index = store.notices.findIndex((n) => n.id === noticeId)
  if (index === -1) return { ok: false, error: 'Notice not found' }

  store.notices[index] = {
    ...store.notices[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveStore(store)
  return { ok: true, notice: store.notices[index] }
}

export function localDeleteNotice(noticeId) {
  const store = getStore()
  store.notices = store.notices.filter((n) => n.id !== noticeId)
  saveStore(store)
  return { ok: true }
}

// ─── OPPORTUNITIES ───────────────────────────────────────────────────────────

export function localGetOpportunities() {
  const store = getStore()
  return store.opportunities
}

// ─── CONVERSATIONS & MESSAGING ───────────────────────────────────────────────

export function localGetConversations(userId, role) {
  const store = getStore()
  if (!userId) return []
  return store.conversations.filter((c) => {
    if (role === 'org') {
      return c.participants.includes(userId) || c.participants.some((p) => p.startsWith('org-'))
    }
    return c.participants.includes(userId)
  })
}

export function localSendConversationRequest({ targetId, targetName, targetType, targetAvatar, targetSubtitle, currentUserId, currentUserName, currentUserAvatar, currentUserSubtitle }) {
  const store = getStore()
  // Check if conversation already exists between these two
  const existing = store.conversations.find((c) =>
    c.participants.includes(currentUserId) && c.participants.includes(targetId)
  )
  if (existing) {
    return { ok: true, conversation: existing }
  }

  const newConv = {
    id: `conv-${Date.now()}`,
    participants: [currentUserId, targetId],
    participantDetails: {
      [currentUserId]: {
        name: currentUserName || 'Member',
        avatar: currentUserAvatar || IMAGE_PATHS.avatars.avatar1,
        role: targetType === 'ngo' ? 'member' : 'member',
        subtitle: currentUserSubtitle || 'Community Member',
      },
      [targetId]: {
        name: targetName,
        avatar: targetAvatar || (targetType === 'ngo' ? IMAGE_PLACEHOLDERS.ngo : IMAGE_PATHS.avatars.avatar2),
        role: targetType,
        subtitle: targetSubtitle || 'Support Partner',
      },
    },
    status: 'pending',
    initiatedBy: currentUserId,
    type: targetType,
    lastMessage: 'Conversation request sent.',
    lastMessageAt: new Date().toISOString(),
    unreadCount: { [targetId]: 1, [currentUserId]: 0 },
    messages: [
      {
        id: `msg-${Date.now()}`,
        senderId: currentUserId,
        senderName: currentUserName,
        text: 'Namaste! I would like to connect with you.',
        timestamp: new Date().toISOString(),
        read: false,
      },
    ],
  }
  store.conversations.unshift(newConv)
  saveStore(store)
  return { ok: true, conversation: newConv }
}

export function localAcceptConversation(conversationId) {
  const store = getStore()
  const conv = store.conversations.find((c) => c.id === conversationId)
  if (!conv) return { ok: false, error: 'Conversation not found' }

  conv.status = 'accepted'
  conv.messages.push({
    id: `msg-${Date.now()}`,
    senderId: 'system',
    senderName: 'Naya Sahara',
    text: 'Request accepted. You can now exchange text messages safely.',
    timestamp: new Date().toISOString(),
    read: true,
  })
  saveStore(store)
  return { ok: true, conversation: conv }
}

export function localDeclineConversation(conversationId) {
  const store = getStore()
  const conv = store.conversations.find((c) => c.id === conversationId)
  if (!conv) return { ok: false, error: 'Conversation not found' }
  conv.status = 'declined'
  saveStore(store)
  return { ok: true, conversation: conv }
}

export function localSendMessage(conversationId, { senderId, senderName, text }) {
  const store = getStore()
  const conv = store.conversations.find((c) => c.id === conversationId)
  if (!conv) return { ok: false, error: 'Conversation not found' }
  if (conv.status !== 'accepted') {
    return { ok: false, error: 'Cannot send message until conversation request is accepted.' }
  }

  const newMsg = {
    id: `msg-${Date.now()}`,
    senderId,
    senderName,
    text,
    timestamp: new Date().toISOString(),
    read: false,
  }
  conv.messages.push(newMsg)
  conv.lastMessage = text
  conv.lastMessageAt = new Date().toISOString()

  // Update recipient unread count
  const recipientId = conv.participants.find((p) => p !== senderId)
  if (recipientId) {
    conv.unreadCount = conv.unreadCount || {}
    conv.unreadCount[recipientId] = (conv.unreadCount[recipientId] || 0) + 1
  }

  saveStore(store)
  return { ok: true, message: newMsg, conversation: conv }
}

export function localBlockConversation(conversationId) {
  const store = getStore()
  const conv = store.conversations.find((c) => c.id === conversationId)
  if (!conv) return { ok: false, error: 'Conversation not found' }
  conv.status = 'blocked'
  saveStore(store)
  return { ok: true, conversation: conv }
}

// ─── ADMIN ACTIVITY LOG ──────────────────────────────────────────────────────

export function localGetActivityLog() {
  const store = getStore()
  return store.activityLog || []
}

// ─── COMMUNITY DIRECTORY ─────────────────────────────────────────────────────

export function localGetCommunityDirectory() {
  const store = getStore()
  // Only members who have opted into the community directory appear!
  return store.users
    .filter((u) => u.role === 'member' && u.communityOptIn === true)
    .map((u) => ({
      id: u.uid,
      nickname: u.nickname,
      avatarId: u.avatarId,
      district: u.showDistrict ? u.district : null,
      interests: u.showInterests ? (u.interests || []) : [],
      joinedDate: u.joinedDate || 'Recently',
    }))
}
