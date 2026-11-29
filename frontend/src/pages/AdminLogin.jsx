import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthField, AuthFormError, AuthPasswordField, AuthSubmitButton, AuthTextLink } from '../components/auth/AuthControls.jsx'
import { emailError, friendlyAuthError, getNextPath } from '../components/auth/AuthHelpers.js'
import { useAuth } from '../hooks/useAuth.js'
import { tx } from '../i18n.js'

export default function AdminLoginPage({ language }) {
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
        setError(friendlyAuthError(result?.error, language, 'admin-login'))
      } else if (result.user?.role !== 'platform_admin') {
        await logout()
        setError(tx(language, 'This account does not have admin access.', 'यो खातालाई प्रशासक पहुँच छैन।'))
      } else {
        navigate(getNextPath(location.search), { replace: true })
      }
    } catch (submitError) {
      setError(friendlyAuthError(submitError, language, 'admin-login'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page-content">
      <h1>{tx(language, 'Platform Administrator', 'प्लेटफर्म प्रशासक लगइन')}</h1>
      <p className="auth-page-intro">{tx(language, 'Sign in to access platform review, verification, and audit logs.', 'समीक्षा, प्रमाणीकरण र अडिट लगहरू पहुँच गर्न लगइन गर्नुहोस्।')}</p>
      <form className="auth-form-stack" onSubmit={submit}>
        <AuthField error={emailFieldError} id="admin-email" label={tx(language, 'Email', 'इमेल')}>
          <input
            aria-describedby={emailFieldError ? 'admin-email-error' : undefined}
            aria-invalid={Boolean(emailFieldError)}
            autoComplete="username"
            autoFocus
            className="input-control"
            id="admin-email"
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
          id="admin-password"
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
      <p className="auth-cross-link" style={{ marginTop: '1rem', borderTop: '1px solid var(--line)', paddingTop: '0.75rem' }}>
        {tx(language, 'Need to provision a new administrator?', 'नयाँ प्रशासक खाता स्थापना गर्नुपर्नेछ?')} <AuthTextLink to="/admin/setup">{tx(language, 'Controlled setup', 'नियन्त्रित सेटअप')}</AuthTextLink>
      </p>
    </section>
  )
}
