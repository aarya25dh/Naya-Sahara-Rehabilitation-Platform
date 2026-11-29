import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Icon } from '../components/ui.jsx'
import Brand from '../components/Brand.jsx'
import SlotImage from '../components/SlotImage.jsx'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js'
import { tx } from '../i18n.js'

const primaryLinks = [
  { to: '/', en: 'Home', ne: 'गृहपृष्ठ', end: true },
  { to: '/about', en: 'About', ne: 'हाम्रो बारेमा' },
  { to: '/organizations', en: 'Organizations', ne: 'संस्थाहरू' },
  { to: '/notices', en: 'Notices', ne: 'सूचनाहरू' },
  { to: '/opportunities', en: 'Opportunities', ne: 'अवसरहरू' },
]

const drawerLinks = [
  ...primaryLinks,
  { to: '/how-it-works', en: 'How it works', ne: 'कसरी काम गर्छ' },
  { to: '/donate', en: 'Donate', ne: 'सहयोग गर्नुहोस्' },
  { to: '/contact', en: 'Contact', ne: 'सम्पर्क' },
]

function LanguageToggle({ language, onLanguageChange, className = '' }) {
  return (
    <div aria-label={tx(language, 'Language', 'भाषा')} className={`language-toggle ${className}`.trim()}>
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
  )
}

function RouteLink({ to, en, ne, language, end = false, onClick }) {
  return (
    <NavLink
      className={({ isActive }) => `public-nav-link ${isActive ? 'public-nav-link-active' : ''}`}
      end={end}
      onClick={onClick}
      to={to}
    >
      {tx(language, en, ne)}
    </NavLink>
  )
}

export default function PublicLayout({
  language,
  onLanguageChange,
  authenticated,
  avatarSrc,
  userLabel,
  onSignOut,
  onQuickExit,
  isOnline = true,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const drawerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const profileRef = useRef(null)
  const location = useLocation()
  useBodyScrollLock(drawerOpen)

  useEffect(() => {
    setDrawerOpen(false)
    setProfileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!drawerOpen) return undefined

    const drawer = drawerRef.current
    const previousFocus = document.activeElement
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    const getFocusable = () => [...(drawer?.querySelectorAll(focusableSelector) || [])]
    const animationFrame = window.requestAnimationFrame(() => getFocusable()[0]?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (!focusable.length) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) {
        previousFocus.focus()
      }
    }
  }, [drawerOpen])

  const closeDrawer = () => setDrawerOpen(false)
  const renderLinks = (links, onClick) => links.map((link) => (
    <RouteLink
      end={link.end}
      en={link.en}
      key={link.to}
      language={language}
      ne={link.ne}
      onClick={onClick}
      to={link.to}
    />
  ))

  return (
    <div className="public-layout">
      <a className="skip-link" href="#main-content">{tx(language, 'Skip to content', 'मुख्य सामग्रीमा जानुहोस्')}</a>
      <header className="public-navbar">
        <div className="public-navbar-inner">
          <Brand className="public-brand" />

          <nav aria-label={tx(language, 'Main navigation', 'मुख्य नेभिगेसन')} className="public-nav-links">
            {renderLinks(primaryLinks)}
          </nav>

          <div className="public-navbar-actions">
            <LanguageToggle
              className="public-language-desktop"
              language={language}
              onLanguageChange={onLanguageChange}
            />
            {authenticated ? (
              <>
                <Link className="public-login-link" to="/portal/home">
                  {tx(language, 'Dashboard', 'ड्यासबोर्ड')}
                </Link>
                <div className="public-profile" ref={profileRef}>
                  <button
                    aria-expanded={profileOpen}
                    aria-haspopup="menu"
                    aria-label={tx(language, 'Account menu', 'खाता मेनु')}
                    className="public-avatar-button"
                    onClick={() => setProfileOpen((open) => !open)}
                    type="button"
                  >
                    {avatarSrc ? (
                      <SlotImage
                        alt=""
                        className="public-avatar-image"
                        fit="cover"
                        ratio="1 / 1"
                        src={avatarSrc}
                        wrapperClassName="public-avatar-image-frame"
                      />
                    ) : (
                      <span>{userLabel?.charAt(0)?.toUpperCase() || 'N'}</span>
                    )}
                  </button>
                  {profileOpen && (
                    <div className="public-profile-menu" role="menu">
                      <span className="public-profile-label">{userLabel}</span>
                      <button
                        onClick={() => {
                          setProfileOpen(false)
                          onSignOut()
                        }}
                        role="menuitem"
                        type="button"
                      >
                        <Icon name="logout" size={18} />
                        {tx(language, 'Sign out', 'बाहिरिनुहोस्')}
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link className="public-login-link" to="/login">
                  {tx(language, 'Log in', 'लगइन')}
                </Link>
                <Link className="public-register-link" to="/register">
                  {tx(language, 'Register', 'दर्ता')}
                </Link>
              </>
            )}
            <Link className="public-donate-link" to="/donate">
              {tx(language, 'Donate', 'सहयोग गर्नुहोस्')}
            </Link>
            <button
              aria-expanded={drawerOpen}
              aria-controls="public-mobile-navigation"
              aria-label={tx(language, 'Open navigation menu', 'नेभिगेसन मेनु खोल्नुहोस्')}
              className="public-menu-button"
              onClick={() => setDrawerOpen(true)}
              ref={menuButtonRef}
              type="button"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="public-drawer-backdrop" onMouseDown={closeDrawer}>
          <nav
            aria-label={tx(language, 'Mobile navigation', 'मोबाइल नेभिगेसन')}
            aria-modal="true"
            className="public-drawer"
            id="public-mobile-navigation"
            onMouseDown={(event) => event.stopPropagation()}
            ref={drawerRef}
            role="dialog"
          >
            <div className="public-drawer-heading">
              <Brand onClick={closeDrawer} />
              <button
                aria-label={tx(language, 'Close navigation menu', 'नेभिगेसन मेनु बन्द गर्नुहोस्')}
                className="icon-button"
                onClick={closeDrawer}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="public-drawer-links">{renderLinks(drawerLinks, closeDrawer)}</div>
            <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
            {authenticated ? (
              <>
                <Link className="public-drawer-action" onClick={closeDrawer} to="/portal/home">
                  {tx(language, 'Dashboard', 'ड्यासबोर्ड')}
                </Link>
                <button className="public-drawer-action" onClick={onSignOut} type="button">
                  {tx(language, 'Sign out', 'बाहिरिनुहोस्')}
                </button>
              </>
            ) : (
              <>
                <Link className="public-drawer-action" onClick={closeDrawer} to="/login">
                  {tx(language, 'Log in', 'लगइन')}
                </Link>
                <Link className="public-drawer-action" onClick={closeDrawer} to="/register">
                  {tx(language, 'Register', 'दर्ता')}
                </Link>
                <Link className="public-drawer-action" onClick={closeDrawer} to="/ngo/register">
                  {tx(language, 'Register an NGO', 'संस्था दर्ता')}
                </Link>
              </>
            )}
          </nav>
        </div>
      )}

      {!isOnline && (
        <div className="offline-banner" role="status">
          {tx(language, 'You are offline', 'तपाईं अफलाइन हुनुहुन्छ')}
        </div>
      )}

      <main className="public-main" id="main-content" tabIndex="-1">
        <Outlet />
      </main>

      <footer className="public-footer">
        <div className="public-footer-grid">
          <div className="public-footer-brand">
            <Brand className="public-brand" />
            <p>{tx(language, 'Connecting women with trusted support and public services.', 'महिलाहरूलाई भरपर्दो सहयोग र सार्वजनिक सेवासँग जोड्दै।')}</p>
          </div>
          <div>
            <h2>{tx(language, 'Explore', 'अन्वेषण')}</h2>
            <Link to="/organizations">{tx(language, 'Organizations', 'संस्थाहरू')}</Link>
            <Link to="/notices">{tx(language, 'Notices', 'सूचनाहरू')}</Link>
            <Link to="/how-it-works">{tx(language, 'How it works', 'कसरी काम गर्छ')}</Link>
          </div>
          <div>
            <h2>{tx(language, 'Support', 'सहयोग')}</h2>
            <Link to="/donate">{tx(language, 'Donate', 'सहयोग गर्नुहोस्')}</Link>
            <Link to="/contact">{tx(language, 'Contact', 'सम्पर्क')}</Link>
          </div>
          <div>
            <h2>{tx(language, 'Account', 'खाता')}</h2>
            <Link to="/login">{tx(language, 'Log in', 'लगइन')}</Link>
            <Link to="/register">{tx(language, 'Register', 'दर्ता')}</Link>
            <Link to="/ngo/register">{tx(language, 'Register an NGO', 'संस्था दर्ता')}</Link>
          </div>
        </div>
        <div className="public-footer-bottom">
          <span>© {new Date().getFullYear()} Naya Sahara · <Link style={{ color: 'inherit', textDecoration: 'none' }} to="/admin/login">{tx(language, 'Platform', 'प्लेटफर्म')}</Link></span>
          <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
        </div>
      </footer>
      <button className="quick-exit-floating" onClick={onQuickExit} type="button">
        <Icon name="exit_to_app" size={19} />
        <span>{tx(language, 'Quick exit', 'छिटो बाहिरिनुहोस्')}</span>
      </button>
    </div>
  )
}
