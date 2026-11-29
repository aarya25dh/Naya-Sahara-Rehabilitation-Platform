export const IMAGE_PATHS = {
  branding: {
    emblem: '/images/branding/emblem.png',
    logo: '/images/branding/logo.svg',
    logoMark: '/images/branding/logo-mark.svg',
    favicon: '/images/branding/favicon.svg',
  },
  auth: {
    member: '/images/auth/member',
    ngo: '/images/auth/ngo',
    admin: '/images/auth/admin',
  },
  hero: {
    support: '/images/hero/hero-support.svg',
    community: '/images/hero/community-support.svg',
    empowerment: '/images/hero/women-empowerment.svg',
  },
  ngos: {
    ngo1: '/images/ngos/ngo1.jpg',
    ngo2: '/images/ngos/ngo2.jpg',
    ngo3: '/images/ngos/ngo3.jpg',
  },
  avatars: {
    avatar1: '/images/avatars/avatar1.svg',
    avatar2: '/images/avatars/avatar2.svg',
    avatar3: '/images/avatars/avatar3.svg',
    avatar4: '/images/avatars/avatar4.svg',
  },
  caseworkers: {
    caseworker1: '/images/caseworkers/caseworker1.jpeg',
    caseworker2: '/images/caseworkers/caseworker2.jpeg',
  },
  illustrations: {
    emptyCommunity: '/images/illustrations/empty-community.svg',
    emptyNotices: '/images/illustrations/empty-notices.svg',
    noResults: '/images/illustrations/no-results.svg',
    welcome: '/images/illustrations/welcome-illustration.svg',
  },
  icons: {
    quickExit: '/images/icons/quick-exit.svg',
    verifiedBadge: '/images/icons/verified-badge.svg',
  },
}

export const MEMBER_AVATAR_OPTIONS = [
  { id: 'avatar1', label: 'Lotus bloom', src: IMAGE_PATHS.avatars.avatar1 },
  { id: 'avatar2', label: 'Rising sun', src: IMAGE_PATHS.avatars.avatar2 },
  { id: 'avatar3', label: 'Green hills', src: IMAGE_PATHS.avatars.avatar3 },
  { id: 'avatar4', label: 'Mountain light', src: IMAGE_PATHS.avatars.avatar4 },
]

/**
 * Normalizes member avatar ID to handle both frontend 'avatar1' and backend default 'avatar_1'
 * formats seamlessly.
 *
 * @param {string} [id]
 * @returns {string} Normalized avatar ID (e.g. 'avatar1')
 */
export function normalizeAvatarId(id) {
  if (!id || typeof id !== 'string') return 'avatar1'
  const trimmed = id.trim()
  return trimmed.replace(/^avatar_(\d+)$/, 'avatar$1')
}

/**
 * Returns the resolved avatar image path for any given avatar ID, supporting both
 * 'avatar1' and 'avatar_1' formats with graceful fallback.
 *
 * @param {string} [id]
 * @returns {string} Absolute image path
 */
export function getAvatarSrc(id) {
  const normalized = normalizeAvatarId(id)
  const option = MEMBER_AVATAR_OPTIONS.find((a) => a.id === normalized || a.id === id)
  return option?.src || IMAGE_PATHS.avatars.avatar1
}

export const IMAGE_PLACEHOLDERS = {
  heroSupport: '/images/hero/hero-support-placeholder.svg',
  heroCommunity: '/images/hero/community-support-placeholder.svg',
  heroEmpowerment: '/images/hero/women-empowerment-placeholder.svg',
  ngo: '/images/ngos/ngo-placeholder.svg',
  avatar: '/images/avatars/avatar-placeholder.svg',
  caseworker: '/images/caseworkers/caseworker-placeholder.svg',
  notice: '/images/notices/notice-placeholder.svg',
}

export const IMAGE_SLOTS = {
  'home.hero': {
    base: '/images/hero/home-hero',
    ratio: '16 / 9',
    placeholder: 'landscape',
    tone: 'plum',
    alt: {
      en: 'Women meeting with a caseworker in a supportive community setting in Nepal',
      ne: 'नेपालमा सहयोगी सामुदायिक वातावरणमा केसवर्करसँग भेट्दै गरेका महिलाहरू',
    },
  },
  'home.privacy': {
    base: '/images/privacy/privacy-main',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'sage',
    alt: {
      en: 'A private space for women to review trusted support options',
      ne: 'महिलाहरूले भरपर्दो सहयोगका विकल्प हेर्न सक्ने निजी स्थान',
    },
  },
  'about.hero': {
    base: '/images/about/about-hero',
    ratio: '21 / 9',
    placeholder: 'wide',
    tone: 'plum',
    alt: {
      en: 'A community support network helping women build a new beginning in Nepal',
      ne: 'नेपालमा महिलाहरूलाई नयाँ सुरुवात गर्न सहयोग गर्ने सामुदायिक सञ्जाल',
    },
  },
  'about.mission': {
    base: '/images/about/mission',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'marigold',
    alt: {
      en: 'Women and support workers planning practical steps for life after release',
      ne: 'रिहाइपछिको जीवनका व्यावहारिक कदमबारे योजना बनाउँदै गरेका महिला र सहयोगकर्मी',
    },
  },
  'about.approach1': {
    base: '/images/about/approach-1',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'sage',
    alt: {
      en: 'A woman choosing which support information she wants to share',
      ne: 'आफूले साझा गर्न चाहेको सहयोगसम्बन्धी जानकारी रोज्दै गरेकी महिला',
    },
  },
  'about.approach2': {
    base: '/images/about/approach-2',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'plum',
    alt: {
      en: 'A caseworker and a woman reviewing a simple support plan together',
      ne: 'सरल सहयोग योजना सँगै हेर्दै गरेका केसवर्कर र महिला',
    },
  },
  'about.approach3': {
    base: '/images/about/approach-3',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'marigold',
    alt: {
      en: 'A woman finding local training and community support opportunities',
      ne: 'स्थानीय तालिम र सामुदायिक सहयोगका अवसर खोज्दै गरेकी महिला',
    },
  },
  'team.aarya': {
    base: '/images/team/member1',
    ratio: '1 / 1',
    placeholder: 'square',
    tone: 'plum',
    alt: {
      en: 'Portrait placeholder for Sita Adhikari, Naya Sahara team member',
      ne: 'नयाँ सहारा टोली सदस्य सीता अधिकारीको चित्र',
    },
  },
  'team.komal': {
    base: '/images/team/member2',
    ratio: '1 / 1',
    placeholder: 'square',
    tone: 'plum',
    alt: {
      en: 'Portrait placeholder for Pooja Kumari Bastola, Naya Sahara team member',
      ne: 'नयाँ सहारा टोली सदस्य पूजा कुमारी बास्तोलाको चित्र',
    },
  },
  'team.samjhana': {
    base: '/images/team/member3',
    ratio: '1 / 1',
    placeholder: 'square',
    tone: 'plum',
    alt: {
      en: 'Portrait placeholder for Harihar Acharya, Naya Sahara team member',
      ne: 'नयाँ सहारा टोली सदस्य हरिहर आचार्यको चित्र',
    },
  },
  'team.member4': {
    base: '/images/team/member4',
    ratio: '1 / 1',
    placeholder: 'square',
    tone: 'plum',
    alt: {
      en: 'Portrait placeholder for Reeta Pradhan, Naya Sahara team member',
      ne: 'नयाँ सहारा टोली सदस्य रीता प्रधानको चित्र',
    },
  },
  'team.member5': {
    base: '/images/team/member5',
    ratio: '1 / 1',
    placeholder: 'square',
    tone: 'plum',
    alt: {
      en: 'Portrait placeholder for Sundar Prasad Kattel, Naya Sahara team member',
      ne: 'नयाँ सहारा टोली सदस्य सुन्दर प्रसाद कट्टेलको चित्र',
    },
  },
  'how.women': {
    base: '/images/how-it-works/women',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'sage',
    alt: {
      en: 'A woman reviewing her support dashboard on a device',
      ne: 'आफ्नो उपकरणमा सहयोग ड्यासबोर्ड हेर्दै गरेकी महिला',
    },
  },
  'how.ngo': {
    base: '/images/how-it-works/ngo',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'plum',
    alt: {
      en: 'An NGO caseworker preparing a release handover for a member',
      ne: 'सदस्यका लागि रिहाइ हस्तान्तरण तयारी गर्दै गरेका संस्था केसवर्कर',
    },
  },
  'how.admin': {
    base: '/images/how-it-works/admin',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'slate',
    alt: {
      en: 'A platform administrator reviewing a public service notice',
      ne: 'सार्वजनिक सेवा सूचना समीक्षा गर्दै गरेका प्लेटफर्म प्रशासक',
    },
  },
  'donate.hero': {
    base: '/images/donate/donate-hero',
    ratio: '16 / 9',
    placeholder: 'landscape',
    tone: 'marigold',
    alt: {
      en: 'Community members supporting services for women rebuilding their lives',
      ne: 'आफ्नो जीवन पुनर्निर्माण गरिरहेका महिलाका सेवामा साथ दिँदै गरेका समुदाय सदस्य',
    },
  },
  'contact.hero': {
    base: '/images/contact/contact-hero',
    ratio: '16 / 9',
    placeholder: 'landscape',
    tone: 'sage',
    alt: {
      en: 'A woman speaking with a community support worker',
      ne: 'सामुदायिक सहयोगकर्मीसँग कुरा गर्दै गरेकी महिला',
    },
  },
  'auth.member': {
    base: '/images/auth/member',
    ratio: '3 / 4',
    placeholder: 'portrait',
    tone: 'plum',
    alt: {
      en: 'A woman privately reviewing her account and support information',
      ne: 'आफ्नो खाता र सहयोगसम्बन्धी जानकारी निजी रूपमा हेर्दै गरेकी महिला',
    },
  },
  'auth.ngo': {
    base: '/images/auth/ngo',
    ratio: '3 / 4',
    placeholder: 'portrait',
    tone: 'sage',
    alt: {
      en: 'An NGO caseworker using a secure service-tracking workspace',
      ne: 'सुरक्षित सेवा ट्र्याकिङ कार्यक्षेत्र प्रयोग गर्दै गरेका संस्था केसवर्कर',
    },
  },
  'auth.admin': {
    base: '/images/auth/admin',
    ratio: '3 / 4',
    placeholder: 'portrait',
    tone: 'slate',
    alt: {
      en: 'A platform administrator reviewing organization information',
      ne: 'संस्थासम्बन्धी जानकारी समीक्षा गर्दै गरेका प्लेटफर्म प्रशासक',
    },
  },
  'empty.notices': {
    base: '/images/empty-states/empty-notices',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'sage',
    alt: { en: '', ne: '' },
  },
  'empty.organizations': {
    base: '/images/empty-states/empty-organizations',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'plum',
    alt: { en: '', ne: '' },
  },
  'empty.community': {
    base: '/images/empty-states/empty-community',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'sage',
    alt: { en: '', ne: '' },
  },
  'empty.search': {
    base: '/images/empty-states/empty-search',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'slate',
    alt: { en: '', ne: '' },
  },
  'empty.notfound': {
    base: '/images/empty-states/not-found',
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: 'plum',
    alt: { en: '', ne: '' },
  },
}

export const IMAGE_SLOT_FALLBACKS = {
  'empty.notices': IMAGE_PATHS.illustrations.emptyNotices,
  'empty.organizations': IMAGE_PATHS.illustrations.noResults,
  'empty.community': IMAGE_PATHS.illustrations.emptyCommunity,
  'empty.search': IMAGE_PATHS.illustrations.noResults,
  'empty.notfound': IMAGE_PATHS.illustrations.noResults,
}

function safeImageSlug(value, fallback) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || fallback
}

export const ORG_IMAGE_MAP = {
  'org-asha': { num: 'org1', src: '/images/organizations/org1-logo.jpeg' },
  'org-samjhana': { num: 'org2', src: '/images/organizations/org2-logo.jpeg' },
  'org-chetana': { num: 'org3', src: '/images/organizations/org3-logo.jpeg' },
  'org-prerana': { num: 'org4', src: '/images/organizations/org4-logo.jpeg' },
  'org-ujjwal': { num: 'org5', src: '/images/organizations/org5-logo.jpeg' },
  'org-shanti': { num: 'org6', src: '/images/organizations/org6-logo.jpeg' },
  'org-didi': { num: 'org7', src: '/images/organizations/org7-logo.jpeg' },
  'org-karnali': { num: 'org8', src: '/images/organizations/org8-logo.jpeg' },
}

export function orgImage(orgId, kind = 'cover') {
  if (kind !== 'cover' && kind !== 'logo') {
    throw new TypeError(`Unsupported organization image kind: ${kind}`)
  }

  const safeOrgId = String(orgId ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  if (!safeOrgId) throw new TypeError('An organization ID is required')

  const mapping = ORG_IMAGE_MAP[safeOrgId]
  const placeholderKey = mapping ? mapping.num : safeOrgId
  const imgSrc = mapping ? mapping.src : `/images/organizations/${placeholderKey}-logo.jpeg`
  const isLogo = kind === 'logo'

  return {
    src: imgSrc,
    base: `/images/organizations/${placeholderKey}-cover`,
    ratio: isLogo ? '1 / 1' : '4 / 3',
    placeholder: isLogo ? 'square' : 'standard',
    tone: isLogo ? 'plum' : 'sage',
    alt: {
      en: isLogo ? `Logo for ${placeholderKey}` : `Photograph for ${placeholderKey}`,
      ne: isLogo ? `${placeholderKey} संस्थाको लोगो` : `${placeholderKey} संस्थाको तस्बिर`,
    },
  }
}

export const NOTICE_IMAGE_MAP = {
  'notice-gov-1': '/images/notices/notice1.jpeg',
  'notice-gov-2': '/images/notices/notice2.jpeg',
  'notice-gov-3': '/images/notices/notice3.jpeg',
  'notice-gov-4': '/images/notices/notice4.png',
  'notice-ngo-1': '/images/notices/notice5.jpeg',
  'notice-ngo-2': '/images/notices/notice6.jpeg',
  'notice-ngo-3': '/images/notices/notice7.jpeg',
  'notice-ngo-4': '/images/notices/notice8.jpeg',
  'notice-gov-review-1': '/images/notices/notice9.jpeg',
  'notice-gov-review-2': '/images/notices/notice10.jpeg',
  'notice-ngo-review-1': '/images/notices/notice1.jpeg',
  'notice-ngo-review-2': '/images/notices/notice2.jpeg',
  'notice-ngo-draft-1': '/images/notices/notice4.png',
}

export const NOTICE_CATEGORY_FALLBACK_MAP = {
  training: '/images/notices/notice1.jpeg',
  'legal-aid': '/images/notices/notice2.jpeg',
  shelter: '/images/notices/notice3.jpeg',
  entrepreneurship: '/images/notices/notice4.png',
  employment: '/images/notices/notice6.jpeg',
  healthcare: '/images/notices/notice7.jpeg',
  livelihoods: '/images/notices/notice8.jpeg',
  aid: '/images/notices/notice9.jpeg',
  education: '/images/notices/notice5.jpeg',
  general: '/images/notices/notice10.jpeg',
}

export function noticeImage(noticeOrCategory, sourceType = '') {
  let noticeId = ''
  let category = 'general'
  let isGovernment = false

  if (noticeOrCategory && typeof noticeOrCategory === 'object') {
    noticeId = String(noticeOrCategory.id ?? '').trim()
    category = String(noticeOrCategory.category ?? '').trim() || 'general'
    isGovernment =
      noticeOrCategory.source === 'gov' ||
      noticeOrCategory.sourceType === 'government' ||
      /\b(gov(?:ernment|t)?|public)\b/i.test(category) ||
      /\b(gov(?:ernment|t)?)\b/i.test(String(sourceType))
  } else if (typeof noticeOrCategory === 'string') {
    const trimmed = noticeOrCategory.trim()
    if (NOTICE_IMAGE_MAP[trimmed]) {
      noticeId = trimmed
    } else {
      category = trimmed || 'general'
      isGovernment =
        /\b(gov(?:ernment|t)?|public)\b/i.test(category) ||
        /\b(gov(?:ernment|t)?)\b/i.test(String(sourceType))
    }
  }

  const categorySlug = safeImageSlug(category, 'general')
  const mappedSrc =
    (noticeId && NOTICE_IMAGE_MAP[noticeId]) ||
    NOTICE_CATEGORY_FALLBACK_MAP[categorySlug] ||
    '/images/notices/notice10.jpeg'

  return {
    src: mappedSrc,
    base: mappedSrc.replace(/\.[^.]+$/, ''),
    ratio: '4 / 3',
    placeholder: 'standard',
    tone: isGovernment ? 'slate' : 'sage',
    alt: {
      en: `Public service notice in the ${category} category`,
      ne: `${category} श्रेणीको सार्वजनिक सेवा सूचना`,
    },
  }
}
