/**
 * team.js — Central Team Configuration
 *
 * Defines the core team profiles displayed on the About page.
 * Allows updating names, designations, roles, bios, and image paths in one place.
 */

export const TEAM_MEMBERS = [
  {
    id: 'team-1',
    name: 'Sita Adhikari',
    role: { en: 'Product & Engineering Lead', ne: 'उत्पादन तथा इन्जिनियरिङ नेतृत्व' },
    slot: 'team.aarya',
    image: '/images/team/member1.svg',
    bio: {
      en: 'Platform architecture, digital inclusion, and confidential intake systems.',
      ne: 'प्लेटफर्म संरचना, डिजिटल समावेशीकरण र गोप्य दर्ता प्रणाली।',
    },
  },
  {
    id: 'team-2',
    name: 'Pooja Kumari Bastola',
    role: { en: 'Community & Casework Liaison', ne: 'समुदाय तथा केसवर्क सम्पर्क' },
    slot: 'team.komal',
    image: '/images/team/member2.svg',
    bio: {
      en: 'Grassroots NGO partnerships, caseworker workflows, and field support.',
      ne: 'स्थानीय संस्था साझेदारी, केसवर्कर कार्यविधि र स्थलगत सहयोग।',
    },
  },
  {
    id: 'team-3',
    name: 'Harihar Acharya',
    role: { en: 'Reintegration Research Lead', ne: 'पुनर्स्थापना अनुसन्धान नेतृत्व' },
    slot: 'team.samjhana',
    image: '/images/team/member3.svg',
    bio: {
      en: 'Post-release transition pathways, livelihood research, and peer networks.',
      ne: 'रिहाइपछिको पुनःस्थापना मार्ग, जीविकोपार्जन अनुसन्धान र साथी सञ्जाल।',
    },
  },
  {
    id: 'team-4',
    name: 'Reeta Pradhan',
    role: { en: 'Legal Rights & Policy Contributor', ne: 'कानुनी अधिकार तथा नीति सहयोगी' },
    slot: 'team.member4',
    image: '/images/team/member4.svg',
    bio: {
      en: 'Civil documentation aid, legal literacy, and government notice synthesis.',
      ne: 'नागरिकता तथा परिचयपत्र सहयोग, कानुनी साक्षरता र सरकारी सूचना समन्वय।',
    },
  },
  {
    id: 'team-5',
    name: 'Sundar Prasad Kattel',
    role: { en: 'Psychosocial & Vocational Advisor', ne: 'मनोसामाजिक तथा सीप विकास सल्लाहकार' },
    slot: 'team.member5',
    image: '/images/team/member5.svg',
    bio: {
      en: 'Trauma-informed care, vocational training curricula, and health linkages.',
      ne: 'आघात-सचेत स्याहार, व्यावसायिक तालिम पाठ्यक्रम र स्वास्थ्य समन्वय।',
    },
  },
]
