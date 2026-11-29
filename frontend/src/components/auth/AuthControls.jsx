import { useState } from 'react'
import { Link } from 'react-router-dom'
import { tx } from '../../i18n.js'

export function AuthField({ id, label, error, hint, children }) {
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <p className="auth-field-hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="auth-field-error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  )
}

export function AuthPasswordField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  autoComplete = 'new-password',
  autoFocus = false,
  language,
}) {
  const [visible, setVisible] = useState(false)

  return (
    <AuthField error={error} hint={hint} id={id} label={label}>
      <div className="auth-password-wrap">
        <input
          aria-describedby={[hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined}
          aria-invalid={Boolean(error)}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          className="input-control"
          id={id}
          name={id}
          onBlur={onBlur}
          onChange={onChange}
          required
          type={visible ? 'text' : 'password'}
          value={value}
        />
        <button
          aria-label={visible
            ? tx(language, 'Hide password', 'पासवर्ड लुकाउनुहोस्')
            : tx(language, 'Show password', 'पासवर्ड देखाउनुहोस्')}
          className="auth-password-toggle"
          onClick={() => setVisible((current) => !current)}
          type="button"
        >
          {visible
            ? tx(language, 'Hide', 'लुकाउनुहोस्')
            : tx(language, 'Show', 'देखाउनुहोस्')}
        </button>
      </div>
    </AuthField>
  )
}

export function AuthSubmitButton({ loading, label, loadingLabel }) {
  return (
    <button className="button button-primary auth-submit" disabled={loading} type="submit">
      {loading && <span aria-hidden="true" className="auth-spinner" />}
      <span>{loading ? loadingLabel : label}</span>
    </button>
  )
}

export function AuthFormError({ message }) {
  return message ? <p className="auth-form-error" role="alert">{message}</p> : null
}

export function AuthTextLink({ children, to, onClick }) {
  return (
    <Link
      className="auth-text-link"
      onClick={onClick}
      onMouseDown={(e) => {
        // Prevent form input blur from eating the click event
        e.preventDefault()
      }}
      to={to}
    >
      {children}
    </Link>
  )
}

export function PasswordStrength({ password, language }) {
  if (!password) return null
  const score = [
    password.length >= 8,
    password.length >= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password) || /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length
  const strength = score <= 1 ? 'weak' : score <= 2 ? 'fair' : 'strong'
  const label = {
    weak: tx(language, 'Strength: getting started', 'बल: सुरु हुँदैछ'),
    fair: tx(language, 'Strength: fair', 'बल: ठीक'),
    strong: tx(language, 'Strength: strong', 'बल: बलियो'),
  }[strength]
  return (
    <div aria-label={label} className={`auth-password-strength auth-strength-${strength}`} role="meter" aria-valuemax="4" aria-valuemin="0" aria-valuenow={score}>
      <span />
      <span />
      <span />
      <span />
      <p>{label}</p>
    </div>
  )
}
