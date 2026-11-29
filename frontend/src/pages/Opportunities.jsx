import { useState, useMemo } from 'react'
import { Badge, Card, EmptyState, Icon, Modal } from '../components/ui.jsx'
import { tx } from '../i18n.js'
import { localGetOpportunities } from '../services/localStore.js'

const CATEGORIES = [
  { id: 'all', en: 'All Opportunities', ne: 'सबै अवसरहरू' },
  { id: 'Education', en: 'Education', ne: 'शिक्षा' },
  { id: 'Vocational training', en: 'Vocational training', ne: 'व्यावसायिक तालिम' },
  { id: 'Employment', en: 'Employment', ne: 'रोजगारी' },
  { id: 'Entrepreneurship', en: 'Entrepreneurship', ne: 'उद्यमशीलता' },
  { id: 'Skills development', en: 'Skills development', ne: 'सीप विकास' },
  { id: 'Financial literacy', en: 'Financial literacy', ne: 'वित्तीय साक्षरता' },
  { id: 'Support programmes', en: 'Support programmes', ne: 'सहयोग कार्यक्रम' },
]

export default function OpportunitiesPage({ language, _role, _onNavigate }) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedOpportunity, setSelectedOpportunity] = useState(null)
  const [expressedInterests, setExpressedInterests] = useState({})

  const opportunities = useMemo(() => localGetOpportunities(), [])

  const filtered = useMemo(() => {
    return opportunities.filter((opp) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        opp.category === selectedCategory ||
        opp.type === selectedCategory

      const query = search.trim().toLowerCase()
      if (!query) return matchesCategory

      const matchesSearch =
        opp.title.toLowerCase().includes(query) ||
        (opp.nepaliTitle && opp.nepaliTitle.toLowerCase().includes(query)) ||
        opp.provider.toLowerCase().includes(query) ||
        opp.location.toLowerCase().includes(query) ||
        opp.description.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [opportunities, selectedCategory, search])

  const getTone = (category) => {
    switch (category) {
      case 'Employment': return 'marigold'
      case 'Vocational training':
      case 'Skills development': return 'sage'
      case 'Education':
      case 'Financial literacy': return 'slate'
      case 'Entrepreneurship': return 'aubergine'
      default: return 'sand'
    }
  }

  return (
    <div className="public-page opportunities-page">
      <section className="public-section public-section-paper">
        <div className="container">
          <div className="public-page-intro">
            <h1>{tx(language, 'Public Opportunities & Training', 'सार्वजनिक अवसर तथा तालिमहरू')}</h1>
            <p>
              {tx(
                language,
                'Browse verified educational courses, vocational training, apprenticeships, and livelihood programmes in Nepal.',
                'नेपालमा महिलाहरूका लागि उपलब्ध प्रमाणित शैक्षिक तालिम, सीप विकास, प्रशिक्षार्थी अवसर र जीविकोपार्जन कार्यक्रमहरू।'
              )}
            </p>
          </div>

          <div className="filter-controls-row" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="search-input-wrap" style={{ flex: '1 1 280px', position: 'relative' }}>
              <input
                aria-label={tx(language, 'Search opportunities', 'अवसरहरू खोज्नुहोस्')}
                className="input-control"
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tx(language, 'Search by title, provider or location…', 'शीर्षक, संस्था वा स्थानबाट खोज्नुहोस्…')}
                type="search"
                value={search}
              />
            </div>
            {search && (
              <button
                className="button button-ghost"
                onClick={() => setSearch('')}
                type="button"
              >
                {tx(language, 'Clear', 'हटाउनुहोस्')}
              </button>
            )}
          </div>

          <div
            aria-label={tx(language, 'Opportunity categories', 'अवसरका वर्गहरू')}
            className="category-pill-group"
            style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}
          >
            {CATEGORIES.map((cat) => (
              <button
                aria-pressed={selectedCategory === cat.id}
                className={`button ${selectedCategory === cat.id ? 'button-primary' : 'button-secondary'}`}
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{ padding: '6px 14px', fontSize: '14px', minHeight: '36px' }}
                type="button"
              >
                {tx(language, cat.en, cat.ne)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container">
          <div className="public-section-heading public-section-heading-row">
            <div>
              <h2>{tx(language, 'Available Programmes', 'उपलब्ध कार्यक्रमहरू')}</h2>
              <p>{tx(language, `${filtered.length} opportunities listed`, `${filtered.length} अवसरहरू सूचीकृत`)}</p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              illustration="empty.search"
              text={tx(language, 'Try adjusting your search terms or category filter.', 'कृपया आफ्नो खोजी वा वर्ग परिवर्तन गरी हेर्नुहोस्।')}
              title={tx(language, 'No opportunities match your filters', 'कुनै अवसर फेला परेन')}
            />
          ) : (
            <div className="public-card-grid public-card-grid-three">
              {filtered.map((opp) => {
                const title = language === 'ne' && opp.nepaliTitle ? opp.nepaliTitle : opp.title
                const desc = language === 'ne' && opp.nepaliDescription ? opp.nepaliDescription : opp.description
                return (
                  <Card
                    className="public-opportunity-card"
                    key={opp.id}
                    onClick={() => setSelectedOpportunity(opp)}
                    role="button"
                    style={{ cursor: 'pointer' }}
                    tabIndex={0}
                  >
                    <div className="public-card-content" style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '0.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Badge tone={getTone(opp.category)}>
                          {opp.category}
                        </Badge>
                        <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
                          <Icon name="location_on" size={15} style={{ verticalAlign: 'text-bottom', marginRight: '3px' }} />
                          {opp.location}
                        </span>
                      </div>

                      <h3 style={{ margin: '0.25rem 0', fontSize: '18px', lineHeight: '1.3' }}>
                        {title}
                      </h3>

                      <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)', fontWeight: 500 }}>
                        <Icon name="corporate_fare" size={16} style={{ verticalAlign: 'text-bottom', marginRight: '4px' }} />
                        {opp.provider}
                      </p>

                      <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6', flex: '1 1 auto', color: 'var(--ink)' }}>
                        {desc}
                      </p>

                      <div style={{ borderTop: '1px solid var(--line)', paddingTop: '0.75rem', marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
                          <Icon name="event" size={15} style={{ verticalAlign: 'text-bottom', marginRight: '3px' }} />
                          {opp.deadline}
                        </span>
                        <button
                          className="button button-secondary"
                          onClick={() => setSelectedOpportunity(opp)}
                          style={{ padding: '6px 12px', fontSize: '13px', minHeight: '34px' }}
                          type="button"
                        >
                          {tx(language, 'View details', 'विवरण हेर्नुहोस्')}
                        </button>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Opportunity Details Modal */}
      {selectedOpportunity && (
        <Modal
          onClose={() => setSelectedOpportunity(null)}
          title={language === 'ne' && selectedOpportunity.nepaliTitle ? selectedOpportunity.nepaliTitle : selectedOpportunity.title}
        >
          <div className="opportunity-modal-content" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Badge tone={getTone(selectedOpportunity.category)}>
                {selectedOpportunity.category}
              </Badge>
              <Badge tone="sand">
                <Icon name="location_on" size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                {selectedOpportunity.location}
              </Badge>
              <Badge tone="slate">
                <Icon name="event" size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                {selectedOpportunity.deadline}
              </Badge>
            </div>

            <div>
              <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--muted)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {tx(language, 'Provider', 'संस्था / प्रदायक')}
              </h4>
              <p style={{ margin: 0, fontWeight: 600 }}>{selectedOpportunity.provider}</p>
            </div>

            <div>
              <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--muted)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {tx(language, 'Description', 'विवरण')}
              </h4>
              <p style={{ margin: 0, lineHeight: '1.6' }}>
                {language === 'ne' && selectedOpportunity.nepaliDescription ? selectedOpportunity.nepaliDescription : selectedOpportunity.description}
              </p>
            </div>

            {selectedOpportunity.eligibility && (
              <div>
                <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--muted)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {tx(language, 'Eligibility Criteria', 'योग्यता मापदण्ड')}
                </h4>
                <p style={{ margin: 0, lineHeight: '1.6' }}>{selectedOpportunity.eligibility}</p>
              </div>
            )}

            {selectedOpportunity.instructions && (
              <div style={{ background: 'var(--sand)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--ink)', fontSize: '14px' }}>
                  <Icon name="info" size={16} style={{ verticalAlign: 'text-bottom', marginRight: '4px' }} />
                  {tx(language, 'How to Apply / Instructions', 'आवेदन निर्देशन')}
                </h4>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6' }}>{selectedOpportunity.instructions}</p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              {expressedInterests[selectedOpportunity.id] ? (
                <span className="badge badge-mint" style={{ padding: '8px 14px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="check_circle" size={16} />
                  {tx(language, 'Interest expressed — provider informed', 'रुचि व्यक्त गरियो — प्रदायकलाई सूचित गरियो')}
                </span>
              ) : (
                <button
                  className="button button-primary"
                  onClick={() => setExpressedInterests((prev) => ({ ...prev, [selectedOpportunity.id]: true }))}
                  type="button"
                >
                  <Icon name="favorite" size={16} style={{ verticalAlign: 'text-bottom', marginRight: '4px' }} />
                  {tx(language, 'Express interest', 'रुचि व्यक्त गर्नुहोस्')}
                </button>
              )}
              <button
                className="button button-secondary"
                onClick={() => setSelectedOpportunity(null)}
                type="button"
              >
                {tx(language, 'Close', 'बन्द गर्नुहोस्')}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
