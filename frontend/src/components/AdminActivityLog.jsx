import { useEffect, useState } from 'react'
import { Badge, Card, Icon, PageHeader } from './ui.jsx'
import { tx } from '../i18n.js'
import { localGetActivityLog, subscribeToStore } from '../services/localStore.js'

export default function AdminActivityLog({ language }) {
  const [logs, setLogs] = useState(() => localGetActivityLog())

  useEffect(() => {
    return subscribeToStore((store) => {
      setLogs(store.activityLog || [])
    })
  }, [])

  return (
    <div className="admin-activity-log-page">
      <PageHeader
        description={tx(
          language,
          'Audit trail of all administrative actions, notice moderation decisions, and NGO approvals.',
          'सबै प्रशासनिक निर्णय, सूचना समीक्षा र संस्था स्वीकृतिहरूको आधिकारिक अडिट लग।'
        )}
        title={tx(language, 'Platform Activity & Audit Log', 'प्लेटफर्म गतिविधि तथा अडिट लग')}
      />

      <div className="notice-inline notice-inline-info" style={{ marginBottom: '1.5rem' }}>
        <Icon name="verified_user" />
        <span>
          {tx(
            language,
            'Activity Audit Mode: All local moderation events, approvals, rejections, and publications are immutably logged.',
            'गतिविधि अडिट मोड: सबै स्थानीय समीक्षा, स्वीकृति, अस्वीकार र प्रकाशनका कार्यहरू यहाँ सुरक्षित राखिन्छन्।'
          )}
        </span>
      </div>

      <Card className="section-card">
        <div className="section-heading" style={{ marginBottom: '1rem' }}>
          <h2>{tx(language, 'Recent Administrative Events', 'हालैका प्रशासनिक कार्यहरू')}</h2>
          <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
            {tx(language, `${logs.length} logged events`, `${logs.length} दर्ता भएका कार्यहरू`)}
          </span>
        </div>

        {logs.length === 0 ? (
          <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem 0' }}>
            {tx(language, 'No administrative activity logged yet.', 'कुनै प्रशासनिक गतिविधि दर्ता भएको छैन।')}
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {logs.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  padding: '1rem',
                  background: 'var(--sand)',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--aubergine)',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: '1 1 300px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <Badge tone="slate">{item.action}</Badge>
                    <strong style={{ fontSize: '15px' }}>{item.target}</strong>
                  </div>
                  <p style={{ margin: '4px 0 0', fontSize: '14px', color: 'var(--ink)', lineHeight: '1.5' }}>
                    {item.details}
                  </p>
                </div>

                <div style={{ textAlign: 'right', fontSize: '12px', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                  <div><strong>{item.actor}</strong></div>
                  <div>
                    {new Date(item.timestamp).toLocaleString(language === 'ne' ? 'ne-NP' : 'en-US', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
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
