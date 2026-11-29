import { useEffect, useRef, useState } from 'react'
import { AssetImage, Icon } from './ui.jsx'
import Brand from './Brand.jsx'
import { IMAGE_PATHS, IMAGE_PLACEHOLDERS } from '../config/images.js'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js'
import { getStore } from '../services/localStore.js'
import { tx } from '../i18n.js'

const roleOptions = [
  { value: 'org', en: 'Verified NGO Partner', ne: 'प्रमाणित संस्था साझेदार' },
  { value: 'admin', en: 'Platform Admin', ne: 'प्लेटफर्म प्रशासक' },
  { value: 'member', en: 'Member', ne: 'सदस्य' },
]

const navByRole = {
  org: [
    ['home', 'home', 'Dashboard', 'ड्यासबोर्ड'],
    ['organizations', 'apartment', 'Organization Profile', 'संस्था प्रोफाइल'],
    ['cases', 'key', 'Members & Cases', 'सदस्य तथा केसहरू'],
    ['team', 'groups', 'Staff', 'कर्मचारी सूची'],
    ['notices', 'campaign', 'NGO Notices', 'संस्थागत सूचना'],
    ['messages', 'forum', 'Messages', 'सन्देशहरू'],
    ['settings', 'settings', 'Settings', 'सेटिङहरू'],
  ],
  admin: [
    ['home', 'home', 'Dashboard', 'ड्यासबोर्ड'],
    ['organizations', 'apartment', 'Organisations', 'संस्थाहरू'],
    ['review', 'fact_check', 'Review Queue', 'समीक्षा सूची'],
    ['notices', 'campaign', 'Notices', 'सार्वजनिक सूचना'],
    ['members', 'people', 'Members', 'सदस्यहरू'],
    ['activity', 'history', 'Activity Log', 'गतिविधि लग'],
    ['settings', 'settings', 'Settings', 'सेटिङहरू'],
  ],
  member: [
    ['home', 'home', 'Dashboard', 'ड्यासबोर्ड'],
    ['profile', 'account_circle', 'My Profile', 'मेरो प्रोफाइल'],
    ['assistant', 'support_agent', 'Support Assistant', 'सहयोग सहायक'],
    ['organizations', 'apartment', 'Organisations', 'संस्थाहरू'],
    ['cases', 'folder_shared', 'My Support / Cases', 'मेरो सहयोग / केस'],
    ['community', 'diversity_3', 'Community', 'तपाईंको समुदाय'],
    ['messages', 'forum', 'Messages', 'सन्देशहरू'],
    ['notices', 'campaign', 'Notices', 'सूचनाहरू'],
    ['opportunities', 'work', 'Opportunities', 'अवसरहरू'],
    ['privacy', 'shield', 'Privacy & Safety', 'गोपनीयता र सुरक्षा'],
  ],
}

function Navigation({ role, page, language, onNavigate, onClose }) {
  return (
    <nav aria-label={tx(language, 'Main navigation', 'मुख्य नेभिगेसन')} className="sidebar-nav">
      {navByRole[role].map(([id, icon, english, nepali]) => (
        <button
          aria-current={page === id ? 'page' : undefined}
          className={`nav-item ${page === id ? 'nav-item-active' : ''}`}
          key={id}
          onClick={() => {
            onNavigate(id)
            onClose?.()
          }}
          type="button"
        >
          <Icon name={icon} />
          <span>{tx(language, english, nepali)}</span>
          {page === id && <span className="nav-active-mark" />}
        </button>
      ))}
    </nav>
  )
}

export default function AppShell({
  role,
  page,
  language,
  isOnline = true,
  memberNickname = '',
  memberAvatarSrc = IMAGE_PATHS.avatars.avatar1,
  onNavigate,
  onLanguageChange,
  onQuickExit,
  onSignOut,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const mobileMenuButtonRef = useRef(null)
  const mobileNavRef = useRef(null)
  const accountMenuRef = useRef(null)
  useBodyScrollLock(mobileMenuOpen)
  const currentRole = roleOptions.find((option) => option.value === role)

  const curUser = getStore?.()?.currentUser
  const displayName = role === 'member'
    ? (memberNickname || 'Member')
    : role === 'admin'
      ? (curUser?.name || 'Administrator')
      : (curUser?.orgName || 'Asha Sathi Nepal')
  const displayRole = role === 'org'
    ? tx(language, 'Verified Partner NGO', 'प्रमाणित साझेदार संस्था')
    : tx(language, currentRole?.en ?? 'Member', currentRole?.ne ?? 'सदस्य')
  const settingsPage = role === 'member' ? 'profile' : role === 'org' ? 'settings' : 'settings'

  useEffect(() => {
    setMobileMenuOpen(false)
    setAccountMenuOpen(false)
  }, [page])

  useEffect(() => {
    if (!accountMenuOpen) return undefined

    const handleClickOutside = (event) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target)) {
        setAccountMenuOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [accountMenuOpen])

  useEffect(() => {
    if (!mobileMenuOpen) return undefined

    const previousFocus = document.activeElement
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    const getFocusable = () => [...(mobileNavRef.current?.querySelectorAll(focusableSelector) || [])]
    const animationFrame = window.requestAnimationFrame(() => getFocusable()[0]?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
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
      if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) previousFocus.focus()
    }
  }, [mobileMenuOpen])

  return (
    <div className={`app-shell role-${role}`}>
      <a className="skip-link" href="#main-content">{tx(language, 'Skip to content', 'मुख्य सामग्रीमा जानुहोस्')}</a>
      <aside className="sidebar" aria-label={tx(language, 'Portal navigation', 'पोर्टल नेभिगेसन')}>
        <Brand className="brand-lockup" />

        <Navigation
          language={language}
          onNavigate={onNavigate}
          page={page}
          role={role}
        />

        <div className="sidebar-bottom" ref={accountMenuRef} style={{ position: 'relative' }}>
          {accountMenuOpen && (
            <div
              aria-label={tx(language, 'Account menu', 'खाता मेनु')}
              className="sidebar-account-popover"
              role="menu"
            >
              <div className="account-popover-header">
                <strong>{displayName}</strong>
                <span className="account-popover-role">{displayRole}</span>
              </div>
              <div className="account-popover-divider" />
              {settingsPage && (
                <button
                  className="account-popover-item"
                  onClick={() => {
                    setAccountMenuOpen(false)
                    onNavigate(settingsPage)
                  }}
                  role="menuitem"
                  type="button"
                >
                  <Icon name={role === 'member' ? 'manage_accounts' : 'settings'} size={18} />
                  <span>
                    {role === 'member'
                      ? tx(language, 'Profile & Privacy', 'प्रोफाइल र गोपनीयता')
                      : role === 'org'
                        ? tx(language, 'Organization Settings', 'संस्था सेटिङ्स')
                        : tx(language, 'Platform Settings', 'प्रशासक सेटिङ्स')}
                  </span>
                </button>
              )}
              <button
                className="account-popover-item account-popover-danger"
                onClick={() => {
                  setAccountMenuOpen(false)
                  onSignOut?.()
                }}
                role="menuitem"
                type="button"
              >
                <Icon name="logout" size={18} />
                <span>{tx(language, 'Sign out', 'बाहिरिनुहोस्')}</span>
              </button>
            </div>
          )}

          <button
            aria-expanded={accountMenuOpen}
            aria-haspopup="menu"
            className="sidebar-profile sidebar-profile-button"
            onClick={() => setAccountMenuOpen((prev) => !prev)}
            type="button"
          >
            <div className="avatar avatar-small">
              {role === 'member' ? (
                <AssetImage
                  alt=""
                  className="avatar-img"
                  fallbackSrc={IMAGE_PLACEHOLDERS.avatar}
                  src={memberAvatarSrc}
                />
              ) : role === 'admin' ? 'A' : 'N'}
            </div>
            <div className="sidebar-profile-copy">
              <strong>{displayName}</strong>
              <span>{displayRole}</span>
            </div>
            <Icon name={accountMenuOpen ? 'expand_less' : 'more_horiz'} />
          </button>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="mobile-nav-backdrop" onClick={() => setMobileMenuOpen(false)}>
        <aside
          aria-label={tx(language, 'Portal navigation', 'पोर्टल नेभिगेसन')}
          aria-modal="true"
          className="mobile-nav"
          id="portal-mobile-navigation"
          onClick={(event) => event.stopPropagation()}
          ref={mobileNavRef}
          role="dialog"
        >
            <div className="mobile-nav-heading">
              <Brand className="mobile-nav-brand" onClick={() => setMobileMenuOpen(false)} />
              <button
                aria-label={tx(language, 'Close navigation', 'मेनु बन्द गर्नुहोस्')}
                className="icon-button"
                onClick={() => setMobileMenuOpen(false)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
            <Navigation
              language={language}
              onClose={() => setMobileMenuOpen(false)}
              onNavigate={onNavigate}
              page={page}
              role={role}
            />
            <div className="mobile-nav-footer" style={{ marginTop: 'auto', padding: '16px 0', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '4px 8px' }}>
                <div className="avatar avatar-small">
                  {role === 'member' ? (
                    <AssetImage
                      alt=""
                      className="avatar-img"
                      fallbackSrc={IMAGE_PLACEHOLDERS.avatar}
                      src={memberAvatarSrc}
                    />
                  ) : role === 'admin' ? 'A' : 'N'}
                </div>
                <div className="sidebar-profile-copy">
                  <strong>{displayName}</strong>
                  <span>{displayRole}</span>
                </div>
              </div>
              <button
                className="button button-secondary"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onSignOut?.()
                }}
                style={{ width: '100%', justifyContent: 'center', gap: '8px', fontSize: '13px' }}
                type="button"
              >
                <Icon name="logout" size={16} />
                <span>{tx(language, 'Sign out', 'बाहिरिनुहोस्')}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="main-column">
        <header className="topbar">
          <button
            aria-label={tx(language, 'Open navigation', 'मेनु खोल्नुहोस्')}
            aria-controls="portal-mobile-navigation"
            aria-expanded={mobileMenuOpen}
            className="icon-button mobile-menu-button"
            onClick={() => setMobileMenuOpen(true)}
            ref={mobileMenuButtonRef}
            type="button"
          >
            <Icon name="menu" />
          </button>
          <div className="topbar-context">
            <span className="topbar-role">{tx(language, currentRole?.en ?? 'Member', currentRole?.ne ?? 'सदस्य')}</span>
          </div>
          <div className="topbar-actions">
            <span className={`network-pill ${isOnline ? '' : 'network-pill-offline'}`} role="status">
              <span className={`connection-dot ${isOnline ? '' : 'connection-dot-offline'}`} />
              <span>{isOnline ? tx(language, 'Online', 'अनलाइन') : tx(language, 'Offline', 'अफलाइन')}</span>
            </span>

            <div className="language-toggle" aria-label={tx(language, 'Language', 'भाषा')}>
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
            <div aria-hidden="true" className="avatar topbar-avatar">
              {role === 'member' ? (
                <AssetImage
                  alt=""
                  className="avatar-img"
                  fallbackSrc={IMAGE_PLACEHOLDERS.avatar}
                  src={memberAvatarSrc}
                />
              ) : role === 'admin' ? 'A' : 'N'}
            </div>
          </div>
        </header>
        {!isOnline && (
          <div className="offline-banner" role="status">
            {tx(language, 'You are offline', 'तपाईं अफलाइन हुनुहुन्छ')}
          </div>
        )}
        <main className="main-content" id="main-content" tabIndex="-1">{children}</main>
      </div>
      <button className="quick-exit-floating" onClick={onQuickExit} type="button">
        <Icon name="exit_to_app" size={19} />
        <span>{tx(language, 'Quick exit', 'छिटो बाहिरिनुहोस्')}</span>
      </button>
    </div>
  )
}
