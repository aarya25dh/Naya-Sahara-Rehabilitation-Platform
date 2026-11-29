import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AuthField,
  AuthFormError,
  AuthPasswordField,
  AuthSubmitButton,
  AuthTextLink,
  PasswordStrength,
} from '../components/auth/AuthControls.jsx'
import { emailError, memberPasswordError } from '../components/auth/AuthHelpers.js'
import { useAuth } from '../hooks/useAuth.js'
import { tx } from '../i18n.js'

export default function AdminSetupPage({ language }) {
  const { provisionAdmin } = useAuth()
  const navigate = useNavigate()
  const [setupKey, setSetupKey] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [touched, setTouched] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const keyError = touched.setupKey && !setupKey.trim()
    ? tx(language, 'Enter the master administrator authorization key.', 'मास्टर प्रशासक प्रमाणीकरण कुञ्जी राख्नुहोस्।')
    : ''
  const nameError = touched.name && !name.trim()
    ? tx(language, 'Enter administrator name.', 'प्रशासकको नाम राख्नुहोस्।')
    : ''
  const emailFieldError = touched.email ? emailError(email, language) : ''
  const passwordFieldError = touched.password ? memberPasswordError(password, language) : ''
  const confirmError = touched.confirmPassword && password !== confirmPassword
    ? tx(language, 'Passwords do not match.', 'पासवर्डहरू मिलेनन्।')
    : ''

  const submit = async (event) => {
    event.preventDefault()
    if (loading) return
    setTouched({ setupKey: true, name: true, email: true, password: true, confirmPassword: true })

    if (!setupKey.trim() || !name.trim() || emailError(email, language) || memberPasswordError(password, language) || password !== confirmPassword) {
      return
    }

    setError('')
    setLoading(true)
    try {
      const result = await provisionAdmin({
        setupKey: setupKey.trim(),
        name: name.trim(),
        email: email.trim(),
        password,
      })
      if (!result?.ok) {
        setError(result?.error || tx(language, 'Administrator setup failed. Verify authorization key.', 'प्रशासक खाता सिर्जना असफल भयो। कुञ्जी जाँच गर्नुहोस्।'))
      } else {
        navigate('/portal/home', { replace: true })
      }
    } catch (submitError) {
      setError(submitError.message || tx(language, 'Setup failed. Please try again.', 'सेटअप असफल भयो। पुनः प्रयास गर्नुहोस्।'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page-content">
      <h1>{tx(language, 'Controlled Administrator Setup', 'नियन्त्रित प्रशासक खाता सेटअप')}</h1>
      <p className="auth-page-intro">
        {tx(
          language,
          'Provision a new platform administrator account. Requires an authorized setup credential.',
          'नयाँ प्लेटफर्म प्रशासक खाता सिर्जना गर्नुहोस्। अधिकृत सेटअप कुञ्जी आवश्यक पर्दछ।'
        )}
      </p>
      <form className="auth-form-stack" onSubmit={submit}>
        <AuthField
          error={keyError}
          hint={tx(language, 'Enter the master authorization key (e.g. NS-ADMIN-SETUP-2026)', 'मास्टर प्रमाणीकरण कुञ्जी राख्नुहोस् (जस्तै NS-ADMIN-SETUP-2026)')}
          id="admin-setup-key"
          label={tx(language, 'Authorization Key', 'प्रमाणीकरण कुञ्जी')}
        >
          <input
            aria-describedby={keyError ? 'admin-setup-key-error' : 'admin-setup-key-hint'}
            aria-invalid={Boolean(keyError)}
            autoComplete="off"
            autoFocus
            className="input-control"
            id="admin-setup-key"
            name="setupKey"
            onBlur={() => setTouched((current) => ({ ...current, setupKey: true }))}
            onChange={(event) => { setSetupKey(event.target.value); setError('') }}
            placeholder="NS-ADMIN-SETUP-2026"
            required
            value={setupKey}
          />
        </AuthField>

        <AuthField error={nameError} id="admin-name" label={tx(language, 'Administrator Name', 'प्रशासकको नाम')}>
          <input
            aria-describedby={nameError ? 'admin-name-error' : undefined}
            aria-invalid={Boolean(nameError)}
            autoComplete="name"
            className="input-control"
            id="admin-name"
            name="name"
            onBlur={() => setTouched((current) => ({ ...current, name: true }))}
            onChange={(event) => { setName(event.target.value); setError('') }}
            placeholder="e.g. Platform Lead"
            required
            value={name}
          />
        </AuthField>

        <AuthField error={emailFieldError} id="admin-setup-email" label={tx(language, 'Email', 'इमेल')}>
          <input
            aria-describedby={emailFieldError ? 'admin-setup-email-error' : undefined}
            aria-invalid={Boolean(emailFieldError)}
            autoComplete="username"
            className="input-control"
            id="admin-setup-email"
            name="email"
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            onChange={(event) => { setEmail(event.target.value); setError('') }}
            required
            type="email"
            value={email}
          />
        </AuthField>

        <div>
          <AuthPasswordField
            autoComplete="new-password"
            error={passwordFieldError}
            hint={tx(language, 'Use 8 to 128 characters.', '८ देखि १२८ अक्षर प्रयोग गर्नुहोस्।')}
            id="admin-setup-password"
            label={tx(language, 'Password', 'पासवर्ड')}
            language={language}
            onBlur={() => setTouched((current) => ({ ...current, password: true }))}
            onChange={(event) => { setPassword(event.target.value); setError('') }}
            value={password}
          />
          <PasswordStrength language={language} password={password} />
        </div>

        <AuthPasswordField
          autoComplete="new-password"
          error={confirmError}
          id="admin-confirm-password"
          label={tx(language, 'Confirm password', 'पासवर्ड पुष्टि गर्नुहोस्')}
          language={language}
          onBlur={() => setTouched((current) => ({ ...current, confirmPassword: true }))}
          onChange={(event) => { setConfirmPassword(event.target.value); setError('') }}
          value={confirmPassword}
        />

        <AuthFormError message={error} />
        <AuthSubmitButton
          label={tx(language, 'Provision Administrator Account', 'प्रशासक खाता सिर्जना गर्नुहोस्')}
          loading={loading}
          loadingLabel={tx(language, 'Provisioning…', 'खाता सिर्जना हुँदैछ…')}
        />
      </form>

      <p className="auth-cross-link">
        {tx(language, 'Already have an admin account?', 'पहिले नै प्रशासक खाता छ?')} <AuthTextLink to="/admin/login">{tx(language, 'Admin sign in', 'प्रशासक लगइन')}</AuthTextLink>
      </p>
    </section>
  )
}
