import { useMemo, useState } from 'react'
import { AssetImage, Badge, Card, Icon, PageHeader } from './ui.jsx'
import { tx } from '../i18n.js'
import { getStore } from '../services/localStore.js'
import { getAvatarSrc, IMAGE_PLACEHOLDERS } from '../config/images.js'

export default function AdminMembersDirectory({ language }) {
  const [search, setSearch] = useState('')

  const members = useMemo(() => {
    const store = getStore()
    return store.users.filter((u) => u.role === 'member')
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return members
    return members.filter((m) =>
      m.nickname.toLowerCase().includes(q) ||
      (m.associatedOrgName && m.associatedOrgName.toLowerCase().includes(q)) ||
      (m.district && m.district.toLowerCase().includes(q))
    )
  }, [members, search])

  return (
    <div className="admin-members-directory">
      <PageHeader
        description={tx(
          language,
          'Non-sensitive pseudonymous member registry. Private chat records, personal names, and case notes are strictly protected.',
          'गैर-संवेदनशील उपनामयुक्त सदस्य सूची। व्यक्तिगत नाम, च्याट अभिलेख र गोप्य विवरणहरू पूर्ण सुरक्षित छन्।'
        )}
        title={tx(language, 'Member Accounts Directory', 'सदस्य खाता निर्देशिका')}
      />

      <div className="notice-inline notice-inline-info" style={{ marginBottom: '1.5rem' }}>
        <Icon name="shield_lock" />
        <span>
          {tx(
            language,
            'Privacy Guard: Platform administrators view pseudonyms, avatar indicators, and registration verification only. Confidential case notes remain strictly between the member and their caseworker.',
            'गोपनीयता नियम: प्लेटफर्म प्रशासकले केवल उपनाम, अवतार र प्रमाणीकरण मिति देख्न सक्छन्। व्यक्तिगत विवरण सदस्य र केसकर्मीबीच मात्र सीमित रहन्छ।'
          )}
        </span>
      </div>

      <Card className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ flex: '1 1 280px' }}>
            <input
              aria-label={tx(language, 'Search members', 'सदस्य खोज्नुहोस्')}
              className="input-control"
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tx(language, 'Search by nickname or associated NGO…', 'उपनाम वा सम्बद्ध संस्थाबाट खोज्नुहोस्…')}
              type="search"
              value={search}
            />
          </div>
          <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
            {tx(language, `${filtered.length} member accounts`, `${filtered.length} सदस्य खाताहरू`)}
          </span>
        </div>

        {filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem 0' }}>
            {tx(language, 'No member accounts match your search.', 'कुनै सदस्य खाता फेला परेन।')}
          </p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {filtered.map((member) => (
              <div
                key={member.uid}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem',
                  background: 'var(--sand)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--line)',
                }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: 'var(--paper)' }}>
                  <AssetImage
                    alt={member.nickname}
                    fallbackSrc={IMAGE_PLACEHOLDERS.avatar}
                    src={getAvatarSrc(member.avatarId)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                <div style={{ flex: '1 1 auto', minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '16px' }}>{member.nickname}</strong>
                    <Badge dot tone="green">{tx(language, 'Active', 'सक्रिय')}</Badge>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '2px' }}>
                    <Icon name="corporate_fare" size={14} style={{ verticalAlign: 'text-bottom', marginRight: '3px' }} />
                    {member.associatedOrgName || 'Asha Sathi Nepal'}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>
                    {tx(language, 'Registered', 'दर्ता मिति')}: {member.joinedDate || 'Nov 2026'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
