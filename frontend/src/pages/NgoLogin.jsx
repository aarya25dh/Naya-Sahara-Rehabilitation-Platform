import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthField, AuthFormError, AuthPasswordField, AuthSubmitButton, AuthTextLink } from '../components/auth/AuthControls.jsx'
import { emailError, friendlyAuthError, getNextPath } from '../components/auth/AuthHelpers.js'
import { useAuth } from '../hooks/useAuth.js'
import { tx } from '../i18n.js'

export default function NgoLoginPage({ language }) {
  const { loginStaff, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const emailFieldError = touched.email ? emailError(email, language) : ''
  const passwordFieldError = touched.password && !password
    ? tx(language, 'Enter your password.', 'आफ्नो पासवर्ड राख्नुहोस्।')
    : ''

  const submit = async (event) => {
    event.preventDefault()
    if (loading) return
    setTouched({ email: true, password: true })
    if (emailError(email, language) || !password) return

    setError('')
    setLoading(true)
    try {
      const result = await loginStaff({ email: email.trim(), password })
      if (!result?.ok) {
        setError(friendlyAuthError(result?.error, language, 'ngo-login'))
      } else if (result.user?.role !== 'ngo_admin') {
        await logout()
        setError(tx(language, 'This account does not have NGO access.', 'यो खातालाई संस्था पहुँच छैन।'))
      } else {
        navigate(getNextPath(location.search), { replace: true })
      }
    } catch (submitError) {
      setError(friendlyAuthError(submitError, language, 'ngo-login'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page-content">
      <h1>{tx(language, 'NGO staff sign in', 'संस्था कर्मचारी लगइन')}</h1>
      <p className="auth-page-intro">{tx(language, 'Use the email and password for your approved organization account.', 'स्वीकृत संस्था खाताको इमेल र पासवर्ड प्रयोग गर्नुहोस्।')}</p>
      <form className="auth-form-stack" onSubmit={submit}>
        <AuthField error={emailFieldError} id="ngo-email" label={tx(language, 'Email', 'इमेल')}>
          <input
            aria-describedby={emailFieldError ? 'ngo-email-error' : undefined}
            aria-invalid={Boolean(emailFieldError)}
            autoComplete="username"
            autoFocus
            className="input-control"
            id="ngo-email"
            name="email"
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            onChange={(event) => { setEmail(event.target.value); setError('') }}
            required
            type="email"
            value={email}
          />
        </AuthField>
        <AuthPasswordField
          autoComplete="current-password"
          error={passwordFieldError}
          id="ngo-password"
          label={tx(language, 'Password', 'पासवर्ड')}
          language={language}
          onBlur={() => setTouched((current) => ({ ...current, password: true }))}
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
      <p className="auth-cross-link">
        {tx(language, 'Is your organization new?', 'तपाईंको संस्था नयाँ हो?')} <AuthTextLink to="/ngo/register">{tx(language, 'Register your organisation', 'दर्ताका लागि आवेदन दिनुहोस्')}</AuthTextLink>
      </p>
      <p className="auth-cross-link" style={{ marginTop: '0.5rem', borderTop: '1px solid var(--line)', paddingTop: '0.75rem' }}>
        {tx(language, 'Are you a community member?', 'के तपाईं समुदायको सदस्य हुनुहुन्छ?')} <AuthTextLink to="/login">{tx(language, 'Member sign in', 'सदस्य लगइन')}</AuthTextLink>
      </p>
    </section>
  )
}
