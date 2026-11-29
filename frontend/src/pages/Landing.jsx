import { Link } from 'react-router-dom'
import { Badge, Card, EmptyState, ErrorState, Icon, Skeleton } from '../components/ui.jsx'
import SlotImage from '../components/SlotImage.jsx'
import { IMAGE_PATHS, noticeImage, orgImage } from '../config/images.js'
import { tx } from '../i18n.js'

function isPublished(notice) {
  return (
    (notice.publicationStatus === 'published' || (!notice.publicationStatus && notice.status === 'approved')) &&
    (notice.reviewStatus === 'approved' || (!notice.reviewStatus && notice.status === 'approved'))
  )
}

function noticeDate(notice) {
  const value = notice.publishedAt || notice.publicationDate || notice.createdAt
  const date = value ? new Date(value) : null
  return date && !Number.isNaN(date.getTime()) ? date.getTime() : 0
}

function formatDate(value, language) {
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

function LoadingCards({ count = 3, className = '' }) {
  return (
    <div className={className}>
      {Array.from({ length: count }, (_, index) => (
        <div className="public-card-skeleton" key={index}>
          <Skeleton height="180px" />
          <Skeleton height="24px" width="70%" />
          <Skeleton height="16px" width="48%" />
          <Skeleton height="16px" width="88%" />
        </div>
      ))}
    </div>
  )
}

export default function LandingPage({
  language,
  organizations = [],
  organizationsLoading = false,
  organizationsError = '',
  notices = [],
  noticesLoading = false,
  noticesError = '',
  onRetryOrganizations,
  onRetryNotices,
}) {
  const verifiedOrganizations = organizations
    .filter((organization) => organization.verificationStatus === 'verified')
    .slice(0, 3)
  const latestNotices = notices
    .filter(isPublished)
    .sort((a, b) => noticeDate(b) - noticeDate(a))
    .slice(0, 3)

  const steps = [
    {
      icon: 'apartment',
      title: tx(language, 'An NGO registers', 'संस्था दर्ता हुन्छ'),
      text: tx(language, 'A Platform Admin reviews the organization before its public profile is listed.', 'प्लेटफर्म प्रशासकले सार्वजनिक सूचीमा राख्नुअघि संस्थाको समीक्षा गर्छन्।'),
    },
    {
      icon: 'assignment_turned_in',
      title: tx(language, 'A caseworker prepares a handover', 'केसवर्करले हस्तान्तरण तयारी गर्छन्'),
      text: tx(language, 'The caseworker records service reminders and gives the woman a one-time claim code at release.', 'केसवर्करले सेवा सम्झना टिपोट गरी रिहाइमा महिलालाई एकपटक प्रयोग हुने दाबी कोड दिन्छन्।'),
    },
    {
      icon: 'explore',
      title: tx(language, 'A woman finds public support', 'महिलाले सार्वजनिक सहयोग खोज्छिन्'),
      text: tx(language, 'With a nickname and PIN, she can browse public opportunities and notices.', 'उपनाम र PIN प्रयोग गरी उनले सार्वजनिक अवसर र सूचनाहरू हेर्न सक्छिन्।'),
    },
  ]

  return (
    <div className="public-page landing-page">
      <section className="public-section public-section-paper landing-hero">
        <div className="container landing-hero-grid">
          <div className="landing-hero-copy">
            <span className="hero-brand-title">
              Naya Sahara · नयाँ सहारा
            </span>
            <h1 className="landing-hero-heading">
              {tx(language, 'Support that continues beyond release.', 'रिहाइपछि पनि निरन्तर रहने सहयोग।')}
            </h1>
            <p className="landing-hero-desc">
              {tx(
                language,
                'Naya Sahara helps NGOs and caseworkers connect women in Nepal with service support, verified organizations and public opportunities.',
                'नयाँ सहाराले नेपालका गैरसरकारी संस्था र केसवर्करलाई महिलासँग सेवा सहयोग, प्रमाणित संस्था र सार्वजनिक अवसर जोड्न मद्दत गर्छ।'
              )}
            </p>
            <div className="landing-hero-cta">
              <Link className="button button-primary" to="/login">{tx(language, 'Get started', 'सुरु गर्नुहोस्')}</Link>
              <Link className="button button-secondary" to="/organizations">{tx(language, 'Find support', 'सहयोग खोज्नुहोस्')}</Link>
            </div>
            <div className="landing-hero-auth-links">
              <span>{tx(language, 'Already a member?', 'पहिले नै सदस्य हुनुहुन्छ?')}</span>
              <Link className="hero-auth-link" to="/login">{tx(language, 'Sign in', 'लगइन गर्नुहोस्')}</Link>
              <span className="hero-auth-divider" aria-hidden="true">·</span>
              <Link className="hero-auth-link" to="/register">{tx(language, 'Create account', 'खाता बनाउनुहोस्')}</Link>
            </div>
          </div>
          <div className="public-image-frame landing-hero-media">
            <SlotImage
              alt={{
                en: 'Women in Nepal collaborating and accessing community support',
                ne: 'सामुदायिक सहयोग र अवसरमा सहभागी हुँदै गरेका नेपाली महिलाहरू',
              }}
              className="landing-hero-img"
              fit="cover"
              language={language}
              priority
              ratio="4 / 3"
              slot="home.hero"
            />
          </div>
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container">
          <div className="public-section-heading">
            <h2>{tx(language, 'How it works', 'कसरी काम गर्छ')}</h2>
          </div>
          <ol className="home-steps">
            {steps.map((step, index) => (
              <li className="home-step" key={step.title}>
                <span className="home-step-icon"><Icon name={step.icon} size={24} /></span>
                <span className="home-step-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="public-section public-section-paper">
        <div className="container">
          <div className="public-section-heading public-section-heading-row">
            <div>
              <h2>{tx(language, 'Featured verified organizations', 'प्रमुख प्रमाणित संस्थाहरू')}</h2>
              {!organizationsLoading && !organizationsError && (
                <p>{tx(language, `${verifiedOrganizations.length} verified organizations`, `${verifiedOrganizations.length} प्रमाणित संस्था`)}</p>
              )}
            </div>
            <Link className="public-text-link" to="/organizations">{tx(language, 'View all organizations', 'सबै संस्था हेर्नुहोस्')}</Link>
          </div>
          {organizationsLoading ? (
            <LoadingCards className="public-card-grid public-card-grid-three" />
          ) : (
            <>
              {organizationsError && !verifiedOrganizations.length && (
                <ErrorState
                  message={tx(language, 'Organizations could not be refreshed. Showing available directory data.', 'संस्थाहरूको नयाँ विवरण ल्याउन सकिएन। उपलब्ध निर्देशिका देखाइँदैछ।')}
                  onRetry={onRetryOrganizations}
                />
              )}
              {verifiedOrganizations.length ? (
                <div className="public-card-grid public-card-grid-three">
                  {verifiedOrganizations.map((organization) => {
                    const tags = [
                      ...(Array.isArray(organization.focusTags) ? organization.focusTags : []),
                      organization.category,
                      ...String(organization.focus || '').split(/[;,]/).map((tag) => tag.trim()),
                    ].filter(Boolean).slice(0, 3)
                    return (
                      <Card className="public-org-card" key={organization.id}>
                        <Link className="public-card-image" to={`/organizations/${organization.id}`}>
                          <SlotImage
                            {...orgImage(organization.id, 'cover')}
                            alt={{
                              en: `Support services offered by ${organization.name}`,
                              ne: `${organization.name} ले दिने सहयोग सेवाहरू`,
                            }}
                            language={language}
                          />
                        </Link>
                        <div className="public-card-content" style={{ display: 'flex', flexDirection: 'column' }}>
                          <div className="public-card-title-row">
                            <h3><Link to={`/organizations/${organization.id}`}>{organization.name}</Link></h3>
                            <span className="verified-mark" title={tx(language, 'Verified organization', 'प्रमाणित संस्था')}>
                              <SlotImage
                                alt={tx(language, 'Verified organization', 'प्रमाणित संस्था')}
                                className="verified-mark-image"
                                ratio="1 / 1"
                                src={IMAGE_PATHS.icons.verifiedBadge}
                              />
                            </span>
                          </div>
                          <p className="public-card-location"><Icon name="location_on" size={18} />{organization.location}</p>
                          {(organization.shortDescription || organization.focus) && (
                            <p style={{ margin: '6px 0 10px', fontSize: '13px', color: 'var(--ink)', lineHeight: '1.45', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                              {organization.shortDescription || organization.focus}
                            </p>
                          )}
                          <div className="public-tag-list" style={{ marginBottom: '12px' }}>
                            {tags.map((tag) => <span className="public-tag" key={tag}>{tag}</span>)}
                          </div>
                          <div style={{ marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--line)' }}>
                            <Link
                              className="button button-secondary"
                              style={{ width: '100%', textAlign: 'center', justifyContent: 'center', fontSize: '13px', padding: '7px 12px' }}
                              to={`/organizations/${organization.id}`}
                            >
                              {tx(language, 'View organisation', 'संस्था हेर्नुहोस्')}
                            </Link>
                          </div>
                        </div>
                      </Card>
                    )
                  })}
                </div>
              ) : (
                <EmptyState
                  illustration="empty.organizations"
                  title={tx(language, 'No verified organizations are listed yet', 'अहिलेसम्म प्रमाणित संस्था सूचीबद्ध छैनन्')}
                  text={tx(language, 'Please check again later or browse public notices.', 'पछि फेरि हेर्नुहोस् वा सार्वजनिक सूचनाहरू हेर्नुहोस्।')}
                />
              )}
            </>
          )}
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container">
          <div className="public-section-heading public-section-heading-row">
            <div>
              <h2>{tx(language, 'Latest public notices', 'नयाँ सार्वजनिक सूचनाहरू')}</h2>
              {!noticesLoading && !noticesError && (
                <p>{tx(language, `${latestNotices.length} recent published notices`, `${latestNotices.length} हालै प्रकाशित सूचना`)}</p>
              )}
            </div>
            <Link className="public-text-link" to="/notices">{tx(language, 'View all notices', 'सबै सूचना हेर्नुहोस्')}</Link>
          </div>
          {noticesLoading ? (
            <LoadingCards className="public-card-grid public-card-grid-three" />
          ) : (
            <>
              {noticesError && (
                <ErrorState
                  message={tx(language, 'Notices could not be loaded. Please retry.', 'सूचनाहरू लोड गर्न सकिएन। कृपया पुन: प्रयास गर्नुहोस्।')}
                  onRetry={onRetryNotices}
                />
              )}
              {latestNotices.length ? (
                <div className="public-card-grid public-card-grid-three">
                  {latestNotices.map((notice) => {
                    const government = notice.source === 'gov' || notice.sourceType === 'government'
                    const summary = language === 'ne'
                      ? notice.simplifiedSummary || notice.nepaliTranslation || notice.translation || notice.original
                      : notice.englishTranslation || notice.original || notice.translation
                    return (
                      <Card className="public-notice-card" key={notice.id}>
                        <Link className="public-card-image" to={`/notices/${notice.id}`}>
                          <SlotImage
                            {...noticeImage(notice, government ? 'government' : 'ngo')}
                            language={language}
                          />
                        </Link>
                        <div className="public-card-content">
                          <div className="public-notice-meta">
                            <Badge tone={government ? 'slate' : 'sage'}>{government ? tx(language, 'Government', 'सरकार') : tx(language, 'NGO', 'संस्था')}</Badge>
                            <span>{formatDate(notice.publishedAt || notice.publicationDate, language)}</span>
                          </div>
                          <h3><Link to={`/notices/${notice.id}`}>{language === 'ne' && notice.nepaliTitle ? notice.nepaliTitle : notice.title}</Link></h3>
                          <p>{summary || tx(language, 'Public notice details are available.', 'सार्वजनिक सूचनाको विवरण उपलब्ध छ।')}</p>
                          <div className="public-notice-detail-line">
                            <span><Icon name="location_on" size={17} />{notice.location || tx(language, 'Nepal', 'नेपाल')}</span>
                            <span><Icon name="event" size={17} />{tx(language, 'Deadline', 'अन्तिम मिति')}: {formatDate(notice.deadline, language)}</span>
                          </div>
                        </div>
                      </Card>
                    )
                  })}
                </div>
              ) : (
                <EmptyState
                  illustration="empty.notices"
                  title={tx(language, 'No published notices yet', 'अहिलेसम्म प्रकाशित सूचना छैन')}
                  text={tx(language, 'Published government and NGO notices will appear here.', 'प्रकाशित सरकारी र संस्थागत सूचना यहाँ देखिनेछन्।')}
                />
              )}
            </>
          )}
        </div>
      </section>

      <section className="public-section public-section-paper">
        <div className="container privacy-section">
          <div className="public-image-frame">
            <SlotImage language={language} slot="home.privacy" />
          </div>
          <div className="privacy-section-copy">
            <h2>{tx(language, 'Privacy and safety come first', 'गोपनीयता र सुरक्षा पहिलो प्राथमिकता')}</h2>
            <p>{tx(language, 'Naya Sahara is designed around pseudonymous profiles and a limited service record. Women use a nickname; access begins with a handover code; chat starts only after a message request is accepted.', 'नयाँ सहारा उपनाममा आधारित प्रोफाइल र सीमित सेवा अभिलेखलाई ध्यानमा राखेर बनाइएको हो। महिलाले उपनाम प्रयोग गर्छिन्; पहुँच हस्तान्तरण कोडबाट सुरु हुन्छ; सन्देश अनुरोध स्वीकार भएपछि मात्र कुराकानी खुल्छ।')}</p>
            <ul className="privacy-feature-list">
              <li><Icon name="visibility_off" />{tx(language, 'Nickname-only member profiles', 'उपनाममा आधारित सदस्य प्रोफाइल')}</li>
              <li><Icon name="key" />{tx(language, 'One-time handover-code access', 'एकपटक प्रयोग हुने हस्तान्तरण कोड')}</li>
              <li><Icon name="logout" />{tx(language, 'Quick Exit control', 'छिटो बाहिरिने सुविधा')}</li>
              <li><Icon name="chat" />{tx(language, 'Text-only chat with message requests', 'सन्देश अनुरोधसहितको पाठ संवाद')}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container" style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto' }}>
          <div className="public-section-heading">
            <h2>{tx(language, 'Community & Reintegration', 'समुदाय र पुनःस्थापना')}</h2>
            <p style={{ maxWidth: '640px', margin: '0.5rem auto 1.5rem', lineHeight: '1.6' }}>
              {tx(
                language,
                'Reintegration thrives on encouragement and shared experiences. Our opt-in community directory allows registered members to connect with peers in their region, exchange encouragement, and explore opportunities without revealing private legal records.',
                'पुनःस्थापना आपसी हौसला र साझा अनुभवबाट बलियो हुन्छ। हाम्रो ऐच्छिक समुदाय निर्देशिकाले दर्ता भएका सदस्यहरूलाई आफ्नो क्षेत्रका साथीहरूसँग जोडिन, अनुभव साटासाट गर्न र कानुनी विवरण नखुलाई अवसर खोज्न सहयोग पुर्‍याउँछ।'
              )}
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', textAlign: 'left' }}>
            <Card style={{ padding: '1.25rem' }}>
              <Icon name="groups" size={24} style={{ color: 'var(--sage)', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '17px', margin: '0 0 6px 0' }}>{tx(language, 'Peer Solidarity', 'साथी ऐक्यबद्धता')}</h3>
              <p style={{ fontSize: '14px', margin: 0, color: 'var(--muted)', lineHeight: '1.5' }}>
                {tx(language, 'Connect with women on similar journeys, sharing vocational advice and encouragement.', 'समान यात्रामा रहेका साथीहरूसँग जोडिँदै सीप र हौसलाका कुराहरू साटासाट गर्नुहोस्।')}
              </p>
            </Card>
            <Card style={{ padding: '1.25rem' }}>
              <Icon name="verified_user" size={24} style={{ color: 'var(--marigold)', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '17px', margin: '0 0 6px 0' }}>{tx(language, 'Consent-Gated Chat', 'सहमतिमा आधारित कुराकानी')}</h3>
              <p style={{ fontSize: '14px', margin: 0, color: 'var(--muted)', lineHeight: '1.5' }}>
                {tx(language, 'Direct 1:1 text communication begins only after both members accept a conversation request.', 'दुवै जनाले अनुरोध स्वीकार गरेपछि मात्र सुरक्षित १:१ पाठ संवाद सुरु हुन्छ।')}
              </p>
            </Card>
            <Card style={{ padding: '1.25rem' }}>
              <Icon name="interests" size={24} style={{ color: 'var(--slate)', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '17px', margin: '0 0 6px 0' }}>{tx(language, 'Shared Skills & Learning', 'साझा सीप र सिकाइ')}</h3>
              <p style={{ fontSize: '14px', margin: 0, color: 'var(--muted)', lineHeight: '1.5' }}>
                {tx(language, 'Discover apprenticeships and local craft cooperatives together across districts.', 'जिल्ला अनुसारका प्रशिक्षार्थी तालिम र स्थानीय सहकारीहरूबारे जानकारी पाउनुहोस्।')}
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="public-closing-band">
        <div className="container public-closing-content">
          <p>{tx(language, 'Practical support can make the next step easier.', 'व्यावहारिक सहयोगले अर्को कदम सहज बनाउन सक्छ।')}</p>
          <Link className="button public-donate-button" to="/donate">{tx(language, 'Donate', 'सहयोग गर्नुहोस्')}</Link>
        </div>
      </section>
    </div>
  )
}
