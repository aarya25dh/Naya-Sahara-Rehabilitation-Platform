import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, EmptyState, ErrorState, Icon, Skeleton } from '../components/ui.jsx'
import SlotImage from '../components/SlotImage.jsx'
import { IMAGE_PATHS, noticeImage, orgImage } from '../config/images.js'
import { tx } from '../i18n.js'

function isVerified(organization) {
  return organization.verificationStatus === 'verified'
}

function isPublished(notice) {
  return (
    (notice.publicationStatus === 'published' || (!notice.publicationStatus && notice.status === 'approved')) &&
    (notice.reviewStatus === 'approved' || (!notice.reviewStatus && notice.status === 'approved'))
  )
}

function isExpired(notice) {
  if (!notice.deadline) return false
  const deadline = new Date(notice.deadline)
  if (Number.isNaN(deadline.getTime())) return false
  deadline.setHours(23, 59, 59, 999)
  return deadline.getTime() < Date.now()
}

function VerifiedMark({ language }) {
  return (
    <span className="verified-mark" title={tx(language, 'Verified organization', 'प्रमाणित संस्था')}>
      <SlotImage
        alt={tx(language, 'Verified organization', 'प्रमाणित संस्था')}
        className="verified-mark-image"
        ratio="1 / 1"
        src={IMAGE_PATHS.icons.verifiedBadge}
      />
    </span>
  )
}

function LoadingGrid() {
  return (
    <div className="public-card-grid public-card-grid-three" aria-label="Loading organizations">
      {Array.from({ length: 3 }, (_, index) => (
        <div className="public-card-skeleton" key={index}>
          <Skeleton height="190px" />
          <Skeleton height="24px" width="68%" />
          <Skeleton height="16px" width="42%" />
          <Skeleton height="16px" width="84%" />
        </div>
      ))}
    </div>
  )
}

function OrganizationCard({ organization, language }) {
  const image = orgImage(organization.id, 'cover')
  const tags = [
    ...(Array.isArray(organization.focusTags) ? organization.focusTags : []),
    organization.category,
    ...String(organization.focus || '').split(/[;,]/).map((tag) => tag.trim()),
  ].filter(Boolean).slice(0, 3)

  return (
    <article className="public-org-card">
      <Link aria-label={`${tx(language, 'View organization', 'Бारेमा हेर्नुहोस्')}: ${organization.name}`} className="public-card-image" to={`/organizations/${organization.id}`}>
        <SlotImage
          {...image}
          alt={{
            en: `Support services offered by ${organization.name}`,
            ne: `${organization.name} ले दिने सहयोग सेवाहरू`,
          }}
          language={language}
        />
      </Link>
      <div className="public-card-content">
        <div className="public-card-title-row">
          <h2><Link to={`/organizations/${organization.id}`}>{organization.name}</Link></h2>
          <VerifiedMark language={language} />
        </div>
        <p className="public-card-location"><Icon name="location_on" size={18} />{organization.location}</p>
        {organization.focus && <p className="public-org-focus">{organization.focus}</p>}
        <div className="public-tag-list">
          {tags.map((tag, index) => <span className="public-tag" key={`${index}-${tag}`}>{tag}</span>)}
        </div>
      </div>
    </article>
  )
}

function OrganizationDetail({
  organization,
  organizationsLoading,
  organizationsError,
  onRetry,
  notices,
  noticesLoading,
  noticesError,
  onRetryNotices,
  role,
  onRequestConversation,
  language,
}) {
  if (!organization && organizationsLoading) {
    return (
      <section className="public-section public-section-paper">
        <div className="container public-detail-loading">
          <Skeleton height="320px" />
          <Skeleton height="40px" width="50%" />
          <Skeleton height="20px" width="80%" />
        </div>
      </section>
    )
  }

  if (!organization) {
    return (
      <section className="public-section public-section-paper">
        <div className="container">
          {organizationsError ? (
            <ErrorState message={organizationsError} onRetry={onRetry} />
          ) : (
            <EmptyState
              illustration="empty.organizations"
              title={tx(language, 'Organization not found', 'संस्था फेला परेन')}
              text={tx(language, 'This profile may no longer be publicly listed.', 'यो प्रोफाइल अहिले सार्वजनिक सूचीमा नहुन सक्छ।')}
              action={<Link className="button button-secondary" to="/organizations">{tx(language, 'Browse organizations', 'संस्थाहरू हेर्नुहोस्')}</Link>}
            />
          )}
        </div>
      </section>
    )
  }

  const services = Array.isArray(organization.services)
    ? organization.services
    : String(organization.focus || organization.category || '').split(/[;,]/).map((service) => service.trim()).filter(Boolean)
  const districts = Array.isArray(organization.districtsServed)
    ? organization.districtsServed
    : Array.isArray(organization.districts)
      ? organization.districts
      : [organization.location].filter(Boolean)
  const activeNotices = notices.filter((notice) => {
    if (!isPublished(notice) || isExpired(notice) || notice.source === 'gov' || notice.sourceType === 'government') return false
    return (
      notice.organizationId === organization.id ||
      notice.orgId === organization.id ||
      notice.orgName === organization.name ||
      notice.sourceAuthority === organization.name
    )
  })

  return (
    <div className="public-page">
      <section className="public-section public-section-paper organization-detail-hero">
        <div className="container">
          <div className="public-image-frame organization-detail-cover">
            <SlotImage
              {...orgImage(organization.id, 'cover')}
              alt={{
                en: `Cover image for ${organization.name}`,
                ne: `${organization.name} संस्थाको आवरण तस्बिर`,
              }}
              language={language}
            />
          </div>
          <div className="organization-detail-heading">
            <div>
              <p className="public-breadcrumb"><Link to="/organizations">{tx(language, 'Organizations', 'संस्थाहरू')}</Link> / {organization.name}</p>
              <div className="public-card-title-row">
                <h1>{organization.name}</h1>
                <VerifiedMark language={language} />
              </div>
              <p className="public-card-location"><Icon name="location_on" size={18} />{organization.location}</p>
            </div>
            <div className="organization-detail-actions">
              <Link className="button public-donate-button" to={`/donate?organization=${encodeURIComponent(organization.id)}`}>
                {tx(language, 'Donate', 'सहयोग गर्नुहोस्')}
              </Link>
              {role === 'member' && (
                <button className="button button-secondary" onClick={() => onRequestConversation?.(organization)} type="button">
                  <Icon name="chat" />{tx(language, 'Request a message', 'सन्देश अनुरोध गर्नुहोस्')}
                </button>
              )}
              {role === 'guest' && (
                <Link className="button button-secondary" to={`/login?next=${encodeURIComponent(`/organizations/${organization.id}`)}`}>
                  <Icon name="chat" />{tx(language, 'Log in to message', 'सन्देशका लागि लगइन')}
                </Link>
              )}
            </div>
          </div>
          {organizationsError && <ErrorState message={organizationsError} onRetry={onRetry} />}
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container organization-detail-grid">
          <div>
            <h2>{tx(language, 'About', 'परिचय')}</h2>
            <p>{organization.about || organization.description || organization.focus || tx(language, 'Organization profile information is not available yet.', 'संस्थाको प्रोफाइल विवरण अहिले उपलब्ध छैन।')}</p>
          </div>
          <div>
            <h2>{tx(language, 'Services', 'सेवाहरू')}</h2>
            {services.length ? (
              <ul className="public-detail-list">{services.map((service, index) => <li key={`${index}-${service}`}>{service}</li>)}</ul>
            ) : (
              <p>{tx(language, 'No service details have been added.', 'सेवाको विवरण थपिएको छैन।')}</p>
            )}
          </div>
          <div>
            <h2>{tx(language, 'Districts served', 'सेवा उपलब्ध जिल्ला')}</h2>
            <ul className="public-detail-list">{districts.map((district) => <li key={district}>{district}</li>)}</ul>
          </div>
          <div>
            <h2>{tx(language, 'Contact', 'सम्पर्क')}</h2>
            <div className="public-contact-list">
              {organization.contactPhone && <a href={`tel:${organization.contactPhone}`}><Icon name="call" />{organization.contactPhone}</a>}
              {organization.contactEmail && <a href={`mailto:${organization.contactEmail}`}><Icon name="mail" />{organization.contactEmail}</a>}
              {!organization.contactPhone && !organization.contactEmail && <p>{tx(language, 'Contact details are not available.', 'सम्पर्क विवरण उपलब्ध छैन।')}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="public-section public-section-paper">
        <div className="container">
          <div className="public-section-heading">
            <h2>{tx(language, 'Active notices from this organization', 'यस संस्थाका सक्रिय सूचनाहरू')}</h2>
          </div>
          {noticesLoading ? (
            <div className="public-card-grid public-card-grid-three">
              {[0, 1, 2].map((item) => <Skeleton className="public-card-skeleton" height="210px" key={item} />)}
            </div>
          ) : (
            <>
              {noticesError && <ErrorState message={noticesError} onRetry={onRetryNotices} />}
              {activeNotices.length ? (
                <div className="public-card-grid public-card-grid-three">
                  {activeNotices.map((notice) => (
                    <Link className="public-notice-card public-notice-card-link" key={notice.id} to={`/notices/${notice.id}`}>
                      <div className="public-card-image">
                        <SlotImage {...noticeImage(notice, 'ngo')} language={language} />
                      </div>
                      <div className="public-card-content">
                        <Badge tone="sage">{tx(language, 'NGO', 'संस्था')}</Badge>
                        <h3>{language === 'ne' && notice.nepaliTitle ? notice.nepaliTitle : notice.title}</h3>
                        <p>{notice.simplifiedSummary || notice.nepaliTranslation || notice.translation || notice.original}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <EmptyState
                  illustration="empty.notices"
                  title={tx(language, 'No active notices', 'सक्रिय सूचना छैन')}
                  text={tx(language, 'This organization has no current public notices.', 'यस संस्थाका हाल нийтэд нээлттэй सूचना छैनन्।')}
                />
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default function PublicOrganizationsPage({
  organizations = [],
  loading = false,
  error = '',
  onRetry,
  notices = [],
  noticesLoading = false,
  noticesError = '',
  onRetryNotices,
  organizationId,
  role = 'guest',
  onRequestConversation,
  language,
}) {
  const [query, setQuery] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const verifiedOrganizations = organizations.filter(isVerified)
  const locations = useMemo(
    () => [...new Set(verifiedOrganizations.map((organization) => organization.location).filter(Boolean))].sort(),
    [verifiedOrganizations],
  )
  const categories = useMemo(
    () => [...new Set(verifiedOrganizations.map((organization) => organization.category).filter(Boolean))].sort(),
    [verifiedOrganizations],
  )
  const filteredOrganizations = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase()
    return verifiedOrganizations.filter((organization) => {
      if (locationFilter && organization.location !== locationFilter) return false
      if (categoryFilter && organization.category !== categoryFilter) return false
      if (!needle) return true
      const searchable = `${organization.name} ${organization.location || ''} ${organization.category || ''} ${organization.focus || ''} ${(organization.services || []).join(' ')} ${(organization.areasOfSupport || []).join(' ')}`.toLocaleLowerCase()
      return searchable.includes(needle)
    })
  }, [verifiedOrganizations, query, locationFilter, categoryFilter])

  if (organizationId) {
    const organization = verifiedOrganizations.find((item) => item.id === organizationId)
    return (
      <OrganizationDetail
        organization={organization}
        organizationsLoading={loading}
        organizationsError={error}
        onRetry={onRetry}
        notices={notices}
        noticesLoading={noticesLoading}
        noticesError={noticesError}
        onRetryNotices={onRetryNotices}
        role={role}
        onRequestConversation={onRequestConversation}
        language={language}
      />
    )
  }

  return (
    <div className="public-page">
      <section className="public-section public-section-paper">
        <div className="container">
          <div className="public-page-intro">
            <h1>{tx(language, 'Verified organizations', 'प्रमाणित संस्थाहरू')}</h1>
            <p>{tx(language, 'Explore organizations offering support and services for women across Nepal.', 'नेपालभर महिलाका लागि सहयोग र सेवा दिने संस्थाहरू हेर्नुहोस्।')}</p>
          </div>
          <div className="public-filter-bar">
            <label className="public-filter-search">
              <span className="sr-only">{tx(language, 'Search organizations', 'संस्था खोज्नुहोस्')}</span>
              <Icon name="search" />
              <input onChange={(event) => setQuery(event.target.value)} placeholder={tx(language, 'Search name or service', 'नाम वा सेवा खोज्नुहोस्')} value={query} />
            </label>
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
          </div>
          <div aria-live="polite" className="public-result-count">
            {tx(language, `${filteredOrganizations.length} organizations`, `${filteredOrganizations.length} संस्था`)}
          </div>
          {loading ? (
            <LoadingGrid />
          ) : (
            <>
              {error && <ErrorState message={tx(language, 'Organizations could not be refreshed. Available profiles are still shown.', 'संस्थाहरूको नयाँ विवरण ल्याउन सकिएन। उपलब्ध प्रोफाइल देखाइँदैछन्।')} onRetry={onRetry} />}
              {filteredOrganizations.length ? (
                <div className="public-card-grid public-card-grid-three">
                  {filteredOrganizations.map((organization) => (
                    <OrganizationCard key={organization.id} language={language} organization={organization} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  illustration={query || locationFilter || categoryFilter ? 'empty.search' : 'empty.organizations'}
                  title={tx(language, 'No organizations found', 'संस्था फेला परेन')}
                  text={tx(language, 'Try another search or clear the filters.', 'अर्को खोज प्रयास गर्नुहोस् वा फिल्टर हटाउनुहोस्।')}
                  action={(query || locationFilter || categoryFilter) && (
                    <button className="button button-secondary" onClick={() => { setQuery(''); setLocationFilter(''); setCategoryFilter('') }} type="button">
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
