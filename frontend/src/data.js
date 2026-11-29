import {
  initialOrganizationsData,
  initialOpportunitiesData,
} from './services/localStore.js'

export const initialOrganizations = initialOrganizationsData

export const initialAssociatedMembers = [
  {
    id: 'mem-1',
    nickname: 'Sajilo',
    avatarId: 'avatar1',
    joinedDate: 'Nov 2026',
    status: 'Active',
    district: 'Lalitpur',
    interests: ['Tailoring', 'Handicrafts'],
    communityOptIn: true,
  },
  {
    id: 'mem-2',
    nickname: 'Prakriti',
    avatarId: 'avatar2',
    joinedDate: 'Nov 2026',
    status: 'Active',
    district: 'Kathmandu',
    interests: ['Computer Basics', 'Cooking'],
    communityOptIn: true,
  },
  {
    id: 'mem-3',
    nickname: 'Sunita',
    avatarId: 'avatar3',
    joinedDate: 'Oct 2026',
    status: 'Active',
    district: 'Pokhara',
    interests: ['Small Business', 'Agriculture'],
    communityOptIn: true,
  },
]

export const opportunities = initialOpportunitiesData
