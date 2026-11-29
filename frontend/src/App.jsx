import { useCallback, useEffect, useState } from 'react'
import {
  Route,
  Routes,
  useLocation,
  useMatch,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { Button, ErrorBoundary, Icon, useToast } from './components/ui.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import PortalLayout from './layouts/PortalLayout.jsx'
import PublicLayout from './layouts/PublicLayout.jsx'
import { IMAGE_PATHS, IMAGE_PLACEHOLDERS, normalizeAvatarId, getAvatarSrc } from './config/images.js'
import { tx } from './i18n.js'
import {
  initialAssociatedMembers,
  initialOrganizations,
} from './data.js'
import CasesPage from './pages/Cases.jsx'
import CommunityPage from './pages/Community.jsx'
import Dashboard from './pages/Dashboard.jsx'
import LandingPage from './pages/Landing.jsx'
import MessagesPage from './pages/Messages.jsx'
import NoticesPage from './pages/Notices.jsx'
import OrganizationsPage from './pages/Organizations.jsx'
import NotFound from './pages/NotFound.jsx'
import PublicNoticesPage from './pages/PublicNotices.jsx'
import PublicOrganizationsPage from './pages/PublicOrganizations.jsx'
import { AboutPage, ContactPage, DonatePage, HowItWorksPage } from './pages/PublicPages.jsx'
import OpportunitiesPage from './pages/Opportunities.jsx'
import SupportAssistant from './components/SupportAssistant.jsx'
import MemberCaseView from './components/MemberCaseView.jsx'
import AdminMembersDirectory from './components/AdminMembersDirectory.jsx'
import AdminActivityLog from './components/AdminActivityLog.jsx'
import PortalSettings from './components/PortalSettings.jsx'
import TeamPage from './pages/Team.jsx'
import MemberLoginPage from './pages/MemberLogin.jsx'
import MemberRegisterPage from './pages/MemberRegister.jsx'
import NgoLoginPage from './pages/NgoLogin.jsx'
import NgoRegisterPage from './pages/NgoRegister.jsx'
import AdminLoginPage from './pages/AdminLogin.jsx'
import AdminSetupPage from './pages/AdminSetup.jsx'
import { useAuth } from './hooks/useAuth.js'
import { auth } from './firebase/config.js'
import { localGetOrganizations, localGetNotices } from './services/localStore.js'
import { issueHandoverCode } from './services/ngoService.js'
import {
  fetchPublicOrganizations,
  fetchAdminOrganizations,
  submitOrganizationApplication,
  reviewOrganization,
} from './services/organizationService.js'
import {
  updateMemberProfileFirestore,
  fetchCommunityDirectory,
} from './services/memberService.js'
import {
  fetchPublicNotices,
  fetchOrgNotices,
  fetchAdminNotices,
  createNoticeApi,
  updateNoticeApi,
  deleteNoticeApi,
  adminModerateNotice,
  createGovNoticeApi,
  withdrawNoticeApi,
} from './services/noticeService.js'
import {
  getConversations as fetchConversationsApi,
  sendConversationRequest as sendConversationRequestApi,
  updateConversationStatus as updateConversationStatusApi,
  sendMessage as sendMessageApi,
  subscribeToConversations,
  subscribeToMessages,
} from './services/messageService.js'

const ALLOWED_PAGES_BY_ROLE = {
  member: new Set(['home', 'profile', 'assistant', 'organizations', 'cases', 'community', 'messages', 'notices', 'opportunities', 'privacy']),
  org: new Set(['home', 'organizations', 'cases', 'team', 'notices', 'messages', 'settings']),
  admin: new Set(['home', 'organizations', 'review', 'notices', 'members', 'activity', 'settings']),
}

const PUBLIC_PATH_BY_PAGE = {
  home: '/',
  organizations: '/organizations',
  notices: '/notices',
}

function PublicOrganizationRoute(props) {
  const { id } = useParams()
  return <PublicOrganizationsPage {...props} organizationId={id} />
}

function PublicNoticesRoute(props) {
  const { id } = useParams()
  return <PublicNoticesPage {...props} noticeId={id} />
}

function QuickExitScreen({ onReturn, language }) {
  return (
    <main className="quick-exit-screen">
      <div className="quick-exit-card">
        <div className="brand-mark"><Icon name="calendar_month" size={24} /></div>
        <h1>{tx(language, 'Your day, at a glance.', 'तपाईंको दिनको झलक।')}</h1>
        <p>{new Date().toLocaleDateString(language === 'ne' ? 'ne-NP' : 'en', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <Button onClick={onReturn} variant="secondary">{tx(language, 'Return', 'फर्कनुहोस्')}</Button>
      </div>
    </main>
  )
}

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'ne'
  try {
    return window.localStorage.getItem('naya-sahara-language') === 'en' ? 'en' : 'ne'
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('[language] Could not restore language preference', error)
    return 'ne'
  }
}

export default function App() {
  const {
    user: authUser,
    role: authRole,
    loading: authLoading,
    logout,
  } = useAuth()

  const routerNavigate = useNavigate()
  const location = useLocation()
  const portalMatch = useMatch('/portal/:page')
  const { showToast } = useToast()
  const reportAppError = useCallback((error, context) => {
    // eslint-disable-next-line no-console
    console.warn(context, error)
    // Only surface genuine user-facing toasts; background data sync logs to console
  }, [])
  const sessionRole = authRole // Strictly derived from backend auth state: 'member' | 'org' | 'admin' | null
  const page = portalMatch?.params.page || 'home'
  const [language, setLanguage] = useState(getInitialLanguage)
  const [isOnline, setIsOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine))
  const [quickExit, setQuickExit] = useState(false)
  const [reviewQueueTab, setReviewQueueTab] = useState('notices')

  const [organizations, setOrganizations] = useState(initialOrganizations)
  const [organizationsLoading, setOrganizationsLoading] = useState(false)
  const [organizationsError, setOrganizationsError] = useState('')
  const [notices, setNotices] = useState([])
  const [noticesLoading, setNoticesLoading] = useState(false)
  const [noticesError, setNoticesError] = useState('')
  const [associatedMembers, _setAssociatedMembers] = useState(initialAssociatedMembers)
  const [team, setTeam] = useState([
    {
      id: 'worker-1',
      displayName: 'Maya Sharma',
      roleTitle: 'Community Caseworker',
      bio: 'Post-release community transition and crisis counseling.',
      active: true,
      photoUrl: IMAGE_PATHS.caseworkers.caseworker1,
    },
    {
      id: 'worker-2',
      displayName: 'Deepa Gurung',
      roleTitle: 'Vocational Liaison',
      bio: 'Employment readiness, tailoring apprenticeships, and stipend support.',
      active: true,
      photoUrl: IMAGE_PATHS.caseworkers.caseworker2,
    },
  ])

  // Member authentication state synchronized with backend
  const [memberId, setMemberId] = useState('')
  const [memberNickname, setMemberNickname] = useState('')
  const [memberAvatarId, setMemberAvatarId] = useState('')
  const [memberDistrict, setMemberDistrict] = useState('')
  const [memberInterests, setMemberInterests] = useState([])
  const [memberCommunityOptIn, setMemberCommunityOptIn] = useState(false)
  const [memberShowDistrict, setMemberShowDistrict] = useState(true)
  const [memberShowInterests, setMemberShowInterests] = useState(true)

  // Active NGO organization state for staff sessions
  const [activeOrgId, setActiveOrgId] = useState('')

  // Synchronize authenticated user profile to local state
  useEffect(() => {
    if (authUser && authRole) {
      if (authRole === 'member') {
        if (authUser.uid) setMemberId(authUser.uid)
        if (authUser.nickname) setMemberNickname(authUser.nickname)
        if (authUser.avatarId) setMemberAvatarId(normalizeAvatarId(authUser.avatarId))
        if (authUser.district !== undefined) setMemberDistrict(authUser.district)
        if (authUser.interests !== undefined) setMemberInterests(authUser.interests)
        if (authUser.communityOptIn !== undefined) setMemberCommunityOptIn(authUser.communityOptIn)
      } else if (authRole === 'org') {
        if (authUser.orgId) setActiveOrgId(authUser.orgId)
      }
    } else if (!authUser) {
      // Clear all user-dependent identity and conversation state when unauthenticated
      setMemberId('')
      setMemberNickname('')
      setMemberAvatarId('')
      setMemberDistrict('')
      setMemberInterests([])
      setMemberCommunityOptIn(false)
      setActiveOrgId('')
      setConversations([])
      setReports([])
    }
  }, [authUser, authRole])

  // Reports state for retaining report reasons in local state.
  const [_reports, setReports] = useState([])

  // Community directory state (opt-in members only, fetched from communityProfiles)
  const [communityMembers, setCommunityMembers] = useState([])
  const [communityLoading, setCommunityLoading] = useState(false)
  const [communityError, setCommunityError] = useState('')

  // Load community directory when a member is authenticated
  const loadCommunityDirectory = async () => {
    if (!authUser || authRole !== 'member') return
    setCommunityLoading(true)
    setCommunityError('')
    try {
      const result = await fetchCommunityDirectory()
      if (result.ok) {
        setCommunityMembers(result.members)
      } else {
        setCommunityError(result.error || 'Failed to load community directory')
      }
    } catch (error) {
      reportAppError(error, '[loadCommunityDirectory]')
      setCommunityError('Failed to load community directory')
    } finally {
      setCommunityLoading(false)
    }
  }

  useEffect(() => {
    if (authUser && authRole === 'member') {
      loadCommunityDirectory()
    } else if (!authUser) {
      setCommunityMembers([])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authUser, authRole])

  // Member profile update handler — persists to Firestore then updates local state
  const updateMemberProfile = async ({
    nickname,
    avatarId,
    district,
    interests,
    communityOptIn,
    showDistrict,
    showInterests,
  }) => {
    // Optimistic local update first for instant UI feedback
    if (nickname && nickname.trim()) setMemberNickname(nickname.trim())
    if (avatarId !== undefined) setMemberAvatarId(normalizeAvatarId(avatarId))
    if (district !== undefined) setMemberDistrict(district)
    if (interests !== undefined) setMemberInterests(interests)
    if (communityOptIn !== undefined) setMemberCommunityOptIn(communityOptIn)
    if (showDistrict !== undefined) setMemberShowDistrict(showDistrict)
    if (showInterests !== undefined) setMemberShowInterests(showInterests)

    // Persist to Firestore (members + communityProfiles)
    if (memberId && memberNickname) {
      await updateMemberProfileFirestore(
        memberId,
        (nickname && nickname.trim()) || memberNickname,
        { avatarId, district, interests, communityOptIn },
      )
      // Refresh community directory if opt-in changed so directory updates immediately
      if (communityOptIn !== undefined) {
        loadCommunityDirectory()
      }
    }
  }

  // Messaging state (text-only MVP supporting Woman <-> Woman and Woman <-> NGO with explicit stable IDs)
  const [conversations, setConversations] = useState([])
  const [activeConversationId, setActiveConversationId] = useState(null)

  // Helper to get active session user ID, role, and avatar
  const role = sessionRole || 'guest'
  const currentUserId = role === 'org' ? activeOrgId : role === 'member' ? memberId : null
  const memberAvatarSrc = getAvatarSrc(memberAvatarId)

  const navigate = (nextPage) => {
    const targetPage = nextPage
    if (!sessionRole) {
      const publicPath = PUBLIC_PATH_BY_PAGE[targetPage]
      if (publicPath) {
        routerNavigate(publicPath)
      } else {
        routerNavigate(`/login?next=${encodeURIComponent(`/portal/${targetPage}`)}`)
      }
      return
    }

    const allowed = ALLOWED_PAGES_BY_ROLE[sessionRole]
    if (!allowed?.has(targetPage)) {
      routerNavigate('/portal/home', { replace: true })
      return
    }
    routerNavigate(`/portal/${targetPage}`)
  }

  const openAuth = (nextMode = 'login') => {
    const authPath = nextMode === 'ngo-register'
      ? '/ngo/register'
      : nextMode === 'register'
        ? '/register'
        : '/login'
    routerNavigate(authPath)
    setQuickExit(false)
  }

  // Load conversations from backend & subscribe to real-time updates
  useEffect(() => {
    if (!currentUserId || (role !== 'member' && role !== 'org')) {
      setConversations([])
      return
    }

    // 1. Initial load via API
    fetchConversationsApi()
      .then((data) => {
        if (data && data.ok && Array.isArray(data.conversations)) {
          setConversations((prev) => {
            // merge with any local active messages
            return data.conversations.map((c) => {
              const existing = prev.find((p) => p.id === c.id)
              return {
                ...c,
                messages: existing?.messages || c.messages || [],
              }
            })
          })
        }
      })
      .catch((err) => {
        reportAppError(err, '[fetchConversationsApi]')
      })

    // 2. Real-time Firestore subscription
    const unsubscribe = subscribeToConversations(
      {
        role: role === 'org' ? 'ngo_admin' : 'member',
        uid: auth.currentUser?.uid || memberId,
        orgId: activeOrgId,
      },
      (realtimeConvs) => {
        setConversations((prev) => {
          return realtimeConvs.map((c) => {
            const existing = prev.find((p) => p.id === c.id)
            return {
              ...c,
              messages: existing?.messages || c.messages || [],
            }
          })
        })
      },
    )

    return () => {
      unsubscribe?.()
    }
  }, [currentUserId, role, activeOrgId, memberId, reportAppError])

  // Real-time subscription to active conversation messages
  useEffect(() => {
    if (!activeConversationId) return

    const unsubscribe = subscribeToMessages(
      activeConversationId,
      (realtimeMessages) => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id === activeConversationId) {
              return { ...c, messages: realtimeMessages }
            }
            return c
          }),
        )
      },
    )

    return () => {
      unsubscribe?.()
    }
  }, [activeConversationId])

  // Request-gated messaging handlers with strict authorization checks
  const sendConversationRequest = async ({ targetId, targetName, targetType, targetAvatar, targetSubtitle, introMessage }) => {
    // Check authorization: Guests and Admins cannot send messages
    if (role !== 'member' && role !== 'org') {
      return { ok: false, error: tx(language, 'Only members and NGOs can send message requests.', 'सदस्य र संस्थाले मात्र सन्देश पठाउन सक्छन्।') }
    }

    // Check prohibition: NGO-to-NGO conversations are prohibited
    if (role === 'org' && targetType === 'ngo') {
      return { ok: false, error: tx(language, 'NGO-to-NGO messaging is not permitted in MVP.', 'संस्थाबीच सिधा सन्देश पठाउन पाइँदैन।') }
    }

    // Check prohibition: Self-requests are prohibited
    if (currentUserId === targetId || (role === 'member' && targetName === memberNickname)) {
      return { ok: false, error: tx(language, 'You cannot send a message request to yourself.', 'आफैलाई सन्देश अनुरोध पठाउन मिल्दैन।') }
    }

    try {
      const res = await sendConversationRequestApi({
        targetId,
        targetName,
        targetType,
        targetAvatar,
        targetSubtitle,
        introMessage,
      })

      if (res && res.ok && res.conversation) {
        setConversations((prev) => {
          const exists = prev.some((c) => c.id === res.conversation.id)
          if (exists) {
            return prev.map((c) => (c.id === res.conversation.id ? { ...c, ...res.conversation } : c))
          }
          return [{ ...res.conversation, messages: [] }, ...prev]
        })
        setActiveConversationId(res.conversation.id)
        navigate('messages')
        return { ok: true, conversation: res.conversation }
      }

      if (res && res.conversationId) {
        setActiveConversationId(res.conversationId)
        navigate('messages')
        return { ok: true, notice: res.error }
      }

      return { ok: false, error: res?.error || 'Failed to send request' }
    } catch (err) {
      reportAppError(err, '[sendConversationRequest] API error, falling back locally')
      // Local fallback
      const newId = `conv-${Date.now()}`
      const isNgoTarget = targetType === 'ngo'
      const orgId = role === 'org' ? activeOrgId : isNgoTarget ? targetId : null
      const requesterDisplayName = role === 'org' ? (organizations.find((o) => o.id === activeOrgId)?.name || 'Asha Sathi Nepal') : memberNickname
      const requesterAvatarSrc = role === 'org' ? IMAGE_PLACEHOLDERS.ngo : memberAvatarSrc

      const newConv = {
        id: newId,
        type: targetType,
        requesterId: currentUserId,
        requesterRole: role,
        requesterName: requesterDisplayName,
        requesterAvatar: requesterAvatarSrc,
        recipientId: targetId,
        recipientRole: targetType,
        recipientName: targetName,
        recipientAvatar: targetAvatar,
        organizationId: orgId,
        participantAvatar: targetAvatar,
        participantSubtitle: targetSubtitle || (targetType === 'ngo' ? 'Verified NGO' : 'Community Member'),
        requestStatus: 'pending',
        blocked: false,
        reported: false,
        messages: [],
      }

      setConversations((current) => [newConv, ...current])
      setActiveConversationId(newId)
      navigate('messages')
      return { ok: true }
    }
  }

  // Central handler: acceptRequest - only the intended recipient can accept
  const acceptRequest = async (convId) => {
    // Optimistic UI update
    setConversations((current) =>
      current.map((c) => (c.id === convId ? { ...c, requestStatus: 'accepted' } : c)),
    )
    try {
      await updateConversationStatusApi({ conversationId: convId, action: 'accept' })
    } catch (err) {
      reportAppError(err, '[acceptRequest] API error')
    }
  }

  // Central handler: declineRequest - only the intended recipient can decline
  const declineRequest = async (convId) => {
    setConversations((current) =>
      current.map((c) => (c.id === convId ? { ...c, requestStatus: 'declined' } : c)),
    )
    try {
      await updateConversationStatusApi({ conversationId: convId, action: 'decline' })
    } catch (err) {
      reportAppError(err, '[declineRequest] API error')
    }
  }

  // Central handler: cancelRequest - only original requester can cancel pending request
  const cancelRequest = async (convId) => {
    setConversations((current) =>
      current.map((c) => (c.id === convId ? { ...c, requestStatus: 'cancelled' } : c)),
    )
    try {
      await updateConversationStatusApi({ conversationId: convId, action: 'cancel' })
    } catch (err) {
      reportAppError(err, '[cancelRequest] API error')
    }
  }

  // Central handler: blockConversation - only actual participants can block
  const blockConversation = async (convId) => {
    setConversations((current) =>
      current.map((c) => (c.id === convId ? { ...c, blocked: true } : c)),
    )
    try {
      await updateConversationStatusApi({ conversationId: convId, action: 'block' })
    } catch (err) {
      reportAppError(err, '[blockConversation] API error')
    }
  }

  // Central handler: unblockConversation - only actual participants can unblock
  const unblockConversation = async (convId) => {
    setConversations((current) =>
      current.map((c) => (c.id === convId ? { ...c, blocked: false } : c)),
    )
    try {
      await updateConversationStatusApi({ conversationId: convId, action: 'unblock' })
    } catch (err) {
      reportAppError(err, '[unblockConversation] API error')
    }
  }

  // Central handler: reportConversation - records report reason in state and server
  const reportConversation = async (convId, reason) => {
    const reportReasonText = typeof reason === 'string' && reason.trim() ? reason.trim() : 'Flagged for review'
    const newReport = {
      id: `report-${Date.now()}`,
      conversationId: convId,
      reportingParticipantId: currentUserId,
      reportingRole: role,
      reason: reportReasonText,
      status: 'pending_review',
      timestamp: new Date().toISOString(),
    }

    setReports((current) => [...current, newReport])
    setConversations((current) =>
      current.map((c) => (c.id === convId ? { ...c, reported: true } : c)),
    )

    try {
      await updateConversationStatusApi({ conversationId: convId, action: 'report', reason: reportReasonText })
    } catch (err) {
      reportAppError(err, '[reportConversation] API error')
    }
  }

  // Central handler: sendChatMessage - verifies participant, acceptance, and unblocked state
  const sendChatMessage = async (convId, text) => {
    if (!text.trim()) return

    const timeStr = new Date().toLocaleTimeString(language === 'ne' ? 'ne-NP' : 'en', {
      hour: '2-digit',
      minute: '2-digit',
    })

    const authorRole = role === 'org' ? 'org' : 'member'
    const authorName = role === 'org' ? (organizations.find((o) => o.id === activeOrgId)?.name || 'NGO Caseworker') : memberNickname

    // Optimistic UI update
    setConversations((current) =>
      current.map((conv) => {
        if (conv.id !== convId) return conv
        return {
          ...conv,
          messages: [
            ...conv.messages,
            {
              id: `msg-${Date.now()}`,
              author: authorRole,
              authorId: currentUserId,
              authorName,
              text: text.trim(),
              time: timeStr,
            },
          ],
        }
      }),
    )

    try {
      await sendMessageApi(convId, text.trim())
    } catch (err) {
      reportAppError(err, '[sendChatMessage] API error')
    }
  }

  useEffect(() => {
    document.documentElement.lang = language === 'ne' ? 'ne' : 'en'
    try {
      window.localStorage.setItem('naya-sahara-language', language)
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('[language] Could not persist language preference', error)
    }
  }, [language])

  useEffect(() => {
    const handleTabKeydown = (event) => {
      const currentTab = event.target.closest?.('[role="tab"]')
      if (!currentTab) return
      const tabList = currentTab.closest('[role="tablist"]')
      const tabs = [...(tabList?.querySelectorAll('[role="tab"]:not([disabled])') || [])]
      if (tabs.length < 2) return

      const currentIndex = tabs.indexOf(currentTab)
      const nextIndex = event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? (currentIndex + 1) % tabs.length
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? (currentIndex - 1 + tabs.length) % tabs.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : -1
      if (nextIndex < 0) return
      event.preventDefault()
      tabs[nextIndex].focus()
      tabs[nextIndex].click()
    }

    document.addEventListener('keydown', handleTabKeydown)
    return () => document.removeEventListener('keydown', handleTabKeydown)
  }, [])

  useEffect(() => {
    const portalPageTitle = {
      home: sessionRole === 'member' ? 'My Support' : 'Dashboard',
      assistant: 'Support Assistant',
      cases: sessionRole === 'member' ? 'My Case & Support' : 'Cases',
      team: 'Team',
      organizations: 'Organizations',
      notices: 'Notices',
      community: 'Community',
      messages: 'Messages',
      opportunities: 'Opportunities',
      profile: 'My Profile',
      privacy: 'Privacy & Safety',
      members: 'Members Directory',
      activity: 'Activity Log',
      settings: 'Settings',
    }
    const routeTitles = {
      '/': 'Home',
      '/about': 'About',
      '/how-it-works': 'How it works',
      '/organizations': 'Organizations',
      '/notices': 'Notices',
      '/opportunities': 'Opportunities',
      '/donate': 'Donate',
      '/contact': 'Contact',
      '/login': 'Log in',
      '/register': 'Register',
      '/ngo/login': 'NGO login',
      '/ngo/register': 'Register an NGO',
      '/admin/login': 'Admin login',
      '/admin/setup': 'Admin Setup',
    }
    const portalTitle = location.pathname.startsWith('/portal/')
      ? portalPageTitle[page]
      : undefined
    const title = portalTitle
      || routeTitles[location.pathname]
      || (location.pathname.startsWith('/organizations/') ? 'Organization' : undefined)
      || (location.pathname.startsWith('/notices/') ? 'Notice' : undefined)
      || 'Page not found'
    document.title = `${title} | Naya Sahara`
  }, [location.pathname, page, sessionRole])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const signOut = async () => {
    await logout()
    setMemberId('')
    setMemberNickname('')
    setMemberAvatarId('')
    setMemberDistrict('')
    setMemberInterests([])
    setMemberCommunityOptIn(false)
    setActiveOrgId('')
    setConversations([])
    setActiveConversationId(null)
    setReports([])
    setQuickExit(false)
    routerNavigate('/')
  }

  const handleQuickExit = () => {
    routerNavigate('/', { replace: true })
    setQuickExit(true)
  }

  // Handover code issuance for NGO staff calling real backend API
  const handleIssueHandoverCode = async () => {
    if (!auth.currentUser) {
      return { ok: false, error: 'User is not authenticated' }
    }
    try {
      const idToken = await auth.currentUser.getIdToken()
      const result = await issueHandoverCode(idToken)
      return result
    } catch (err) {
      reportAppError(err, '[handleIssueHandoverCode]')
      return { ok: false, error: err.message || 'Failed to issue handover code' }
    }
  }

  // NGO & Notice handlers
  const registerOrganization = async (payload) => {
    // If called with full payload (from real registration form), call real API
    if (payload.applicantPassword) {
      const result = await submitOrganizationApplication(payload)
      if (result.ok) {
        // Optimistically add to pending list for admin view
        setOrganizations((current) => [
          ...current,
          {
            id: result.orgId,
            name: payload.name,
            location: payload.location,
            category: payload.category || 'General Support',
            focus: payload.focus,
            contactPhone: payload.contactPhone || '',
            contactEmail: payload.contactEmail,
            status: 'pending',
            verificationStatus: 'pending',
          },
        ])
      }
      return result
    }
    // Legacy local-only creation (guest Organizations page quick-register)
    setOrganizations((current) => [
      ...current,
      {
        id: `org-${Date.now()}`,
        name: payload.name,
        location: payload.location,
        focus: payload.focus,
        status: 'pending',
        verificationStatus: 'pending',
      },
    ])
    return { ok: true }
  }

  // Reload organizations from real Firestore (admin or public view)
  const reloadOrganizations = async () => {
    setOrganizationsLoading(true)
    setOrganizationsError('')
    try {
      if (role === 'admin') {
        const idToken = await auth.currentUser?.getIdToken?.().catch(() => null)
        const result = await fetchAdminOrganizations(idToken)
        if (result.ok && Array.isArray(result.organizations)) {
          setOrganizations(result.organizations)
        } else {
          setOrganizations(localGetOrganizations())
        }
      } else {
        const result = await fetchPublicOrganizations()
        if (result.ok && Array.isArray(result.organizations)) {
          setOrganizations((current) => {
            // Merge: keep local-only pending items but replace verified ones from server
            const serverIds = new Set(result.organizations.map((o) => o.id))
            const localOnly = current.filter((o) => !serverIds.has(o.id))
            return [...result.organizations, ...localOnly]
          })
        } else {
          setOrganizations(localGetOrganizations())
        }
      }
    } catch (error) {
      console.warn('[reloadOrganizations]', error)
      setOrganizations(localGetOrganizations())
    } finally {
      setOrganizationsLoading(false)
    }
  }

  // Reload notices from real Firestore (admin, ngo org, or public view)
  const reloadNotices = async () => {
    setNoticesLoading(true)
    setNoticesError('')
    try {
      const idToken = await auth.currentUser?.getIdToken?.().catch(() => null)
      if (role === 'admin') {
        const result = await fetchAdminNotices(idToken)
        if (result.ok && Array.isArray(result.notices)) {
          setNotices(result.notices)
        } else {
          setNotices(localGetNotices())
        }
      } else if (role === 'org' && idToken) {
        const [orgRes, pubRes] = await Promise.all([
          fetchOrgNotices(idToken),
          fetchPublicNotices(),
        ])
        const orgNotices = orgRes.ok ? orgRes.notices.map((notice) => ({ ...notice, isOwnNotice: true })) : []
        const pubNotices = pubRes.ok ? pubRes.notices : []
        const ownIds = new Set(orgNotices.map((n) => n.id))
        setNotices([...orgNotices, ...pubNotices.filter((n) => !ownIds.has(n.id))])
        if (!orgRes.ok || !pubRes.ok) {
          setNoticesError(orgRes.error || pubRes.error || tx(language, 'Failed to load notices.', 'सूचनाहरू लोड गर्न सकिएन।'))
        }
      } else {
        const result = await fetchPublicNotices()
        if (result.ok && Array.isArray(result.notices)) {
          setNotices(result.notices)
        } else {
          setNotices(localGetNotices().filter((n) => n.status === 'approved' || n.publicationStatus === 'published'))
        }
      }
    } catch (error) {
      console.warn('[reloadNotices]', error)
      setNotices(localGetNotices())
    } finally {
      setNoticesLoading(false)
    }
  }

  // Load real organizations and notices on session ready
  useEffect(() => {
    if (authUser && (role === 'admin' || role === 'org' || role === 'member')) {
      reloadOrganizations()
      reloadNotices()
    } else if (!authLoading && !authUser) {
      reloadOrganizations()
      reloadNotices()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authUser, role, authLoading])

  const updateOrganization = (id, changes) => {
    setOrganizations((current) =>
      current.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    )
  }

  const approveOrganization = async (id) => {
    if (role !== 'admin') return
    // Optimistic UI update
    setOrganizations((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: 'approved', verificationStatus: 'verified' } : item,
      ),
    )
    // Persist to backend
    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (idToken) {
        await reviewOrganization(idToken, { orgId: id, action: 'approve' })
        // Refresh full admin list after approve to reflect any staff activations
        reloadOrganizations()
      }
    } catch (error) {
      reportAppError(error, '[approveOrganization]')
    }
  }

  const rejectOrganization = async (id, rejectionReason = '') => {
    if (role !== 'admin') return
    // Optimistic UI update
    setOrganizations((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: 'rejected', verificationStatus: 'rejected', rejectionReason }
          : item,
      ),
    )
    // Persist to backend
    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (idToken) {
        await reviewOrganization(idToken, { orgId: id, action: 'reject', rejectionReason })
      }
    } catch (error) {
      reportAppError(error, '[rejectOrganization]')
    }
  }

  const archiveOrganization = async (id) => {
    if (role !== 'admin') return
    // Optimistic UI update
    setOrganizations((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: 'archived', verificationStatus: 'archived' } : item,
      ),
    )
    // Persist to backend
    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (idToken) {
        await reviewOrganization(idToken, { orgId: id, action: 'archive' })
      }
    } catch (error) {
      reportAppError(error, '[archiveOrganization]')
    }
  }

  const addCaseworker = (workerData) => {
    setTeam((current) => [
      ...current,
      {
        id: `worker-${Date.now()}`,
        displayName: workerData?.displayName || `Caseworker ${String.fromCharCode(65 + current.length)}`,
        roleTitle: workerData?.roleTitle || 'Community Support Caseworker',
        bio: workerData?.bio || 'General caseworker and community liaison.',
        active: true,
        photoUrl: workerData?.photoUrl || IMAGE_PATHS.caseworkers.caseworker1,
      },
    ])
  }

  const updateCaseworker = (id, changes) => {
    setTeam((current) =>
      current.map((worker) => (worker.id === id ? { ...worker, ...changes } : worker)),
    )
  }

  const toggleCaseworker = (id) => {
    setTeam((current) =>
      current.map((worker) => (worker.id === id ? { ...worker, active: !worker.active } : worker)),
    )
  }

  // Notice lifecycle management with two independent fields:
  // reviewStatus: 'pending_review' | 'approved' | 'rejected'
  // publicationStatus: 'draft' | 'published' | 'unpublished' | 'archived'
  const createNotice = async (notice, asDraft = false) => {
    if (role === 'admin' && notice.source !== 'gov' && notice.sourceType !== 'government') {
      showToast({ en: 'Only government notices can be created by an admin.', ne: 'प्रशासकले सरकारी सूचना मात्र सिर्जना गर्न सक्छ।' })
      return
    }
    if (role === 'org' && (notice.source === 'gov' || notice.sourceType === 'government')) {
      showToast({ en: 'NGOs can submit NGO notices only.', ne: 'संस्थाले संस्थागत सूचना मात्र पेस गर्न सक्छ।' })
      return
    }

    let reviewStatus = 'pending_review'
    let publicationStatus = asDraft ? 'draft' : 'unpublished'

    if (role === 'admin' && !asDraft) {
      reviewStatus = 'approved'
      publicationStatus = 'published'
    }

    const tempId = `notice-${Date.now()}`
    const orgName =
      notice.source === 'gov'
        ? notice.sourceAuthority || 'Government of Nepal'
        : role === 'org'
          ? (organizations.find((o) => o.id === activeOrgId)?.name || 'Asha Sathi Nepal')
          : notice.orgName || 'Public Announcement'

    setNotices((current) => [
      {
        ...notice,
        id: tempId,
        isOwnNotice: role === 'org',
        reviewStatus,
        publicationStatus,
        status: publicationStatus === 'published' ? 'approved' : publicationStatus === 'draft' ? 'draft' : reviewStatus,
        rejectionReason: '',
        sourceUrl: notice.sourceUrl || null,
        ingestionDate: new Date().toISOString().split('T')[0],
        orgName,
      },
      ...current,
    ])

    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken) throw new Error('Authentication required')
      if (role === 'admin' && (notice.source === 'gov' || notice.sourceType === 'government') && idToken) {
        const result = await createGovNoticeApi(idToken, notice, asDraft)
        if (!result.ok) throw new Error(result.error || 'Could not save government notice')
        await reloadNotices()
        showToast(asDraft
          ? { en: 'Draft saved.', ne: 'मस्यौदा सुरक्षित भयो।' }
          : { en: 'Government notice published.', ne: 'सरकारी सूचना प्रकाशित भयो।' })
      } else if (role === 'org' && idToken) {
        const result = await createNoticeApi(idToken, notice, asDraft)
        if (!result.ok) throw new Error(result.error || 'Could not save notice')
        await reloadNotices()
        showToast(asDraft
          ? { en: 'Draft saved.', ne: 'मस्यौदा सुरक्षित भयो।' }
          : { en: 'Notice submitted for review.', ne: 'सूचना समीक्षाका लागि पेस भयो।' })
      }
    } catch (error) {
      reportAppError(error, '[createNotice]')
      await reloadNotices()
    }
  }

  const updateNotice = async (id, changes) => {
    const contentFieldsChanged =
      changes.title !== undefined ||
      changes.original !== undefined ||
      changes.translation !== undefined ||
      changes.nepaliTranslation !== undefined ||
      changes.englishTranslation !== undefined ||
      changes.simplifiedSummary !== undefined ||
      changes.category !== undefined ||
      changes.location !== undefined ||
      changes.eligibility !== undefined ||
      changes.deadline !== undefined

    let updatedReviewStatus = changes.reviewStatus !== undefined ? changes.reviewStatus : undefined
    let updatedPubStatus = changes.publicationStatus !== undefined ? changes.publicationStatus : undefined

    if (contentFieldsChanged && role === 'org') {
      if (changes.publicationStatus !== 'draft') {
        updatedReviewStatus = 'pending_review'
        updatedPubStatus = 'unpublished'
      }
    }

    setNotices((current) =>
      current.map((notice) => {
        if (notice.id !== id) return notice
        const rev = updatedReviewStatus !== undefined ? updatedReviewStatus : notice.reviewStatus || 'pending_review'
        const pub = updatedPubStatus !== undefined ? updatedPubStatus : notice.publicationStatus || 'unpublished'
        const legacyStatus =
          pub === 'archived'
            ? 'archived'
            : pub === 'published'
              ? 'approved'
              : pub === 'draft'
                ? 'draft'
                : rev

        return {
          ...notice,
          ...changes,
          reviewStatus: rev,
          publicationStatus: pub,
          status: legacyStatus,
          rejectionReason:
            changes.rejectionReason !== undefined
              ? changes.rejectionReason
              : rev === 'pending_review'
                ? ''
                : notice.rejectionReason,
        }
      }),
    )

    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken) throw new Error('Authentication required')
      if (role === 'admin') {
        const result = await adminModerateNotice(idToken, 'update', id, changes)
        if (!result.ok) throw new Error(result.error || 'Could not update notice')
        await reloadNotices()
      } else if (role === 'org') {
        const asDraft = changes.publicationStatus === 'draft'
        const result = await updateNoticeApi(idToken, id, changes, asDraft)
        if (!result.ok) throw new Error(result.error || 'Could not update notice')
        await reloadNotices()
        if (!asDraft) {
          showToast({ en: 'Notice submitted for review.', ne: 'सूचना समीक्षाका लागि पेस भयो।' })
        }
      }
    } catch (error) {
      reportAppError(error, '[updateNotice]')
      await reloadNotices()
    }
  }

  const submitNoticeForReview = async (id) => {
    setNotices((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              reviewStatus: 'pending_review',
              publicationStatus: 'unpublished',
              status: 'pending_review',
              rejectionReason: '',
            }
          : item,
      ),
    )

    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken || role !== 'org') throw new Error('Authentication required')
      const result = await updateNoticeApi(idToken, id, { publicationStatus: 'unpublished', reviewStatus: 'pending_review' }, false)
      if (!result.ok) throw new Error(result.error || 'Could not submit notice for review')
      await reloadNotices()
      showToast({ en: 'Notice submitted for review.', ne: 'सूचना समीक्षाका लागि पेस भयो।' })
    } catch (error) {
      reportAppError(error, '[submitNoticeForReview]')
      await reloadNotices()
    }
  }

  const withdrawNotice = async (id) => {
    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken) throw new Error('Authentication required')
      const result = await withdrawNoticeApi(idToken, id)
      if (!result.ok) throw new Error(result.error || 'Could not withdraw notice')
      await reloadNotices()
      showToast({ en: 'Notice returned to drafts.', ne: 'सूचना मस्यौदामा फर्काइयो।' })
    } catch (error) {
      reportAppError(error, '[withdrawNotice]')
      await reloadNotices()
    }
  }

  const deleteNotice = async (id) => {
    setNotices((current) => current.filter((notice) => notice.id !== id))

    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken) throw new Error('Authentication required')
      const result = role === 'admin'
        ? await adminModerateNotice(idToken, 'delete', id)
        : await deleteNoticeApi(idToken, id)
      if (!result.ok) throw new Error(result.error || 'Could not delete notice')
      await reloadNotices()
    } catch (error) {
      reportAppError(error, '[deleteNotice]')
      await reloadNotices()
    }
  }

  const approveNotice = async (id) => {
    if (role !== 'admin') return
    setNotices((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              reviewStatus: 'approved',
              publicationStatus: 'published',
              status: 'approved',
              rejectionReason: '',
            }
          : item,
      ),
    )

    try {
      const idToken = await auth.currentUser?.getIdToken?.().catch(() => null)
      const result = await adminModerateNotice(idToken, id, 'approve')
      if (result.ok) {
        showToast({ en: 'Notice approved and published.', ne: 'सूचना स्वीकृत र प्रकाशित भयो।' })
      }
      await reloadNotices()
    } catch (error) {
      console.warn('[approveNotice]', error)
      await reloadNotices()
    }
  }

  const publishNotice = async (id) => {
    if (role !== 'admin') return
    try {
      const idToken = await auth.currentUser?.getIdToken?.().catch(() => null)
      const result = await adminModerateNotice(idToken, id, 'publish')
      if (result.ok) {
        showToast({ en: 'Notice published.', ne: 'सूचना प्रकाशित भयो।' })
      }
      await reloadNotices()
    } catch (error) {
      console.warn('[publishNotice]', error)
      await reloadNotices()
    }
  }

  const rejectNotice = async (id, reason = '') => {
    if (role !== 'admin') return
    const rejectionReason = reason.trim()
    if (rejectionReason.length < 10) {
      showToast({ en: 'Enter a rejection reason of at least 10 characters.', ne: 'कम्तीमा १० अक्षरको अस्वीकार कारण लेख्नुहोस्।' })
      return
    }
    setNotices((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              reviewStatus: 'rejected',
              publicationStatus: 'unpublished',
              status: 'rejected',
              rejectionReason,
            }
          : item,
      ),
    )

    try {
      const idToken = await auth.currentUser?.getIdToken?.().catch(() => null)
      const result = await adminModerateNotice(idToken, id, 'reject', rejectionReason)
      if (result.ok) {
        showToast({ en: 'Notice rejected with feedback.', ne: 'सूचना अस्वीकृत गरियो।' })
      }
      await reloadNotices()
    } catch (error) {
      console.warn('[rejectNotice]', error)
      await reloadNotices()
    }
  }

  const archiveNotice = async (id) => {
    setNotices((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              publicationStatus: 'archived',
              status: 'archived',
            }
          : item,
      ),
    )

    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken || role !== 'admin') throw new Error('Authentication required')
      const result = await adminModerateNotice(idToken, 'archive', id)
      if (!result.ok) throw new Error(result.error || 'Could not archive notice')
      await reloadNotices()
    } catch (error) {
      reportAppError(error, '[archiveNotice]')
      await reloadNotices()
    }
  }

  const restoreNotice = async (id) => {
    setNotices((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              publicationStatus: 'unpublished',
              status: item.reviewStatus === 'approved' ? 'unpublished' : 'pending_review',
            }
          : item,
      ),
    )

    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken || role !== 'admin') throw new Error('Authentication required')
      const result = await adminModerateNotice(idToken, 'restore', id)
      if (!result.ok) throw new Error(result.error || 'Could not restore notice')
      await reloadNotices()
    } catch (error) {
      reportAppError(error, '[restoreNotice]')
      await reloadNotices()
    }
  }

  const unpublishNotice = async (id) => {
    setNotices((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              publicationStatus: 'unpublished',
              status: 'unpublished',
            }
          : item,
      ),
    )

    try {
      const idToken = await auth.currentUser?.getIdToken?.()
      if (!idToken || role !== 'admin') throw new Error('Authentication required')
      const result = await adminModerateNotice(idToken, 'unpublish', id)
      if (!result.ok) throw new Error(result.error || 'Could not unpublish notice')
      await reloadNotices()
    } catch (error) {
      reportAppError(error, '[unpublishNotice]')
      await reloadNotices()
    }
  }

  // Page Content Routing with strict role authorization
  const pendingRequestsCount = conversations.filter(
    (c) => c.requestStatus === 'pending' && (role === 'org' ? c.requesterRole !== 'org' : c.recipientName === memberNickname),
  ).length

  let pageContent
  if (page === 'home') {
    pageContent = (
      <Dashboard
        activeCaseworkersCount={team.filter((w) => w.active).length}
        associatedMembers={associatedMembers}
        associatedWomenCount={associatedMembers.length}
        currentUser={authUser}
        language={language}
        memberProfile={{
          nickname: memberNickname,
          avatarId: memberAvatarId,
          district: memberDistrict,
          interests: memberInterests,
          communityOptIn: memberCommunityOptIn,
          showDistrict: memberShowDistrict,
          showInterests: memberShowInterests,
          verifyingNgo: 'Asha Sathi Nepal',
          joinedDate: 'Nov 2026',
        }}
        nickname={memberNickname}
        notices={notices}
        onApproveNotice={approveNotice}
        onApproveOrg={approveOrganization}
        onArchiveNotice={archiveNotice}
        onArchiveOrg={archiveOrganization}
        onNavigate={navigate}
        onRejectNotice={rejectNotice}
        onRejectOrg={rejectOrganization}
        onRestoreNotice={restoreNotice}
        onUnpublishNotice={unpublishNotice}
        onUpdateMemberProfile={updateMemberProfile}
        organizations={organizations}
        pendingRequestsCount={pendingRequestsCount}
        publishedNoticesCount={
          notices.filter(
            (n) =>
              (n.publicationStatus === 'published' || (!n.publicationStatus && n.status === 'approved')) &&
              (n.reviewStatus === 'approved' || (!n.reviewStatus && n.status === 'approved')),
          ).length
        }
        role={role}
      />
    )
  } else if (page === 'cases') {
    if (role === 'member') {
      pageContent = (
        <MemberCaseView
          language={language}
          memberId={memberId}
          onNavigate={navigate}
        />
      )
    } else if (role === 'org') {
      pageContent = (
        <CasesPage
          activeOrgId={activeOrgId}
          language={language}
          onGenerateHandoverCode={handleIssueHandoverCode}
          team={team}
        />
      )
    }
  } else if (page === 'team' && role === 'org') {
    pageContent = (
      <TeamPage
        language={language}
        onAdd={addCaseworker}
        onToggle={toggleCaseworker}
        onUpdate={updateCaseworker}
        team={team}
      />
    )
  } else if (page === 'review' && role === 'admin') {
    const pendingNoticeCount = notices.filter((notice) => (
      (notice.reviewStatus === 'pending_review' || notice.reviewStatus === 'pending' || notice.status === 'under_review' || notice.publicationStatus === 'under_review') &&
      notice.publicationStatus !== 'archived' &&
      notice.status !== 'archived'
    )).length
    const pendingOrganizationCount = organizations.filter((organization) => (
      organization.status === 'pending' || organization.verificationStatus === 'pending'
    )).length

    pageContent = (
      <>
        <div className="notices-main-tabs" role="tablist">
          <button
            aria-selected={reviewQueueTab === 'notices'}
            className={`notice-tab-btn ${reviewQueueTab === 'notices' ? 'notice-tab-btn-active' : ''}`}
            onClick={() => setReviewQueueTab('notices')}
            role="tab"
            type="button"
          >
            <Icon name="campaign" size={18} />
            <span>Notices awaiting review</span>
            <span className="badge">{pendingNoticeCount}</span>
          </button>
          <button
            aria-selected={reviewQueueTab === 'organizations'}
            className={`notice-tab-btn ${reviewQueueTab === 'organizations' ? 'notice-tab-btn-active' : ''}`}
            onClick={() => setReviewQueueTab('organizations')}
            role="tab"
            type="button"
          >
            <Icon name="apartment" size={18} />
            <span>NGO applications awaiting verification</span>
            <span className="badge">{pendingOrganizationCount}</span>
          </button>
        </div>
        {reviewQueueTab === 'notices' ? (
          <NoticesPage
            error={noticesError}
            language={language}
            loading={noticesLoading}
            notices={notices}
            onApprove={approveNotice}
            onPublishNotice={publishNotice}
            onArchiveNotice={archiveNotice}
            onCreateNotice={createNotice}
            onDeleteNotice={deleteNotice}
            onReject={rejectNotice}
            onRestoreNotice={restoreNotice}
            onRetry={reloadNotices}
            onUnpublishNotice={unpublishNotice}
            onUpdateNotice={updateNotice}
            reviewQueueOnly
            role="admin"
          />
        ) : (
          <OrganizationsPage
            activeOrgId={activeOrgId}
            language={language}
            onApprove={approveOrganization}
            onArchive={archiveOrganization}
            onNavigate={navigate}
            onOpenAuth={openAuth}
            onRegister={registerOrganization}
            onReject={rejectOrganization}
            onUpdateOrganization={updateOrganization}
            organizations={organizations.filter((organization) => (
              organization.status === 'pending' || organization.verificationStatus === 'pending'
            ))}
            loading={organizationsLoading}
            error={organizationsError}
            onRetry={reloadOrganizations}
            role="admin"
          />
        )}
      </>
    )
  } else if (page === 'organizations') {
    pageContent = (
      <OrganizationsPage
        language={language}
        onApprove={approveOrganization}
        onArchive={archiveOrganization}
        onNavigate={navigate}
        onOpenAuth={openAuth}
        onRegister={registerOrganization}
        onReject={rejectOrganization}
        onRequestConversation={(org) => {
          sendConversationRequest({
            targetId: org.id,
            targetName: org.name,
            targetType: 'ngo',
            targetAvatar: org.logoUrl || IMAGE_PLACEHOLDERS.ngo,
            targetSubtitle: `${org.category || 'Support'} · ${org.location}`,
          })
        }}
        onUpdateOrganization={updateOrganization}
        organizations={organizations}
        activeOrgId={activeOrgId}
        role={role}
      />
    )
  } else if (page === 'notices') {
    pageContent = (
      <NoticesPage
        language={language}
        loading={noticesLoading}
        error={noticesError}
        notices={notices}
        onApprove={approveNotice}
        onPublishNotice={publishNotice}
        onArchiveNotice={archiveNotice}
        onCreateNotice={createNotice}
        onDeleteNotice={deleteNotice}
        onReject={rejectNotice}
        onRestoreNotice={restoreNotice}
        onRetry={reloadNotices}
        onSubmitForReview={submitNoticeForReview}
        onUnpublishNotice={unpublishNotice}
        onWithdrawNotice={withdrawNotice}
        onUpdateNotice={updateNotice}
        role={role}
      />
    )
  } else if (page === 'assistant' && role === 'member') {
    pageContent = (
      <SupportAssistant
        language={language}
        memberProfile={{
          nickname: memberNickname,
          avatarId: memberAvatarId,
          district: memberDistrict,
          interests: memberInterests,
          verifyingNgo: 'Asha Sathi Nepal',
        }}
        notices={notices}
        onNavigate={navigate}
        organizations={organizations}
      />
    )
  } else if (page === 'community' && role === 'member') {
    pageContent = (
      <CommunityPage
        communityError={communityError}
        communityLoading={communityLoading}
        currentMemberId={memberId}
        currentMemberNickname={memberNickname}
        language={language}
        members={communityMembers}
        onNavigate={navigate}
        onRefresh={loadCommunityDirectory}
        onRequestChat={({ id, nickname, avatarId, district }) => {
          const avatarSrc = getAvatarSrc(avatarId)
          sendConversationRequest({
            targetId: id,
            targetName: nickname,
            targetType: 'member',
            targetAvatar: avatarSrc,
            targetSubtitle: `Community Peer · ${district || 'Nepal'}`,
          })
        }}
        onUpdateOptIn={(optInValue) => {
          updateMemberProfile({ communityOptIn: optInValue })
        }}
        optedIn={memberCommunityOptIn}
      />
    )
  } else if (page === 'messages' && (role === 'org' || role === 'member')) {
    const currentUserName =
      role === 'org'
        ? organizations.find((o) => o.id === activeOrgId)?.name || 'Asha Sathi Nepal'
        : memberNickname

    pageContent = (
      <MessagesPage
        activeConversationId={activeConversationId}
        conversations={conversations}
        currentUserId={currentUserId}
        currentUserName={currentUserName}
        language={language}
        onAcceptRequest={acceptRequest}
        onBlock={blockConversation}
        onCancelRequest={cancelRequest}
        onDeclineRequest={declineRequest}
        onReport={reportConversation}
        onSelectConversation={setActiveConversationId}
        onSendMessage={sendChatMessage}
        onStartRequest={sendConversationRequest}
        onUnblock={unblockConversation}
        role={role}
      />
    )
  } else if (page === 'opportunities' && role === 'member') {
    pageContent = (
      <OpportunitiesPage
        language={language}
        onNavigate={navigate}
        role={role}
      />
    )
  } else if (page === 'profile' && role === 'member') {
    pageContent = (
      <PortalSettings
        language={language}
        onQuickExit={handleQuickExit}
        onSignOut={signOut}
        onUpdateProfile={updateMemberProfile}
        role="member"
        user={authUser}
        view="profile"
      />
    )
  } else if (page === 'privacy' && role === 'member') {
    pageContent = (
      <PortalSettings
        language={language}
        onQuickExit={handleQuickExit}
        onSignOut={signOut}
        onUpdateProfile={updateMemberProfile}
        role="member"
        user={authUser}
        view="privacy"
      />
    )
  } else if (page === 'members' && role === 'admin') {
    pageContent = (
      <AdminMembersDirectory
        language={language}
      />
    )
  } else if (page === 'activity' && role === 'admin') {
    pageContent = (
      <AdminActivityLog
        language={language}
      />
    )
  } else if (page === 'settings') {
    pageContent = (
      <PortalSettings
        language={language}
        onQuickExit={handleQuickExit}
        onSignOut={signOut}
        onUpdateProfile={updateMemberProfile}
        role={role}
        user={authUser}
        view="settings"
      />
    )
  } else {
    // Fallback for unpermitted routes
    pageContent = (
      <Dashboard
        activeCaseworkersCount={team.filter((w) => w.active).length}
        associatedWomenCount={associatedMembers.length}
        currentUser={authUser}
        language={language}
        nickname={memberNickname}
        notices={notices}
        onNavigate={navigate}
        organizations={organizations}
        pendingRequestsCount={pendingRequestsCount}
        publishedNoticesCount={
          notices.filter((n) => (n.source === 'ngo' || !n.source) && n.status === 'approved').length
        }
        role={role}
      />
    )
  }

  if (authLoading) {
    return (
      <main className="auth-loading-screen">
        <div className="auth-loading-mark">
          <Icon name="shield" size={28} />
        </div>
        <p>
          {tx(language, 'Restoring secure session…', 'सुरक्षित सत्र पुनःस्थापना हुँदैछ…')}
        </p>
      </main>
    )
  }

  if (quickExit) {
    return <QuickExitScreen language={language} onReturn={() => setQuickExit(false)} />
  }

  return (
    <ErrorBoundary>
      <Routes>
        <Route
          element={(
            <PublicLayout
              authenticated={Boolean(sessionRole)}
              avatarSrc={memberAvatarSrc}
              isOnline={isOnline}
              language={language}
              onLanguageChange={setLanguage}
              onQuickExit={handleQuickExit}
              onSignOut={signOut}
              userLabel={memberNickname || (role === 'org' ? 'Organization' : 'Admin')}
            />
          )}
        >
          <Route
            element={(
              <LandingPage
                language={language}
                notices={notices}
                organizations={organizations}
                organizationsLoading={organizationsLoading}
                organizationsError={organizationsError}
                noticesLoading={noticesLoading}
                noticesError={noticesError}
                onRetryOrganizations={reloadOrganizations}
                onRetryNotices={reloadNotices}
              />
            )}
            path="/"
          />
          <Route element={<AboutPage language={language} />} path="/about" />
          <Route element={<HowItWorksPage language={language} />} path="/how-it-works" />
          <Route
            element={(
              <PublicOrganizationsPage
                language={language}
                organizations={organizations}
                loading={organizationsLoading}
                error={organizationsError}
                onRetry={reloadOrganizations}
                role={role}
                onRequestConversation={(organization) => {
                  if (!sessionRole) {
                    routerNavigate(`/login?next=${encodeURIComponent(`/organizations/${organization.id}`)}`)
                    return
                  }
                  if (role === 'member') {
                    sendConversationRequest({
                      targetId: organization.id,
                      targetName: organization.name,
                      targetType: 'ngo',
                      targetAvatar: organization.logoUrl || IMAGE_PLACEHOLDERS.ngo,
                      targetSubtitle: `${organization.category || 'Support'} · ${organization.location}`,
                    })
                  }
                }}
                notices={notices}
                noticesLoading={noticesLoading}
                noticesError={noticesError}
                onRetryNotices={reloadNotices}
              />
            )}
            path="/organizations"
          />
          <Route
            element={(
              <PublicOrganizationRoute
                language={language}
                organizations={organizations}
                loading={organizationsLoading}
                error={organizationsError}
                onRetry={reloadOrganizations}
                role={role}
                onRequestConversation={(organization) => {
                  if (!sessionRole) {
                    routerNavigate(`/login?next=${encodeURIComponent(`/organizations/${organization.id}`)}`)
                    return
                  }
                  if (role === 'member') {
                    sendConversationRequest({
                      targetId: organization.id,
                      targetName: organization.name,
                      targetType: 'ngo',
                      targetAvatar: organization.logoUrl || IMAGE_PLACEHOLDERS.ngo,
                      targetSubtitle: `${organization.category || 'Support'} · ${organization.location}`,
                    })
                  }
                }}
                notices={notices}
                noticesLoading={noticesLoading}
                noticesError={noticesError}
                onRetryNotices={reloadNotices}
              />
            )}
            path="/organizations/:id"
          />
          <Route
            element={(
              <PublicNoticesPage
                language={language}
                loading={noticesLoading}
                error={noticesError}
                notices={notices}
                onRetry={reloadNotices}
              />
            )}
            path="/notices"
          />
          <Route
            element={(
              <PublicNoticesRoute
                language={language}
                loading={noticesLoading}
                error={noticesError}
                notices={notices}
                onRetry={reloadNotices}
                onCloseNotice={() => routerNavigate('/notices')}
                onOpenNotice={(id) => routerNavigate(`/notices/${id}`)}
                role={sessionRole || 'guest'}
              />
            )}
            path="/notices/:id"
          />
          <Route
            element={(
              <OpportunitiesPage
                language={language}
                onNavigate={(targetPath) => routerNavigate(targetPath.startsWith('/') ? targetPath : `/portal/${targetPath}`)}
                role={sessionRole || 'guest'}
              />
            )}
            path="/opportunities"
          />
          <Route
            element={(
              <DonatePage
                language={language}
                organizations={organizations}
                loading={organizationsLoading}
                error={organizationsError}
                onRetry={reloadOrganizations}
              />
            )}
            path="/donate"
          />
          <Route element={<ContactPage language={language} />} path="/contact" />
        </Route>

        <Route element={<AuthLayout language={language} onLanguageChange={setLanguage} />}>
          <Route element={<MemberLoginPage language={language} />} path="/login" />
          <Route element={<MemberRegisterPage language={language} />} path="/register" />
          <Route element={<NgoLoginPage language={language} />} path="/ngo/login" />
          <Route element={<NgoRegisterPage language={language} />} path="/ngo/register" />
          <Route element={<AdminLoginPage language={language} />} path="/admin/login" />
          <Route element={<AdminSetupPage language={language} />} path="/admin/setup" />
        </Route>

        <Route
          element={(
            <PortalLayout
              allowedPages={ALLOWED_PAGES_BY_ROLE}
              isOnline={isOnline}
              language={language}
              memberAvatarSrc={memberAvatarSrc}
              memberNickname={memberNickname}
              onLanguageChange={setLanguage}
              onNavigate={navigate}
              onQuickExit={handleQuickExit}
              onSignOut={signOut}
              role={sessionRole}
            >
              {pageContent}
            </PortalLayout>
          )}
          path="/portal/:page"
        />
        <Route element={<NotFound language={language} />} path="*" />
      </Routes>
    </ErrorBoundary>
  )
}
