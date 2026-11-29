import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { tx } from '../i18n.js'
import {
  AuthField,
  AuthFormError,
  AuthPasswordField,
  AuthSubmitButton,
  AuthTextLink,
} from '../components/auth/AuthControls.jsx'
import { friendlyAuthError, getNextPath } from '../components/auth/AuthHelpers.js'

export default function MemberLoginPage({ language }) {
  const { loginMember } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [nickname, setNickname] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const nicknameError = touched.nickname && !nickname.trim()
    ? tx(language, 'Enter your nickname.', 'आफ्नो उपनाम राख्नुहोस्।')
    : ''
  const passwordError = touched.password && !password
    ? tx(language, 'Enter your password.', 'आफ्नो पासवर्ड राख्नुहोस्।')
    : ''

  const submit = async (event) => {
    event.preventDefault()
    if (loading) return
    setTouched({ nickname: true, password: true })
    if (!nickname.trim() || !password) return

    setError('')
    setLoading(true)
    try {
      const result = await loginMember({ nickname: nickname.trim(), password })
      if (result?.ok) {
        navigate(getNextPath(location.search), { replace: true })
      } else {
        setError(friendlyAuthError(result?.error, language))
      }
    } catch (submitError) {
      setError(friendlyAuthError(submitError, language))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page-content">
      <h1>{tx(language, 'Member sign in', 'सदस्य लगइन')}</h1>
      <p className="auth-page-intro">{tx(language, 'Sign in with your nickname and password.', 'आफ्नो उपनाम र पासवर्डबाट लगइन गर्नुहोस्।')}</p>
      <form className="auth-form-stack" onSubmit={submit}>
        <AuthField error={nicknameError} id="member-nickname" label={tx(language, 'Nickname', 'उपनाम')}>
          <input
            aria-describedby={nicknameError ? 'member-nickname-error' : undefined}
            aria-invalid={Boolean(nicknameError)}
            autoComplete="username"
            autoFocus
            className="input-control"
            id="member-nickname"
            maxLength={24}
            name="nickname"
            onBlur={() => setTouched((current) => current.nickname ? current : ({ ...current, nickname: true }))}
            onChange={(event) => { setNickname(event.target.value); setError('') }}
            required
            value={nickname}
          />
        </AuthField>
        <AuthPasswordField
          autoComplete="current-password"
          error={passwordError}
          id="member-password"
          label={tx(language, 'Password', 'पासवर्ड')}
          language={language}
          onBlur={() => setTouched((current) => current.password ? current : ({ ...current, password: true }))}
          onChange={(event) => { setPassword(event.target.value); setError('') }}
          value={password}
        />
        <AuthFormError message={error} />
        <AuthSubmitButton
          label={tx(language, 'Sign in', 'लगइन गर्नुहोस्')}
          loading={loading}
          loadingLabel={tx(language, 'Signing in…', 'लगइन हुँदैछ…')}
        />
      </form>
      <p className="auth-form-note">
        {tx(language, 'Lost access? Contact your NGO.', 'पहुँच हराउनुभयो? आफ्नो संस्थालाई सम्पर्क गर्नुहोस्।')}
      </p>
      <p className="auth-cross-link">
        {tx(language, 'New here?', 'नयाँ हुनुहुन्छ?')} <AuthTextLink to="/register">{tx(language, 'Register as a woman', 'महिला सदस्य दर्ता')}</AuthTextLink>
      </p>
      <p className="auth-cross-link" style={{ marginTop: '0.5rem', borderTop: '1px solid var(--line)', paddingTop: '0.75rem' }}>
        {tx(language, 'Are you working with an NGO?', 'के तपाईं संस्थामा कार्यरत हुनुहुन्छ?')} <AuthTextLink to="/ngo/login">{tx(language, 'Login as an NGO', 'संस्थाका रूपमा लगइन गर्नुहोस्')}</AuthTextLink>
      </p>
      <p className="auth-cross-link" style={{ marginTop: '0.5rem' }}>
        {tx(language, 'Registering an organisation?', 'संस्था दर्ता गर्न चाहनुहुन्छ?')} <AuthTextLink to="/ngo/register">{tx(language, 'Register an organisation', 'संस्था दर्ताका लागि आवेदन')}</AuthTextLink>
      </p>
      <p className="auth-cross-link" style={{ marginTop: '0.5rem' }}>
        <AuthTextLink to="/admin/login">{tx(language, 'Platform administrator login', 'प्लेटफर्म प्रशासक लगइन')}</AuthTextLink>
      </p>
    </section>
  )
}
