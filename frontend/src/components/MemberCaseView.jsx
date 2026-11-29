import { useEffect, useState } from 'react'
import { Badge, Button, Card, Icon, PageHeader } from './ui.jsx'
import { tx } from '../i18n.js'
import { localGetMemberCase, getStore } from '../services/localStore.js'

export default function MemberCaseView({ language, memberId, onNavigate }) {
  const [caseData, setCaseData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const store = getStore()
    const targetUid = memberId || store.currentUser?.uid || 'mem-1'
    const found = localGetMemberCase(targetUid)
    setCaseData(found)
    setLoading(false)
  }, [memberId])

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>{tx(language, 'Loading your support timeline…', 'तपाईंको सहयोग विवरण लोड हुँदैछ…')}</p>
      </div>
    )
  }

  if (!caseData) {
    return (
      <div className="member-case-view">
        <PageHeader
          description={tx(
            language,
            'View progress updates, milestone history, and notes shared by your caseworker.',
            'केसकर्मीले साझा गरेका प्रगति विवरण, माइलस्टोन र परामर्श टिपोटहरू हेर्नुहोस्।'
          )}
          title={tx(language, 'My Support & Progress', 'मेरो सहयोग तथा प्रगति')}
        />
        <Card className="empty-card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <Icon name="folder_open" size={48} style={{ color: 'var(--muted)', marginBottom: '1rem' }} />
          <h3>{tx(language, 'No Active Case Record Yet', 'कुनै सक्रिय सहयोग अभिलेख छैन')}</h3>
          <p style={{ maxWidth: '480px', margin: '0 auto 1.5rem', color: 'var(--muted)' }}>
            {tx(
              language,
              'Your associated NGO will create your support roadmap and milestones upon your initial meeting.',
              'तपाईंको सम्बद्ध संस्थाले प्रारम्भिक भेटपछि सहयोग योजना र प्रगति विवरण तयार गर्नेछ।'
            )}
          </p>
          <Button icon="forum" onClick={() => onNavigate('messages')}>
            {tx(language, 'Message your caseworker', 'केसकर्मीलाई सन्देश पठाउनुहोस्')}
          </Button>
        </Card>
      </div>
    )
  }

  const visibleTimeline = Array.isArray(caseData.timeline)
    ? caseData.timeline.filter((t) => t.memberVisible !== false)
    : []
  const visibleNotes = Array.isArray(caseData.notes)
    ? caseData.notes.filter((n) => n.memberVisible === true)
    : []

  return (
    <div className="member-case-view">
      <PageHeader
        description={tx(
          language,
          'Your transparent support roadmap. Displays updates and notes your caseworker has shared with you.',
          'तपाईंको पारदर्शी सहयोग यात्रा। केसकर्मीले तपाईंसँग साझा गरेका अद्यावधिक तथा सन्देशहरू।'
        )}
        title={tx(language, 'My Support Roadmap', 'मेरो सहयोग मार्गचित्र')}
      />

      <div className="member-case-summary-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <Card className="section-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ background: 'var(--sage-soft)', color: 'var(--sage)', padding: '10px', borderRadius: 'var(--radius-md)' }}>
              <Icon name="corporate_fare" size={24} />
            </span>
            <div>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{tx(language, 'Associated NGO', 'सम्बद्ध संस्था')}</span>
              <h3 style={{ margin: 0, fontSize: '17px' }}>Asha Sathi Nepal</h3>
            </div>
          </div>
        </Card>

        <Card className="section-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ background: 'var(--marigold-soft)', color: 'var(--marigold)', padding: '10px', borderRadius: 'var(--radius-md)' }}>
              <Icon name="badge" size={24} />
            </span>
            <div>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{tx(language, 'Assigned Caseworker', 'तोकिएका केसकर्मी')}</span>
              <h3 style={{ margin: 0, fontSize: '17px' }}>{caseData.caseWorkerName || 'Maya Sharma'}</h3>
            </div>
          </div>
        </Card>

        <Card className="section-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ background: 'var(--slate-soft)', color: 'var(--slate)', padding: '10px', borderRadius: 'var(--radius-md)' }}>
              <Icon name="task_alt" size={24} />
            </span>
            <div>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{tx(language, 'Support Status', 'सहयोग अवस्था')}</span>
              <div style={{ marginTop: '4px' }}>
                <Badge dot tone="green">{caseData.status || tx(language, 'Active Support', 'सक्रिय सहयोग')}</Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }}>
        {/* Timeline */}
        <Card className="section-card">
          <div className="section-heading" style={{ marginBottom: '1.25rem' }}>
            <h2>{tx(language, 'Milestones & Progress', 'माइलस्टोन तथा प्रगति')}</h2>
          </div>

          {visibleTimeline.length === 0 ? (
            <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
              {tx(language, 'No milestones recorded yet.', 'कुनै माइलस्टोन अभिलेख भएको छैन।')}
            </p>
          ) : (
            <div className="case-timeline" style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--line)' }}>
              {visibleTimeline.map((item) => (
                <div key={item.id} style={{ position: 'relative', marginBottom: '1.5rem' }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: '-1.85rem',
                      top: '2px',
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--sage)',
                      border: '2px solid var(--paper)',
                    }}
                  />
                  <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 600 }}>{item.date}</span>
                  <h4 style={{ margin: '4px 0', fontSize: '16px' }}>{item.title}</h4>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6', color: 'var(--ink)' }}>{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Member-Visible Updates & Notes */}
        <Card className="section-card">
          <div className="section-heading" style={{ marginBottom: '1.25rem' }}>
            <h2>{tx(language, 'Caseworker Updates', 'केसकर्मीका सन्देशहरू')}</h2>
          </div>

          <div className="notice-inline notice-inline-info" style={{ marginBottom: '1rem' }}>
            <Icon name="lock" size={16} />
            <span style={{ fontSize: '13px' }}>
              {tx(
                language,
                'Only notes marked "Member-Visible" by your caseworker are displayed here. Internal administrative records are excluded.',
                'केसकर्मीले तपाईंका लागि खुला गरेका टिपोटहरू मात्र यहाँ देखिन्छन्। आन्तरिक प्रशासनिक विवरण सुरक्षित राखिन्छन्।'
              )}
            </span>
          </div>

          {visibleNotes.length === 0 ? (
            <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
              {tx(language, 'No updates shared yet.', 'अहिलेसम्म कुनै सन्देश साझा गरिएको छैन।')}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {visibleNotes.map((note) => (
                <div
                  key={note.id}
                  style={{
                    background: 'var(--sand)',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '4px solid var(--marigold)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <strong style={{ fontSize: '14px' }}>{note.author}</strong>
                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{note.date}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6' }}>{note.text}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
