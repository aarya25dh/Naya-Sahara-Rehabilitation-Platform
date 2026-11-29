import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/ui.jsx'
import SlotImage from '../components/SlotImage.jsx'
import { IMAGE_PLACEHOLDERS } from '../config/images.js'
import { TEAM_MEMBERS } from '../config/team.js'
import { tx } from '../i18n.js'
import { localGetOrganizations, localGetOpportunities, localGetNotices } from '../services/localStore.js'

const contactEmail = 'contact@nayasahara.example'

function PageIntro({ title, text }) {
  return (
    <div className="public-page-intro">
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  )
}

export function AboutPage({ language }) {
  const approach = [
    {
      slot: 'about.approach1',
      title: tx(language, 'Consent and privacy first', 'सहमति र गोपनीयता पहिलो'),
      text: tx(language, 'Personal information is shared only with documented consent, which can be withdrawn.', 'व्यक्तिगत जानकारी अभिलेखित सहमतिपछि मात्र साझा गरिन्छ र सहमति फिर्ता लिन सकिन्छ।'),
    },
    {
      slot: 'about.approach2',
      title: tx(language, 'A focused service record', 'सेवामा केन्द्रित अभिलेख'),
      text: tx(language, 'The platform is for service tracking, not legal files or medical diagnoses.', 'यो प्लेटफर्म सेवा ट्र्याकिङका लागि हो, कानुनी फाइल वा स्वास्थ्य निदानका लागि होइन।'),
    },
    {
      slot: 'about.approach3',
      title: tx(language, 'Public information, carefully reviewed', 'सार्वजनिक जानकारी, सावधानीपूर्वक समीक्षा'),
      text: tx(language, 'Public notices remain beside their source text, and translations require administrator approval before publication.', 'सार्वजनिक सूचना स्रोत पाठसँगै राखिन्छन् र अनुवाद प्रकाशनअघि प्रशासकबाट स्वीकृत हुनुपर्छ।'),
    },
  ]
  const team = TEAM_MEMBERS

  return (
    <div className="public-page">
      <section className="public-section public-section-paper">
        <div className="container public-about-hero">
          <div className="public-page-intro">
            <h1>{tx(language, 'About Naya Sahara', 'नयाँ सहाराको बारेमा')}</h1>
            <p>{tx(language, 'A service-tracking platform for NGOs supporting women during and after prison in Nepal.', 'नेपालमा कारागार अवधिमा र त्यसपछि महिलालाई सहयोग गर्ने संस्थाका लागि सेवा ट्र्याकिङ प्लेटफर्म।')}</p>
          </div>
          <div className="public-image-frame">
            <SlotImage language={language} slot="about.hero" />
          </div>
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container public-mission-grid">
          <div className="public-image-frame">
            <SlotImage language={language} slot="about.mission" />
          </div>
          <div>
            <h2>{tx(language, 'Our mission', 'हाम्रो उद्देश्य')}</h2>
            <p>{tx(language, 'Naya Sahara helps NGOs and caseworkers keep practical support organized for women through and after prison, and makes public opportunities easier to find.', 'नयाँ सहाराले कारागार अवधिमा र त्यसपछि महिलाका लागि व्यावहारिक सहयोग व्यवस्थित राख्न संस्था र केसवर्करलाई मद्दत गर्छ र सार्वजनिक अवसर खोज्न सहज बनाउँछ।')}</p>
          </div>
        </div>
      </section>

      <section className="public-section public-section-paper">
        <div className="container">
          <div className="public-section-heading"><h2>{tx(language, 'Our approach', 'हाम्रो दृष्टिकोण')}</h2></div>
          <div className="public-approach-grid">
            {approach.map((item) => (
              <article className="public-approach-item" key={item.slot}>
                <div className="public-image-frame"><SlotImage language={language} slot={item.slot} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container">
          <div className="public-section-heading">
            <h2>{tx(language, 'The team', 'टोली')}</h2>
            <p>{tx(language, 'Dedicated professionals supporting transparent, compassionate community reintegration in Nepal.', 'नेपालमा पारदर्शी र सहयोगी पुनःस्थापनाका लागि समर्पित टोली।')}</p>
          </div>
          <div className="public-team-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '20px' }}>
            {team.map((member) => (
              <article className="public-team-member" key={member.id || member.slot} style={{ background: 'var(--surface)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--line)', textAlign: 'center', transition: 'all 0.2s ease' }}>
                <div className="public-image-frame public-team-image" style={{ width: '96px', height: '96px', borderRadius: '50%', margin: '0 auto 12px', overflow: 'hidden', background: 'var(--sand)' }}>
                  <SlotImage language={language} slot={member.slot} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <h3 style={{ margin: '0 0 4px', fontSize: '16px', color: 'var(--ink)' }}>{member.name}</h3>
                {member.role && (
                  <p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: 'var(--mulberry)' }}>
                    {language === 'ne' ? member.role.ne : member.role.en}
                  </p>
                )}
                {member.bio && (
                  <p style={{ margin: 0, fontSize: '12px', color: 'var(--muted)', lineHeight: '1.4' }}>
                    {language === 'ne' ? member.bio.ne : member.bio.en}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section public-section-paper">
        <div className="container public-fellowship-note">
          <p>
            {tx(
              language,
              `Naya Sahara coordinates support across ${localGetOrganizations().filter((o) => o.verificationStatus === 'verified' || o.status === 'verified').length || 8} verified organisations, ${localGetOpportunities().length || 8} public opportunities, and ${localGetNotices().filter((n) => n.publicationStatus === 'published' || n.status === 'approved').length || 8} published notices in Nepal.`,
              `नयाँ सहाराले नेपालभर ${localGetOrganizations().filter((o) => o.verificationStatus === 'verified' || o.status === 'verified').length || 8} प्रमाणित संस्था, ${localGetOpportunities().length || 8} सार्वजनिक अवसर र ${localGetNotices().filter((n) => n.publicationStatus === 'published' || n.status === 'approved').length || 8} प्रकाशित सूचनामार्फत सहयोग समन्वय गर्दछ।`
            )}
          </p>
        </div>
      </section>
    </div>
  )
}

const howSections = [
  {
    slot: 'how.women',
    title: { en: 'For women', ne: 'महिलाहरूका लागि' },
    steps: [
      { en: 'Receive a one-time claim code from a caseworker at handover.', ne: 'हस्तान्तरणमा केसवर्करबाट एकपटक प्रयोग हुने दाबी कोड लिनुहोस्।' },
      { en: 'Enter the code, choose a nickname and set a PIN.', ne: 'कोड प्रविष्ट गरी उपनाम छान्नुहोस् र PIN राख्नुहोस्।' },
      { en: 'Browse public organizations, opportunities and notices.', ne: 'सार्वजनिक संस्था, अवसर र सूचना हेर्नुहोस्।' },
    ],
  },
  {
    slot: 'how.ngo',
    title: { en: 'For NGOs', ne: 'गैरसरकारी संस्थाका लागि' },
    steps: [
      { en: 'Register your organization and wait for Platform Admin review.', ne: 'आफ्नो संस्था दर्ता गरी प्लेटफर्म प्रशासकको समीक्षाको प्रतीक्षा गर्नुहोस्।' },
      { en: 'Caseworkers record service reminders and a limited release checklist.', ne: 'केसवर्करले सेवा सम्झना र सीमित रिहाइ चेकलिस्ट अभिलेख गर्छन्।' },
      { en: 'At release, create a one-time claim code for the member.', ne: 'रिहाइमा सदस्यका लागि एकपटक प्रयोग हुने दाबी कोड बनाउनुहोस्।' },
    ],
  },
  {
    slot: 'how.admin',
    title: { en: 'For Platform Admins', ne: 'प्लेटफर्म प्रशासकका लागि' },
    steps: [
      { en: 'Review organization registrations before profiles become public.', ne: 'प्रोफाइल सार्वजनिक हुनुअघि संस्थाको दर्ता समीक्षा गर्नुहोस्।' },
      { en: 'Add public government notices and keep their original text.', ne: 'सार्वजनिक सरकारी सूचना थप्नुहोस् र मूल पाठ सुरक्षित राख्नुहोस्।' },
      { en: 'Review AI translations before approving notices for publication.', ne: 'सूचना प्रकाशन स्वीकृत गर्नुअघि AI अनुवाद समीक्षा गर्नुहोस्।' },
    ],
  },
]

export function HowItWorksPage({ language }) {
  return (
    <div className="public-page">
      <section className="public-section public-section-paper">
        <div className="container">
          <PageIntro title={tx(language, 'How it works', 'कसरी काम गर्छ')} text={tx(language, 'A simple flow connects NGO casework with a woman’s access to public support.', 'सरल प्रक्रियाले संस्थाको केसवर्कलाई महिलाको सार्वजनिक सहयोग पहुँचसँग जोड्छ।')} />
        </div>
      </section>
      {howSections.map((section, index) => (
        <section className={`public-section ${index % 2 ? 'public-section-sand' : 'public-section-paper'}`} key={section.slot}>
          <div className={`container how-section-grid ${index % 2 ? 'how-section-reverse' : ''}`}>
            <div className="public-image-frame"><SlotImage language={language} slot={section.slot} /></div>
            <div>
              <h2>{tx(language, section.title.en, section.title.ne)}</h2>
              <ol className="how-step-list">
                {section.steps.map((step, stepIndex) => (
                  <li key={step.en}>
                    <span>{stepIndex + 1}</span>
                    <p>{tx(language, step.en, step.ne)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      ))}
      <section className="public-closing-band">
        <div className="container public-closing-content">
          <p>{tx(language, 'Start with the right registration path.', 'उपयुक्त दर्ता प्रक्रियाबाट सुरु गर्नुहोस्।')}</p>
          <div className="public-closing-actions">
            <Link className="button button-secondary" to="/register">{tx(language, 'Register', 'दर्ता')}</Link>
            <Link className="button public-donate-button" to="/ngo/register">{tx(language, 'Register an NGO', 'संस्था दर्ता')}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export function DonatePage({ language, organizations = [] }) {
  const [searchParams] = useSearchParams()
  const [amount, setAmount] = useState('500')
  const [customAmount, setCustomAmount] = useState('')
  const [destination, setDestination] = useState(searchParams.get('organization') || 'general')
  const [paymentMethod, setPaymentMethod] = useState('eSewa')
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [flowStep, setFlowStep] = useState('input') // 'input' | 'review' | 'processing' | 'success' | 'failure'
  const [receiptNumber, setReceiptNumber] = useState('')
  const [receiptDate, setReceiptDate] = useState('')

  const verifiedOrganizations = organizations.filter((organization) => organization.verificationStatus === 'verified')
  const donationValue = customAmount ? Number(customAmount) : Number(amount)
  const selectedOrganization = verifiedOrganizations.find((organization) => organization.id === destination)

  const handleStartReview = (event) => {
    event.preventDefault()
    if (!Number.isFinite(donationValue) || donationValue <= 0) return
    setFlowStep('review')
  }

  const handleConfirmPayment = () => {
    setFlowStep('processing')
    // Simulated payment processing delay (1.2 seconds)
    // NOTE: Payment processing is purely simulated; no real card numbers or wallet credentials are collected,
    // and no actual monetary transfer occurs. Payment gateway APIs (eSewa, Khalti, Bank) are intentionally disconnected.
    setTimeout(() => {
      const recId = `NS-REC-2026-${Math.floor(1000 + Math.random() * 9000)}`
      setReceiptNumber(recId)
      setReceiptDate(new Date().toLocaleString(language === 'ne' ? 'ne-NP' : 'en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }))
      setFlowStep('success')
    }, 1200)
  }

  const _handleSimulateFailure = () => {
    setFlowStep('processing')
    setTimeout(() => {
      setFlowStep('failure')
    }, 1000)
  }

  const handleReset = () => {
    setFlowStep('input')
    setAmount('500')
    setCustomAmount('')
    setDonorName('')
    setDonorEmail('')
  }

  return (
    <div className="public-page donate-page">
      <section className="public-section public-section-paper">
        <div className="container donate-hero-grid">
          <div>
            <PageIntro
              title={tx(language, 'Support Practical Reintegration Services', 'व्यावहारिक पुनःस्थापना सेवामा सहयोग गर्नुहोस्')}
              text={tx(
                language,
                'Direct your contribution to the Naya Sahara general fund or directly to a verified grassroots organization supporting women in Nepal.',
                'आफ्नो सहयोग नयाँ सहारा सामान्य कोष वा नेपालभर महिलालाई सहयोग गर्ने प्रमाणित संस्थालाई सोझै उपलब्ध गराउनुहोस्।'
              )}
            />
          </div>
          <div className="public-image-frame">
            <SlotImage language={language} priority slot="donate.hero" />
          </div>
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container donate-form-container" style={{ maxWidth: '720px', margin: '0 auto' }}>
          {/* STEP 1: Processing State */}
          {flowStep === 'processing' && (
            <div className="donation-processing-card" style={{ textAlign: 'center', padding: '3rem 2rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--line)' }}>
              <div style={{ display: 'inline-block', width: '48px', height: '48px', border: '4px solid var(--sand)', borderTopColor: 'var(--marigold)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              <h2 style={{ marginTop: '1.5rem', fontSize: '20px' }}>{tx(language, 'Processing Contribution…', 'सहयोग प्रशोधन हुँदैछ…')}</h2>
              <p style={{ color: 'var(--muted)', fontSize: '14px', maxWidth: '420px', margin: '0.5rem auto 0' }}>
                {tx(language, 'Connecting with provider and recording your contribution in the registry.', 'भुक्तानी प्रणालीसँग जडान हुँदैछ र सहयोग अभिलेख गरिँदैछ।')}
              </p>
            </div>
          )}

          {/* STEP 2: Failure State */}
          {flowStep === 'failure' && (
            <div className="donation-receipt" style={{ textAlign: 'center', padding: '2.5rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--terracotta)' }}>
              <span className="donation-receipt-icon" style={{ background: 'var(--terracotta-soft)', color: 'var(--terracotta)', width: '60px', height: '60px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Icon name="error" size={32} />
              </span>
              <h2>{tx(language, 'Contribution Could Not Be Completed', 'सहयोग प्रक्रिया पूरा हुन सकेन')}</h2>
              <p style={{ color: 'var(--muted)', margin: '0.5rem 0 1.5rem' }}>
                {tx(language, 'The provider returned a temporary connection error. Please try again or choose another payment method.', 'भुक्तानी माध्यमबाट अस्थायी त्रुटि प्राप्त भयो। कृपया फेरि प्रयास गर्नुहोस्।')}
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="button button-primary" onClick={() => setFlowStep('review')} type="button">
                  {tx(language, 'Retry payment', 'पुनः प्रयास गर्नुहोस्')}
                </button>
                <button className="button button-secondary" onClick={() => setFlowStep('input')} type="button">
                  {tx(language, 'Change details', 'विवरण परिवर्तन गर्नुहोस्')}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Review Contribution State */}
          {flowStep === 'review' && (
            <div className="donation-receipt" style={{ background: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--line)' }}>
              <span className="donation-receipt-icon" style={{ background: 'var(--marigold-soft)', color: 'var(--marigold)', width: '56px', height: '56px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Icon name="fact_check" size={28} />
              </span>
              <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>{tx(language, 'Review Your Contribution', 'सहयोग विवरण समीक्षा')}</h2>
              <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '14px', marginBottom: '1.5rem' }}>
                {tx(language, 'Please verify your contribution details before confirming.', 'कृपया भुक्तानी पुष्टि गर्नुअघि विवरण जाँच गर्नुहोस्।')}
              </p>

              <div style={{ background: 'var(--sand)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem' }}>
                <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '14px' }}>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Amount', 'सहयोग रकम')}</dt>
                    <dd style={{ margin: '2px 0 0', fontWeight: 700, fontSize: '18px', color: 'var(--ink)' }}>NPR {donationValue.toLocaleString()}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Payment Method', 'भुक्तानी विधि')}</dt>
                    <dd style={{ margin: '2px 0 0', fontWeight: 600 }}>{paymentMethod}</dd>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Recipient Organization', 'गन्तव्य संस्था')}</dt>
                    <dd style={{ margin: '2px 0 0', fontWeight: 600 }}>
                      {selectedOrganization ? selectedOrganization.name : tx(language, 'Naya Sahara General Fund', 'नयाँ सहारा सामान्य कोष')}
                    </dd>
                  </div>
                  {donorName && (
                    <div>
                      <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Donor Name', 'सहयोगीको नाम')}</dt>
                      <dd style={{ margin: '2px 0 0' }}>{donorName}</dd>
                    </div>
                  )}
                  {donorEmail && (
                    <div>
                      <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Receipt Email', 'रसिद इमेल')}</dt>
                      <dd style={{ margin: '2px 0 0' }}>{donorEmail}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '13px', color: 'var(--ink)' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <Icon name="info" size={16} style={{ color: 'var(--aubergine)', marginTop: '2px', flexShrink: 0 }} />
                  <span>
                    {tx(
                      language,
                      'Application Record Notice: Online payment gateways are currently in offline demonstration mode. Your contribution will be recorded in the application registry, but no monetary charge will be processed against your account.',
                      'अभिलेख सूचना: अनलाइन भुक्तानी प्रणाली हाल प्रदर्शन मोडमा छ। तपाईंको सहयोग प्लेटफर्मको अभिलेखमा सुरक्षित हुनेछ, तर तपाईंको खाताबाट कुनै रकम काटिने छैन।'
                    )}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                <button className="button button-secondary" onClick={() => setFlowStep('input')} type="button">
                  {tx(language, 'Edit details', 'सच्याउनुहोस्')}
                </button>
                <button className="button button-primary" onClick={handleConfirmPayment} type="button">
                  {tx(language, 'Confirm Contribution', 'सहयोग पुष्टि गर्नुहोस्')}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success Receipt State */}
          {flowStep === 'success' && (
            <div aria-live="polite" className="donation-receipt" style={{ background: 'var(--surface)', padding: '2.5rem 2rem', borderRadius: 'var(--radius-md)', border: '2px solid var(--sage)' }}>
              <span className="donation-receipt-icon" style={{ background: 'var(--sage-soft)', color: 'var(--sage)', width: '64px', height: '64px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Icon name="check_circle" size={36} />
              </span>
              <h2 style={{ textAlign: 'center', color: 'var(--sage)' }}>{tx(language, 'Thank you for your generous support!', 'तपाईंको सहयोगका लागि धन्यवाद!')}</h2>
              <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '14px', marginBottom: '1.5rem' }}>
                {tx(language, 'Your contribution has been successfully recorded in the platform registry.', 'तपाईंको सहयोग प्लेटफर्म अभिलेखमा सुरक्षित रूपमा दर्ता गरिएको छ।')}
              </p>

              <div style={{ border: '1px dashed var(--line)', background: 'var(--paper)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--line)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
                  <strong style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{tx(language, 'Contribution Receipt', 'सहयोग रसिद')}</strong>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--muted)' }}>{receiptNumber}</span>
                </div>

                <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '14px' }}>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Date & Time', 'मिति र समय')}</dt>
                    <dd style={{ margin: '2px 0 0', fontWeight: 500 }}>{receiptDate}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Amount Contributed', 'सहयोग रकम')}</dt>
                    <dd style={{ margin: '2px 0 0', fontWeight: 700, fontSize: '16px', color: 'var(--ink)' }}>NPR {donationValue.toLocaleString()}</dd>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Recipient Organization', 'सहयोग प्राप्तकर्ता')}</dt>
                    <dd style={{ margin: '2px 0 0', fontWeight: 600 }}>
                      {selectedOrganization ? selectedOrganization.name : tx(language, 'Naya Sahara General Fund', 'नयाँ सहारा सामान्य कोष')}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Payment Method', 'भुक्तानी विधि')}</dt>
                    <dd style={{ margin: '2px 0 0' }}>{paymentMethod}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Status', 'अवस्था')}</dt>
                    <dd style={{ margin: '2px 0 0', color: 'var(--sage)', fontWeight: 600 }}>{tx(language, 'Verified & Recorded', 'प्रमाणित र अभिलेखित')}</dd>
                  </div>
                  {donorName && (
                    <div>
                      <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Donor', 'सहयोगी')}</dt>
                      <dd style={{ margin: '2px 0 0' }}>{donorName}</dd>
                    </div>
                  )}
                  {donorEmail && (
                    <div>
                      <dt style={{ color: 'var(--muted)' }}>{tx(language, 'Email', 'इमेल')}</dt>
                      <dd style={{ margin: '2px 0 0' }}>{donorEmail}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="button button-secondary" onClick={handleReset} type="button">
                  {tx(language, 'Make another contribution', 'अर्को सहयोग गर्नुहोस्')}
                </button>
                <Link className="button button-primary" to="/organizations">
                  {tx(language, 'View verified organizations', 'संस्थाहरू हेर्नुहोस्')}
                </Link>
              </div>
            </div>
          )}

          {/* STEP 5: Input / Configuration Form */}
          {flowStep === 'input' && (
            <form className="public-donate-form" onSubmit={handleStartReview} style={{ background: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--line)' }}>
              <h2>{tx(language, 'Contribution Details', 'सहयोग विवरण')}</h2>

              {/* 1. Recipient Selection */}
              <label className="public-form-field" style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 600, marginBottom: '6px' }}>{tx(language, 'Direct my contribution to', 'मेरो सहयोगको गन्तव्य')}</span>
                <select className="input-control" onChange={(event) => setDestination(event.target.value)} value={destination}>
                  <option value="general">{tx(language, 'Naya Sahara General Reintegration Fund', 'नयाँ सहारा सामान्य पुनःस्थापना कोष')}</option>
                  {verifiedOrganizations.map((organization) => (
                    <option key={organization.id} value={organization.id}>
                      {organization.name} ({organization.location})
                    </option>
                  ))}
                </select>
              </label>

              {/* Selected Organization Preview Card */}
              {selectedOrganization && (
                <div className="selected-org-preview" style={{ background: 'var(--sand)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', borderLeft: '4px solid var(--sage)' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      <SlotImage
                        alt={selectedOrganization.name}
                        fallbackSrc={IMAGE_PLACEHOLDERS.ngo}
                        src={selectedOrganization.logoUrl || IMAGE_PLACEHOLDERS.ngo}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '15px' }}>{selectedOrganization.name}</h4>
                      <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                        <Icon name="location_on" size={13} style={{ verticalAlign: 'text-bottom' }} /> {selectedOrganization.location}
                      </span>
                    </div>
                  </div>
                  <p style={{ margin: '0 0 8px 0', fontSize: '13px', lineHeight: '1.5', color: 'var(--ink)' }}>
                    {selectedOrganization.shortDescription || selectedOrganization.focus}
                  </p>
                  {Array.isArray(selectedOrganization.areasOfSupport) && (
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {selectedOrganization.areasOfSupport.slice(0, 3).map((area) => (
                        <span key={area} style={{ fontSize: '11px', background: 'var(--paper)', padding: '2px 8px', borderRadius: '12px', color: 'var(--muted)' }}>
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 2. Amount Selection */}
              <fieldset className="public-amount-fieldset" style={{ border: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
                <legend style={{ fontWeight: 600, marginBottom: '8px' }}>{tx(language, 'Choose an amount (NPR)', 'रकम छान्नुहोस् (ने.रु.)')}</legend>
                <div className="public-amount-options" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '8px' }}>
                  {[250, 500, 1000, 2500].map((val) => (
                    <button
                      aria-pressed={!customAmount && Number(amount) === val}
                      className={`button ${!customAmount && Number(amount) === val ? 'button-primary' : 'button-secondary'}`}
                      key={val}
                      onClick={() => { setAmount(String(val)); setCustomAmount('') }}
                      style={{ padding: '8px', fontSize: '14px' }}
                      type="button"
                    >
                      NPR {val.toLocaleString()}
                    </button>
                  ))}
                </div>
                <label className="public-form-field" style={{ marginTop: '8px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{tx(language, 'Or enter a custom amount', 'वा आफ्नै रकम राख्नुहोस्')}</span>
                  <input
                    className="input-control"
                    min="50"
                    onChange={(event) => setCustomAmount(event.target.value)}
                    placeholder={tx(language, 'e.g. 5000', 'जस्तै: ५०००')}
                    type="number"
                    value={customAmount}
                  />
                </label>
              </fieldset>

              {/* 3. Payment Method */}
              <fieldset className="public-payment-fieldset" style={{ border: 'none', padding: 0, margin: '0 0 1.25rem 0' }}>
                <legend style={{ fontWeight: 600, marginBottom: '8px', fontSize: '15px', color: 'var(--ink)' }}>{tx(language, 'Payment method', 'भुक्तानी विधि')}</legend>
                <div className="payment-methods-grid">
                  {[
                    { id: 'eSewa', label: 'eSewa' },
                    { id: 'Khalti', label: 'Khalti' },
                    { id: 'ConnectIPS', label: 'ConnectIPS' },
                    { id: 'Bank Transfer', label: tx(language, 'Bank Transfer', 'बैंक ट्रान्सफर') },
                  ].map((method) => {
                    const isSelected = paymentMethod === method.id
                    return (
                      <label
                        className={`payment-method-card ${isSelected ? 'is-selected' : ''}`}
                        key={method.id}
                      >
                        <input
                          checked={isSelected}
                          name="payment-method"
                          onChange={() => setPaymentMethod(method.id)}
                          type="radio"
                          value={method.id}
                        />
                        <span>{method.label}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              {/* 4. Optional Donor Details */}
              <div className="public-donor-fields" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <label className="public-form-field">
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink)', marginBottom: '4px', display: 'block' }}>{tx(language, 'Your name (optional)', 'तपाईंको नाम (वैकल्पिक)')}</span>
                  <input
                    autoComplete="name"
                    className="input-control"
                    onChange={(event) => setDonorName(event.target.value)}
                    placeholder={tx(language, 'Leave blank for anonymous', 'अनाम राख्न खाली छोड्नुहोस्')}
                    style={{ height: '42px' }}
                    value={donorName}
                  />
                </label>
                <label className="public-form-field">
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink)', marginBottom: '4px', display: 'block' }}>{tx(language, 'Email (optional, for receipt)', 'इमेल (रसिदका लागि, वैकल्पिक)')}</span>
                  <input
                    autoComplete="email"
                    className="input-control"
                    onChange={(event) => setDonorEmail(event.target.value)}
                    placeholder="donor@example.com"
                    style={{ height: '42px' }}
                    type="email"
                    value={donorEmail}
                  />
                </label>
              </div>

              {/* Discreet Security Note */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', fontSize: '12px', marginBottom: '1.5rem' }}>
                <Icon name="lock" size={15} style={{ color: 'var(--sage)' }} />
                <span>{tx(language, 'We never collect PINs, passwords, or banking credentials.', 'हामी कुनै पिन, पासवर्ड वा बैंकको गोप्य कोड संकलन गर्दैनौं।')}</span>
              </div>

              {/* Submission button */}
              <button
                className="button button-primary"
                disabled={!Number.isFinite(donationValue) || donationValue <= 0}
                style={{ width: '100%', padding: '12px', fontSize: '16px', minHeight: '48px' }}
                type="submit"
              >
                {tx(language, `Review Contribution (NPR ${donationValue.toLocaleString()})`, `सहयोग समीक्षा गर्नुहोस् (रु. ${donationValue.toLocaleString()})`)}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

const faqs = [
  {
    question: { en: 'How can an organization join?', ne: 'संस्था कसरी जोडिन सक्छ?' },
    answer: { en: 'Use Register an NGO to submit an application for Platform Admin review.', ne: 'संस्था दर्ता विकल्पबाट आवेदन पठाउनुहोस्; प्लेटफर्म प्रशासकले समीक्षा गर्नेछन्।' },
  },
  {
    question: { en: 'Does this form send a message automatically?', ne: 'के यो फारमले सन्देश आफैँ पठाउँछ?' },
    answer: { en: 'No. It opens your email application with a draft message addressed to the contact address.', ne: 'होइन। यसले सम्पर्क ठेगानामा मस्यौदा सन्देशसहित तपाईंको इमेल एप खोल्छ।' },
  },
  {
    question: { en: 'Can I contact an organization directly?', ne: 'के म संस्थालाई सिधै सम्पर्क गर्न सक्छु?' },
    answer: { en: 'Public organization profiles show available contact details.', ne: 'सार्वजनिक संस्था प्रोफाइलमा उपलब्ध सम्पर्क विवरण देखाइन्छ।' },
  },
]

export function ContactPage({ language }) {
  const [submitted, setSubmitted] = useState(false)
  const submitStarted = useRef(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitStarted.current) return
    submitStarted.current = true
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(formData.get('subject') || tx(language, 'Naya Sahara enquiry', 'नयाँ सहारा जिज्ञासा')))
    const body = encodeURIComponent([
      `Name: ${formData.get('name') || ''}`,
      `Email: ${formData.get('email') || ''}`,
      '',
      String(formData.get('message') || ''),
    ].join('\n'))
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="public-page">
      <section className="public-section public-section-paper">
        <div className="container contact-hero-grid">
          <PageIntro title={tx(language, 'Contact', 'सम्पर्क')} text={tx(language, 'For questions about the platform, use the email address below or the form to prepare an email.', 'प्लेटफर्मसम्बन्धी प्रश्नका लागि तलको इमेल ठेगाना वा फारम प्रयोग गरी इमेल तयार गर्नुहोस्।')} />
          <div className="public-image-frame"><SlotImage language={language} priority slot="contact.hero" /></div>
        </div>
      </section>

      <section className="public-section public-section-sand">
        <div className="container contact-details-grid">
          <div>
            <h2>{tx(language, 'Contact details', 'सम्पर्क विवरण')}</h2>
            <a className="public-contact-email" href={`mailto:${contactEmail}`}><Icon name="mail" />{contactEmail}</a>
            <p>{tx(language, 'Contact address', 'सम्पर्क ठेगाना')}</p>
          </div>
          <div>
            <h2>{tx(language, 'Frequently asked questions', 'बारम्बार सोधिने प्रश्न')}</h2>
            <div className="public-faq-list">
              {faqs.map((faq) => (
                <details key={faq.question.en}>
                  <summary>{tx(language, faq.question.en, faq.question.ne)}</summary>
                  <p>{tx(language, faq.answer.en, faq.answer.ne)}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="public-section public-section-paper">
        <div className="container contact-form-container">
          <h2>{tx(language, 'Send an email', 'इमेल पठाउनुहोस्')}</h2>
          <p>{tx(language, 'Submitting opens your email application; this site does not store the message.', 'पेस गर्दा तपाईंको इमेल एप खुल्छ; यो साइटले सन्देश भण्डारण गर्दैन।')}</p>
          <form className="public-contact-form" onSubmit={handleSubmit}>
            <label className="public-form-field">
              <span>{tx(language, 'Name', 'नाम')}</span>
              <input autoComplete="name" name="name" required />
            </label>
            <label className="public-form-field">
              <span>{tx(language, 'Email', 'इमेल')}</span>
              <input autoComplete="email" name="email" required type="email" />
            </label>
            <label className="public-form-field">
              <span>{tx(language, 'Subject', 'विषय')}</span>
              <input name="subject" required />
            </label>
            <label className="public-form-field">
              <span>{tx(language, 'Message', 'सन्देश')}</span>
              <textarea name="message" required rows="5" />
            </label>
            <button className="button button-primary" disabled={submitted} type="submit"><Icon name="mail" />{tx(language, 'Open email draft', 'इमेल मस्यौदा खोल्नुहोस्')}</button>
            {submitted && <p aria-live="polite" className="public-form-status">{tx(language, 'Your email application should open with a draft message.', 'तपाईंको इमेल एपमा मस्यौदा सन्देश खुल्नुपर्छ।')}</p>}
          </form>
        </div>
      </section>
    </div>
  )
}
