import { useEffect, useRef } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import { useToast } from '../components/ui.jsx'

export default function PortalLayout({
  role,
  allowedPages,
  isOnline,
  language,
  memberNickname,
  memberAvatarSrc,
  onNavigate,
  onLanguageChange,
  onQuickExit,
  onSignOut,
  children,
}) {
  const { page } = useParams()
  const location = useLocation()
  const { showToast } = useToast()
  const toastedLocation = useRef('')

  useEffect(() => {
    if (role) {
      toastedLocation.current = ''
      return
    }
    const currentLocation = `${location.pathname}${location.search}`
    if (toastedLocation.current === currentLocation) return
    toastedLocation.current = currentLocation
    showToast({
      en: 'Your session has ended. Please sign in again.',
      ne: 'तपाईंको सत्र समाप्त भयो। कृपया फेरि लगइन गर्नुहोस्।',
    })
  }, [location.pathname, location.search, role, showToast])

  if (!role) {
    const next = `${location.pathname}${location.search}`
    return <Navigate replace to={`/login?next=${encodeURIComponent(next)}`} />
  }

  const rolePages = allowedPages[role]
  if (!rolePages) return <Navigate replace to="/" />
  if (!rolePages.has(page)) return <Navigate replace to="/portal/home" />

  return (
    <AppShell
      isOnline={isOnline}
      language={language}
      memberAvatarSrc={memberAvatarSrc}
      memberNickname={memberNickname}
      onLanguageChange={onLanguageChange}
      onNavigate={onNavigate}
      onQuickExit={onQuickExit}
      onSignOut={onSignOut}
      page={page}
      role={role}
    >
      {children}
    </AppShell>
  )
}
