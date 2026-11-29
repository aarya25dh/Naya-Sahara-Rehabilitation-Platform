import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, EmptyState, ErrorState, Icon, Skeleton } from '../components/ui.jsx'
import SlotImage from '../components/SlotImage.jsx'
import { noticeImage } from '../config/images.js'
import { tx } from '../i18n.js'

function isGovernment(notice) {
  return notice.source === 'gov' || notice.sourceType === 'government'
}

function isPublished(notice) {
  return (
    (notice.publicationStatus === 'published' || (!notice.publicationStatus && notice.status === 'approved')) &&
    (notice.reviewStatus === 'approved' || (!notice.reviewStatus && notice.status === 'approved'))
  )
}

function deadlineDate(notice) {
  if (!notice.deadline) return null
  const date = new Date(notice.deadline)
  return Number.isNaN(date.getTime()) ? null : date
}

function isExpired(notice) {
  const date = deadlineDate(notice)
  if (!date) return false
  date.setHours(23, 59, 59, 999)
  return date.getTime() < Date.now()
}

function dateLabel(value, language) {
  if (!value) return tx(language, 'Not specified', 'उल्लेख गरिएको छैन')
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString(language === 'ne' ? 'ne-NP' : 'en', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
}

function summaryFor(notice, language) {
  if (language === 'ne') return notice.simplifiedSummary || notice.nepaliTranslation || notice.translation || notice.original || ''
  return notice.englishTranslation || notice.original || notice.translation || ''
}

function titleFor(notice, language) {
  return language === 'ne' && notice.nepaliTitle ? notice.nepaliTitle : notice.title
}

function SourceBadge({ notice, language }) {
  const government = isGovernment(notice)
  return (
    <Badge tone={government ? 'slate' : 'sage'}>
      {government ? tx(language, 'Government', 'सरकार') : tx(language, 'NGO', 'संस्था')}
    </Badge>
  )
}

function NoticeSkeletons() {
  return (
    <div className="public-notice-list" aria-label="Loading notices">
      {[0, 1, 2].map((item) => (
        <div className="public-notice-skeleton" key={item}>
          <Skeleton height="190px" />
          <Skeleton height="24px" width="72%" />
          <Skeleton height="16px" width="44%" />
          <Skeleton height="16px" width="86%" />
        </div>
      ))}
    </div>
  )
}

function readNotice(text, language) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return false
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = language === 'ne' ? 'ne-NP' : 'en-US'
  window.speechSynthesis.speak(utterance)
  return true
}

function NoticeDetail({ notice, language }) {
  const [contentLanguage, setContentLanguage] = useState(language)
  const [speechStatus, setSpeechStatus] = useState('')
  const government = isGovernment(notice)
  const body = contentLanguage === 'ne'
    ? notice.simplifiedSummary || notice.nepaliTranslation || notice.translation || notice.original || ''
    : notice.englishTranslation || notice.original || notice.translation || ''
  const title = titleFor(notice, contentLanguage)

  useEffect(() => {
    setContentLanguage(language)
  }, [language, notice.id])

  useEffect(() => () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }, [])

  const handleReadAloud = () => {
    if (!readNotice(`${title}. ${body}`, contentLanguage)) {
      setSpeechStatus(tx(language, 'Read-aloud is not supported in this browser.', 'यो ब्राउजरमा पढेर सुनाउने सुविधा उपलब्ध छैन।'))
      return
    }
    setSpeechStatus(tx(language, 'Read-aloud started on your device.', 'तपाईंको उपकरणमा पढेर सुनाउन सुरु भयो।'))
  }

  return (
    <div className="public-page">
      <section className="public-section public-section-paper">
        <div className="container public-notice-detail">
          <p className="public-breadcrumb"><Link to="/notices">{tx(language, 'Notices', 'सूचनाहरू')}</Link> / {title}</p>
          <div className="public-image-frame public-notice-detail-image">
            <SlotImage {...noticeImage(notice, government ? 'government' : 'ngo')} language={language} />
          </div>
          <div className={`public-notice-detail-copy ${isExpired(notice) ? 'public-notice-expired' : ''}`}>
            <div className="public-notice-meta">
              <SourceBadge language={language} notice={notice} />
              {isExpired(notice) && <Badge tone="terracotta">{tx(language, 'Expired', 'म्याद सकिएको')}</Badge>}
              {notice.category && <span className="public-tag">{notice.category}</span>}
            </div>
            <h1>{title}</h1>
            <div className="public-notice-detail-meta">
              <span><Icon name="account_balance" />{notice.sourceAuthority || notice.orgName || (government ? tx(language, 'Government of Nepal', 'नेपाल सरकार') : tx(language, 'NGO', 'संस्था'))}</span>
              <span><Icon name="location_on" />{notice.location || tx(language, 'Nepal', 'नेपाल')}</span>
              <span><Icon name="calendar_month" />{tx(language, 'Published', 'प्रकाशित')}: {dateLabel(notice.publicationDate || notice.publishedAt || notice.createdAt, language)}</span>
              <span><Icon name="event" />{tx(language, 'Deadline', 'अन्तिम मिति')}: {dateLabel(notice.deadline, language)}</span>
            </div>
            <div aria-label={tx(language, 'Notice language', 'सूचनाको भाषा')} className="public-language-switch" role="group">
              <button aria-pressed={contentLanguage === 'ne'} className={contentLanguage === 'ne' ? 'is-active' : ''} onClick={() => setContentLanguage('ne')} type="button">नेपाली</button>
              <button aria-pressed={contentLanguage === 'en'} className={contentLanguage === 'en' ? 'is-active' : ''} onClick={() => setContentLanguage('en')} type="button">English</button>
            </div>
            <button className="button button-secondary public-read-aloud" onClick={handleReadAloud} type="button">
              <Icon name="record_voice_over" size={19} />
              <span>{tx(language, 'Listen (Read aloud)', 'सुन्नुहोस्')}</span>
            </button>
            {speechStatus && <p aria-live="polite" className="public-form-status">{speechStatus}</p>}
            <div className="public-notice-full-text">
              <h2>{tx(language, 'Notice details', 'सूचनाको विवरण')}</h2>
              <p>{body || tx(language, 'Full notice text is not available.', 'सूचनाको पूर्ण पाठ उपलब्ध छैन।')}</p>
            </div>
            {notice.original && (contentLanguage === 'ne' ? notice.originalLanguage !== 'ne' : notice.originalLanguage === 'ne') && (
              <details className="public-original-text">
                <summary>{tx(language, 'View original public text', 'मूल सार्वजनिक पाठ हेर्नुहोस्')}</summary>
                <p>{notice.original}</p>
              </details>
            )}
            {(notice.contactEmail || notice.contactPhone || notice.sourceUrl) && (
              <div className="public-notice-contact">
                <h2>{tx(language, 'Contact and source', 'सम्पर्क र स्रोत')}</h2>
                {notice.contactEmail && <a href={`mailto:${notice.contactEmail}`}><Icon name="mail" />{notice.contactEmail}</a>}
                {notice.contactPhone && <a href={`tel:${notice.contactPhone}`}><Icon name="call" />{notice.contactPhone}</a>}
                {notice.sourceUrl && <a href={notice.sourceUrl} rel="noreferrer" target="_blank"><Icon name="open_in_new" />{tx(language, 'Official source', 'आधिकारिक स्रोत')}</a>}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function PublicNoticesPage({ notices = [], loading = false, error = '', onRetry, noticeId, language }) {
  const [activeTab, setActiveTab] = useState('government')
  const [locationFilter, setLocationFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [deadlineFilter, setDeadlineFilter] = useState('')
  const publishedNotices = notices.filter(isPublished)

  if (noticeId) {
    const notice = publishedNotices.find((item) => item.id === noticeId)
    if (loading && !notice) {
      return (
        <section className="public-section public-section-paper">
          <div className="container public-detail-loading">
            <Skeleton height="300px" />
            <Skeleton height="40px" width="68%" />
            <Skeleton height="20px" width="48%" />
          </div>
        </section>
      )
    }
    if (!notice) {
      return (
        <section className="public-section public-section-paper">
          <div className="container">
            {error ? (
              <ErrorState message={error} onRetry={onRetry} />
            ) : (
              <EmptyState
                illustration="empty.notices"
                title={tx(language, 'Notice not found', 'सूचना फेला परेन')}
                text={tx(language, 'This notice may no longer be published.', 'यो सूचना अब प्रकाशित नहुन सक्छ।')}
                action={<Link className="button button-secondary" to="/notices">{tx(language, 'Browse notices', 'सूचनाहरू हेर्नुहोस्')}</Link>}
              />
            )}
          </div>
        </section>
      )
    }
    return <NoticeDetail language={language} notice={notice} />
  }

  const tabNotices = publishedNotices.filter((notice) => (
    activeTab === 'government' ? isGovernment(notice) : !isGovernment(notice)
  ))
  const locations = [...new Set(tabNotices.map((notice) => notice.location).filter(Boolean))].sort()
  const categories = [...new Set(tabNotices.map((notice) => notice.category).filter(Boolean))].sort()
  const filteredNotices = tabNotices.filter((notice) => {
    if (locationFilter && notice.location !== locationFilter) return false
    if (categoryFilter && notice.category !== categoryFilter) return false
    if (deadlineFilter === 'upcoming' && (!notice.deadline || isExpired(notice))) return false
    if (deadlineFilter === 'expired' && !isExpired(notice)) return false
    return true
  })
  const governmentCount = publishedNotices.filter(isGovernment).length
  const ngoCount = publishedNotices.filter((notice) => !isGovernment(notice)).length

  return (
    <div className="public-page">
      <section className="public-section public-section-paper">
        <div className="container">
          <div className="public-page-intro">
            <h1>{tx(language, 'Public notices', 'सार्वजनिक सूचनाहरू')}</h1>
            <p>{tx(language, 'Browse published government notices and NGO opportunities. Check each notice for its location, requirements and deadline.', 'प्रकाशित सरकारी सूचना र संस्थाका अवसरहरू हेर्नुहोस्। स्थान, योग्यता र अन्तिम मिति प्रत्येक सूचनामा जाँच गर्नुहोस्।')}</p>
          </div>
          <div aria-label={tx(language, 'Notice source', 'सूचनाको स्रोत')} className="public-notice-tabs" role="tablist">
            <button aria-selected={activeTab === 'government'} className={activeTab === 'government' ? 'is-active' : ''} onClick={() => setActiveTab('government')} role="tab" type="button">
              <Icon name="account_balance" />{tx(language, 'Government', 'सरकार')} <span>{governmentCount}</span>
            </button>
            <button aria-selected={activeTab === 'ngo'} className={activeTab === 'ngo' ? 'is-active' : ''} onClick={() => setActiveTab('ngo')} role="tab" type="button">
              <Icon name="campaign" />{tx(language, 'NGO', 'संस्था')} <span>{ngoCount}</span>
            </button>
          </div>
          <div className="public-filter-bar">
            <label>
              <span className="sr-only">{tx(language, 'Filter by location', 'स्थान अनुसार छान्नुहोस्')}</span>
              <select onChange={(event) => setLocationFilter(event.target.value)} value={locationFilter}>
                <option value="">{tx(language, 'All locations', 'सबै स्थान')}</option>
                {locations.map((location) => <option key={location} value={location}>{location}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">{tx(language, 'Filter by category', 'वर्ग अनुसार छान्नुहोस्')}</span>
              <select onChange={(event) => setCategoryFilter(event.target.value)} value={categoryFilter}>
                <option value="">{tx(language, 'All categories', 'सबै वर्ग')}</option>
                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">{tx(language, 'Filter by deadline', 'अन्तिम मिति अनुसार छान्नुहोस्')}</span>
              <select onChange={(event) => setDeadlineFilter(event.target.value)} value={deadlineFilter}>
                <option value="">{tx(language, 'All deadlines', 'सबै अन्तिम मिति')}</option>
                <option value="upcoming">{tx(language, 'Upcoming', 'आगामी')}</option>
                <option value="expired">{tx(language, 'Expired', 'म्याद सकिएको')}</option>
              </select>
            </label>
          </div>
          <p aria-live="polite" className="public-result-count">{tx(language, `${filteredNotices.length} notices`, `${filteredNotices.length} सूचना`)}</p>
          {loading ? (
            <NoticeSkeletons />
          ) : (
            <>
              {error && <ErrorState message={tx(language, 'Notices could not be refreshed. Please retry.', 'सूचनाहरू ताजा गर्न सकिएन। कृपया पुन: प्रयास गर्नुहोस्।')} onRetry={onRetry} />}
              {filteredNotices.length ? (
                <div className="public-notice-list">
                  {filteredNotices.map((notice) => {
                    const expired = isExpired(notice)
                    return (
                      <article className={`public-notice-list-card ${expired ? 'public-notice-expired' : ''}`} key={notice.id}>
                        <Link className="public-card-image" to={`/notices/${notice.id}`}>
                          <SlotImage {...noticeImage(notice, isGovernment(notice) ? 'government' : 'ngo')} language={language} />
                        </Link>
                        <div className="public-notice-list-content">
                          <div className="public-notice-meta">
                            <SourceBadge language={language} notice={notice} />
                            {notice.category && <span className="public-tag">{notice.category}</span>}
                            {expired && <Badge tone="terracotta">{tx(language, 'Expired', 'म्याद सकिएको')}</Badge>}
                          </div>
                          <h2><Link to={`/notices/${notice.id}`}>{titleFor(notice, language)}</Link></h2>
                          <p>{summaryFor(notice, language) || tx(language, 'Notice details are available on the notice page.', 'सूचनाको पृष्ठमा विवरण उपलब्ध छ।')}</p>
                          <div className="public-notice-detail-line">
                            <span><Icon name="location_on" size={17} />{notice.location || tx(language, 'Nepal', 'नेपाल')}</span>
                            <span><Icon name="calendar_month" size={17} />{tx(language, 'Published', 'प्रकाशित')}: {dateLabel(notice.publicationDate || notice.publishedAt || notice.createdAt, language)}</span>
                            <span><Icon name="event" size={17} />{tx(language, 'Deadline', 'अन्तिम मिति')}: {dateLabel(notice.deadline, language)}</span>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <EmptyState
                  illustration={locationFilter || categoryFilter || deadlineFilter ? 'empty.search' : 'empty.notices'}
                  title={tx(language, 'No notices found', 'सूचना फेला परेन')}
                  text={tx(language, 'Try another filter or check again later.', 'अर्को फिल्टर प्रयास गर्नुहोस् वा पछि फेरि हेर्नुहोस्।')}
                  action={(locationFilter || categoryFilter || deadlineFilter) && (
                    <button className="button button-secondary" onClick={() => { setLocationFilter(''); setCategoryFilter(''); setDeadlineFilter('') }} type="button">
                      {tx(language, 'Clear filters', 'फिल्टर हटाउनुहोस्')}
                    </button>
                  )}
                />
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}
