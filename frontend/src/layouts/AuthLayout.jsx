import { Outlet, useLocation } from 'react-router-dom'
import Brand from '../components/Brand.jsx'
import SlotImage from '../components/SlotImage.jsx'
import { IMAGE_PATHS } from '../config/images.js'
import { tx } from '../i18n.js'

export default function AuthLayout({ language, onLanguageChange }) {
  const { pathname } = useLocation()
  const variant = pathname.startsWith('/admin/')
    ? 'admin'
    : pathname.startsWith('/ngo/')
      ? 'ngo'
      : 'member'
  const copy = {
    member: {
      en: 'Use a one-time handover code to create a private member account.',
      ne: 'एकपटक प्रयोग हुने हस्तान्तरण कोडबाट निजी सदस्य खाता बनाउनुहोस्।',
      alt: {
        en: 'A calm illustrated landscape representing a private member space',
        ne: 'निजी सदस्य स्थान जनाउने शान्त चित्रित दृश्य',
      },
    },
    ngo: {
      en: 'Simple tools for teams supporting women through release and beyond.',
      ne: 'रिहाइको समयमा र त्यसपछि महिलालाई सहयोग गर्ने टोलीका लागि सरल उपकरण।',
      alt: {
        en: 'An illustrated support team planning practical services',
        ne: 'व्यावहारिक सेवाको योजना बनाउँदै गरेको चित्रित सहयोग टोली',
      },
    },
    admin: {
      en: 'Review organization applications and public information with care.',
      ne: 'संस्थाका आवेदन र सार्वजनिक जानकारी ध्यानपूर्वक समीक्षा गर्नुहोस्।',
      alt: {
        en: 'An illustrated administrator reviewing public information',
        ne: 'सार्वजनिक जानकारी समीक्षा गर्दै गरेको चित्रित प्रशासक',
      },
    },
  }[variant]

  return (
    <div className={`auth-route-layout auth-layout-${variant}`}>
      <a className="skip-link" href="#main-content">{tx(language, 'Skip to content', 'मुख्य सामग्रीमा जानुहोस्')}</a>
      <section aria-label="Naya Sahara" className="auth-route-visual">
        <Brand className="auth-route-brand" />
        <SlotImage
          alt={copy.alt}
          base={IMAGE_PATHS.auth[variant]}
          placeholder="portrait"
          ratio="3 / 4"
          tone={variant === 'admin' ? 'slate' : variant === 'ngo' ? 'sage' : 'plum'}
          wrapperClassName="auth-route-image"
        />
        <p>{tx(language, copy.en, copy.ne)}</p>
      </section>
      <main className="auth-route-main" id="main-content" tabIndex="-1">
        <div className="auth-route-topbar">
          <Brand className="auth-route-mobile-brand" />
          <div aria-label={tx(language, 'Language', 'भाषा')} className="language-toggle">
            <button
              aria-pressed={language === 'ne'}
              className={language === 'ne' ? 'language-active' : ''}
              onClick={() => onLanguageChange('ne')}
              type="button"
            >
              नेपाली
            </button>
            <button
              aria-pressed={language === 'en'}
              className={language === 'en' ? 'language-active' : ''}
              onClick={() => onLanguageChange('en')}
              type="button"
            >
              EN
            </button>
          </div>
        </div>
        <div className="auth-route-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
