import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SlotImage from '../components/SlotImage.jsx'
import {
  AuthField,
  AuthFormError,
  AuthPasswordField,
  AuthSubmitButton,
  AuthTextLink,
  PasswordStrength,
} from '../components/auth/AuthControls.jsx'
import { friendlyAuthError, HANDOVER_CODE_PATTERN, memberNicknameError, memberPasswordError } from '../components/auth/AuthHelpers.js'
import { MEMBER_AVATAR_OPTIONS } from '../config/images.js'
import { useAuth } from '../hooks/useAuth.js'
import { tx } from '../i18n.js'

export default function MemberRegisterPage({ language }) {
  const { registerMember } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [code, setCode] = useState('')
  const [nickname, setNickname] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [avatarId, setAvatarId] = useState(MEMBER_AVATAR_OPTIONS[0].id)
  const [touched, setTouched] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const codeError = touched.code && !HANDOVER_CODE_PATTERN.test(code.trim())
    ? tx(language, 'Enter the code in the format NS-XXXXXX.', 'NS-XXXXXX ढाँचामा कोड राख्नुहोस्।')
    : ''
  const nicknameError = touched.nickname ? memberNicknameError(nickname, language) : ''
  const passwordError = touched.password ? memberPasswordError(password, language) : ''
  const confirmError = touched.confirmPassword && password !== confirmPassword
    ? tx(language, 'Passwords do not match.', 'पासवर्डहरू मिलेनन्।')
    : ''

  const next = (event) => {
    event.preventDefault()
    if (step === 1) {
      setTouched((current) => ({ ...current, code: true }))
      if (!HANDOVER_CODE_PATTERN.test(code.trim())) return
      setStep(2)
    } else if (step === 2) {
      setTouched((current) => ({ ...current, nickname: true, password: true, confirmPassword: true }))
      if (memberNicknameError(nickname, language) || memberPasswordError(password, language) || password !== confirmPassword) return
      setStep(3)
    }
  }

  const submit = async (event) => {
    event.preventDefault()
    if (loading) return
    if (step < 3) {
      next(event)
      return
    }
    setError('')
    setLoading(true)
    try {
      const result = await registerMember({
        code: code.trim().toUpperCase(),
        nickname: nickname.trim(),
        password,
        avatarId,
      })
      if (result?.ok) {
        navigate('/portal/home', { replace: true })
      } else {
        setError(friendlyAuthError(result?.error, language, 'register'))
      }
    } catch (submitError) {
      setError(friendlyAuthError(submitError, language, 'register'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page-content">
      <h1>{tx(language, 'Create a member account', 'सदस्य खाता बनाउनुहोस्')}</h1>
      <p className="auth-page-intro">{tx(language, 'Use the one-time handover code given to you by your NGO.', 'आफ्नो संस्थाले दिएको एकपटक प्रयोग हुने हस्तान्तरण कोड प्रयोग गर्नुहोस्।')}</p>
      <ol aria-label={tx(language, 'Registration progress', 'दर्ताको प्रगति')} className="auth-progress">
        {[1, 2, 3].map((number) => (
          <li aria-current={step === number ? 'step' : undefined} className={step >= number ? 'auth-progress-active' : ''} key={number}>
            <span>{number}</span>
            <span>{[
              tx(language, 'Code', 'कोड'),
              tx(language, 'Account', 'खाता'),
              tx(language, 'Avatar', 'अवतार'),
            ][number - 1]}</span>
          </li>
        ))}
      </ol>
      {step === 1 && (
        <form className="auth-form-stack" onSubmit={next}>
          <AuthField
            error={codeError}
            hint={tx(language, 'Single-use and valid for 72 hours after it is issued.', 'कोड एकपटक मात्र प्रयोग गर्न मिल्छ र जारी भएको ७२ घण्टासम्म मान्य हुन्छ।')}
            id="handover-code"
            label={tx(language, 'Handover code', 'हस्तान्तरण कोड')}
          >
            <input
              aria-describedby={codeError ? 'handover-code-error' : 'handover-code-hint'}
              aria-invalid={Boolean(codeError)}
              autoComplete="one-time-code"
              autoFocus
              className="input-control auth-code-input"
              id="handover-code"
              name="handoverCode"
              onBlur={() => setTouched((current) => ({ ...current, code: true }))}
              onChange={(event) => { setCode(event.target.value.toUpperCase()); setError('') }}
              placeholder="NS-7K9B2M"
              required
              value={code}
            />
          </AuthField>
          <AuthFormError message={error} />
          <div className="auth-form-actions">
            <button className="button button-primary auth-submit" type="submit">{tx(language, 'Next', 'अर्को')}</button>
          </div>
        </form>
      )}
      {step === 2 && (
        <form className="auth-form-stack" onSubmit={next}>
          <AuthField error={nicknameError} id="register-nickname" label={tx(language, 'Choose a nickname', 'उपनाम छान्नुहोस्')}>
            <input
              aria-describedby={nicknameError ? 'register-nickname-error' : undefined}
              aria-invalid={Boolean(nicknameError)}
              autoComplete="username"
              autoFocus
              className="input-control"
              id="register-nickname"
              maxLength={24}
              name="nickname"
              onBlur={() => setTouched((current) => ({ ...current, nickname: true }))}
              onChange={(event) => { setNickname(event.target.value); setError('') }}
              required
              value={nickname}
            />
          </AuthField>
          <div>
            <AuthPasswordField
              error={passwordError}
              hint={tx(language, 'Use 8 to 128 characters.', '८ देखि १२८ अक्षर प्रयोग गर्नुहोस्।')}
              id="register-password"
              label={tx(language, 'Create a password', 'पासवर्ड बनाउनुहोस्')}
              language={language}
              onBlur={() => setTouched((current) => ({ ...current, password: true }))}
              onChange={(event) => { setPassword(event.target.value); setError('') }}
              value={password}
            />
            <PasswordStrength language={language} password={password} />
          </div>
          <AuthPasswordField
            error={confirmError}
            id="confirm-password"
            label={tx(language, 'Confirm password', 'पासवर्ड पुष्टि गर्नुहोस्')}
            language={language}
            onBlur={() => setTouched((current) => ({ ...current, confirmPassword: true }))}
            onChange={(event) => { setConfirmPassword(event.target.value); setError('') }}
            value={confirmPassword}
          />
          <div className="auth-password-rules">
            <span className={password.length >= 8 && password.length <= 128 ? 'auth-rule-met' : ''}>
              {tx(language, '8 to 128 characters', '८ देखि १२८ अक्षर')}
            </span>
            <span className={/^[a-z0-9_-]+$/i.test(nickname.trim()) && nickname.trim().length >= 2 && nickname.trim().length <= 24 ? 'auth-rule-met' : ''}>
              {tx(language, 'Nickname: 2 to 24 letters, numbers, _ or -', 'उपनाम: २ देखि २४ अक्षर, अंक, _ वा -')}
            </span>
          </div>
          <AuthFormError message={error} />
          <div className="auth-form-actions">
            <button className="button button-secondary" onClick={() => setStep(1)} type="button">{tx(language, 'Back', 'पछाडि')}</button>
            <button className="button button-primary auth-submit" type="submit">{tx(language, 'Next', 'अर्को')}</button>
          </div>
        </form>
      )}
      {step === 3 && (
        <form className="auth-form-stack" onSubmit={submit}>
          <fieldset className="auth-avatar-fieldset">
            <legend>{tx(language, 'Choose an avatar', 'अवतार छान्नुहोस्')}</legend>
            <div className="auth-avatar-grid">
              {MEMBER_AVATAR_OPTIONS.map((avatar) => (
                <button
                  aria-pressed={avatarId === avatar.id}
                  className={`auth-avatar-option ${avatarId === avatar.id ? 'auth-avatar-selected' : ''}`}
                  key={avatar.id}
                  onClick={() => setAvatarId(avatar.id)}
                  type="button"
                >
                  <SlotImage alt="" fit="contain" ratio="1 / 1" src={avatar.src} />
                  <span>{avatar.label}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <AuthFormError message={error} />
          <div className="auth-form-actions">
            <button className="button button-secondary" onClick={() => setStep(2)} type="button">{tx(language, 'Back', 'पछाडि')}</button>
            <AuthSubmitButton
              label={tx(language, 'Create account', 'खाता बनाउनुहोस्')}
              loading={loading}
              loadingLabel={tx(language, 'Creating account…', 'खाता बनाउँदैछ…')}
            />
          </div>
        </form>
      )}
      <p className="auth-cross-link">
        {tx(language, 'Already have an account?', 'पहिले नै खाता छ?')} <AuthTextLink to="/login">{tx(language, 'Sign in', 'लगइन गर्नुहोस्')}</AuthTextLink>
      </p>
      <p className="auth-cross-link" style={{ marginTop: '0.5rem', borderTop: '1px solid var(--line)', paddingTop: '0.75rem' }}>
        {tx(language, 'Representing an organization?', 'के तपाईं संस्थाको प्रतिनिधित्व गर्नुहुन्छ?')} <AuthTextLink to="/ngo/register">{tx(language, 'Register your organisation', 'आफ्नो संस्था दर्ता गर्नुहोस्')}</AuthTextLink>
      </p>
    </section>
  )
}
