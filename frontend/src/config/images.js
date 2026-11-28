export const IMAGE_PATHS = {
  branding: {
    logo: '/images/branding/logo.svg',
    logoMark: '/images/branding/logo-mark.svg',
    favicon: '/images/branding/favicon.svg',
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
    caseworker1: '/images/caseworkers/caseworker1.jpg',
    caseworker2: '/images/caseworkers/caseworker2.jpg',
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
