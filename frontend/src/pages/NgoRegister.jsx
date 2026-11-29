import { useState } from 'react'
import { AuthField, AuthFormError, AuthPasswordField, AuthSubmitButton, AuthTextLink } from '../components/auth/AuthControls.jsx'
import { emailError, friendlyAuthError, memberPasswordError, requiredError } from '../components/auth/AuthHelpers.js'
import { submitOrganizationApplication } from '../services/organizationService.js'
import { tx } from '../i18n.js'

const ORGANIZATION_TYPES = [
  'Skills & Reintegration',
  'Employment & Peer Support',
  'Wellbeing & Referrals',
]
const SERVICE_CATEGORIES = ['Training', 'Job', 'Aid', 'Workshop', 'Education', 'Rehabilitation']

export default function NgoRegisterPage({ language }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    organizationName: '',
    organizationType: '',
    districts: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    password: '',
  })
  const [services, setServices] = useState([])
  const [touched, setTouched] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }
  const mark = (key) => setTouched((current) => ({ ...current, [key]: true }))
  const validateField = (key) => {
    if (key === 'organizationName') return form.organizationName.trim().length < 2
      ? tx(language, 'Enter an organization name.', 'संस्थाको नाम राख्नुहोस्।')
      : ''
    if (key === 'organizationType') return requiredError(form.organizationType, language, 'Choose an organization type.', 'संस्थाको प्रकार छान्नुहोस्।')
    if (key === 'districts') return form.districts.trim().length < 2
      ? tx(language, 'Enter at least one district served.', 'सेवा दिने कम्तीमा एउटा जिल्ला राख्नुहोस्।')
      : ''
    if (key === 'contactName') return form.contactName.trim().length < 2
      ? tx(language, 'Enter the contact person’s name.', 'सम्पर्क व्यक्तिको नाम राख्नुहोस्।')
      : ''
    if (key === 'contactEmail') return emailError(form.contactEmail, language)
    if (key === 'contactPhone') return requiredError(form.contactPhone, language, 'Enter a contact phone number.', 'सम्पर्क फोन नम्बर राख्नुहोस्।')
    if (key === 'password') return memberPasswordError(form.password, language)
    if (key === 'services') return services.length === 0
      ? tx(language, 'Choose at least one service.', 'कम्तीमा एउटा सेवा छान्नुहोस्।')
      : ''
    return ''
  }
  const fieldError = (key) => (touched[key] ? validateField(key) : '')

  const nextStep = (event) => {
    event.preventDefault()
    if (step === 1) {
      const keys = ['organizationName', 'organizationType', 'districts']
      setTouched((current) => ({ ...current, ...Object.fromEntries(keys.map((key) => [key, true])) }))
      if (keys.some((key) => validateField(key))) return
    } else if (step === 2) {
      const keys = ['contactName', 'contactEmail', 'contactPhone', 'password']
      setTouched((current) => ({ ...current, ...Object.fromEntries(keys.map((key) => [key, true])) }))
      if (keys.some((key) => validateField(key))) return
    } else if (step === 3) {
      mark('services')
      if (validateField('services')) return
    }
    setStep((current) => Math.min(current + 1, 4))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (loading) return
    if (step < 4) {
      nextStep(event)
      return
    }
    setLoading(true)
    setError('')
    try {
      const result = await submitOrganizationApplication({
        name: form.organizationName.trim(),
        location: form.districts.trim(),
        category: form.organizationType,
        focus: `Services offered: ${services.join(', ')}`,
        contactPhone: form.contactPhone.trim(),
        contactEmail: form.contactEmail.trim(),
        applicantName: form.contactName.trim(),
        applicantPassword: form.password,
      })
      if (!result?.ok) {
        setError(friendlyAuthError(result?.error, language, 'application'))
      } else {
        setSubmitted(true)
      }
    } catch (submitError) {
      setError(friendlyAuthError(submitError, language, 'application'))
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <section aria-live="polite" className="auth-page-content auth-application-success">
        <div aria-hidden="true" className="auth-success-mark">✓</div>
        <h1>{tx(language, 'Application received, pending verification', 'आवेदन प्राप्त भयो, स्वीकृतिको प्रतीक्षामा')}</h1>
        <p>{tx(language, 'A Platform Admin will review your organization’s public information. Staff access is available after approval.', 'प्लेटफर्म प्रशासकले तपाईंको संस्थाको सार्वजनिक जानकारी समीक्षा गर्नेछन्। स्वीकृतिपछि मात्र कर्मचारी पहुँच उपलब्ध हुनेछ।')}</p>
        <p className="auth-cross-link">
          {tx(language, 'Already approved?', 'पहिले नै स्वीकृत भयो?')} <AuthTextLink to="/ngo/login">{tx(language, 'Sign in', 'लगइन गर्नुहोस्')}</AuthTextLink>
        </p>
      </section>
    )
  }

  return (
    <section className="auth-page-content">
      <h1>{tx(language, 'Register an NGO', 'गैरसरकारी संस्था दर्ता')}</h1>
      <p className="auth-page-intro">{tx(language, 'Apply with public organization and contact details for review.', 'समीक्षाका लागि संस्थाको सार्वजनिक र सम्पर्क विवरणसहित आवेदन दिनुहोस्।')}</p>
      <ol aria-label={tx(language, 'Application progress', 'आवेदनको प्रगति')} className="auth-progress auth-progress-four">
        {[1, 2, 3, 4].map((number) => (
          <li aria-current={step === number ? 'step' : undefined} className={step >= number ? 'auth-progress-active' : ''} key={number}>
            <span>{number}</span>
            <span>{[
              tx(language, 'Organization', 'संस्था'),
              tx(language, 'Contact', 'सम्पर्क'),
              tx(language, 'Services', 'सेवा'),
              tx(language, 'Review', 'समीक्षा'),
            ][number - 1]}</span>
          </li>
        ))}
      </ol>
      <form className="auth-form-stack" onSubmit={step === 4 ? submit : nextStep}>
        {step === 1 && (
          <>
            <AuthField error={fieldError('organizationName')} id="ngo-org-name" label={tx(language, 'Organization name', 'संस्थाको नाम')}>
              <input autoComplete="organization" autoFocus className="input-control" id="ngo-org-name" name="organizationName" onBlur={() => mark('organizationName')} onChange={(event) => update('organizationName', event.target.value)} required value={form.organizationName} />
            </AuthField>
            <AuthField error={fieldError('organizationType')} id="ngo-org-type" label={tx(language, 'Organization type', 'संस्थाको प्रकार')}>
              <select className="input-control" id="ngo-org-type" name="organizationType" onBlur={() => mark('organizationType')} onChange={(event) => update('organizationType', event.target.value)} required value={form.organizationType}>
                <option value="">{tx(language, 'Select a type', 'प्रकार छान्नुहोस्')}</option>
                {ORGANIZATION_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </AuthField>
            <AuthField error={fieldError('districts')} hint={tx(language, 'Separate districts with commas.', 'जिल्लाहरूलाई अल्पविरामले छुट्याउनुहोस्।')} id="ngo-districts" label={tx(language, 'Districts served', 'सेवा दिने जिल्लाहरू')}>
              <input autoComplete="address-level2" className="input-control" id="ngo-districts" name="districts" onBlur={() => mark('districts')} onChange={(event) => update('districts', event.target.value)} placeholder="Kathmandu, Lalitpur" required value={form.districts} />
            </AuthField>
          </>
        )}
        {step === 2 && (
          <>
            <AuthField error={fieldError('contactName')} id="ngo-contact-name" label={tx(language, 'Contact person', 'सम्पर्क व्यक्ति')}>
              <input autoComplete="name" autoFocus className="input-control" id="ngo-contact-name" name="contactName" onBlur={() => mark('contactName')} onChange={(event) => update('contactName', event.target.value)} required value={form.contactName} />
            </AuthField>
            <AuthField error={fieldError('contactEmail')} id="ngo-contact-email" label={tx(language, 'Email', 'इमेल')}>
              <input autoComplete="email" className="input-control" id="ngo-contact-email" name="email" onBlur={() => mark('contactEmail')} onChange={(event) => update('contactEmail', event.target.value)} required type="email" value={form.contactEmail} />
            </AuthField>
            <AuthField error={fieldError('contactPhone')} id="ngo-contact-phone" label={tx(language, 'Phone', 'फोन')}>
              <input autoComplete="tel" className="input-control" id="ngo-contact-phone" name="phone" onBlur={() => mark('contactPhone')} onChange={(event) => update('contactPhone', event.target.value)} required type="tel" value={form.contactPhone} />
            </AuthField>
            <AuthPasswordField
              autoComplete="new-password"
              error={fieldError('password')}
              hint={tx(language, 'Use 8 to 128 characters.', '८ देखि १२८ अक्षर प्रयोग गर्नुहोस्।')}
              id="ngo-password"
              label={tx(language, 'Create password', 'पासवर्ड बनाउनुहोस्')}
              language={language}
              onBlur={() => mark('password')}
              onChange={(event) => update('password', event.target.value)}
              value={form.password}
            />
          </>
        )}
        {step === 3 && (
          <fieldset className="auth-service-fieldset">
            <legend>{tx(language, 'Services offered', 'प्रदान गरिने सेवाहरू')}</legend>
            <div className="auth-service-options">
              {SERVICE_CATEGORIES.map((category) => (
                <label key={category}>
                  <input
                    checked={services.includes(category)}
                    onBlur={() => mark('services')}
                    onChange={(event) => setServices((current) => event.target.checked
                      ? [...current, category]
                      : current.filter((item) => item !== category))}
                    type="checkbox"
                    value={category}
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
            {fieldError('services') && <p className="auth-field-error" role="alert">{fieldError('services')}</p>}
          </fieldset>
        )}
        {step === 4 && (
          <div className="auth-application-review">
            <h2>{tx(language, 'Review application details', 'आवेदन विवरण समीक्षा गर्नुहोस्')}</h2>
            <dl>
              <div><dt>{tx(language, 'Organization', 'संस्था')}</dt><dd>{form.organizationName}</dd></div>
              <div><dt>{tx(language, 'Type', 'प्रकार')}</dt><dd>{form.organizationType}</dd></div>
              <div><dt>{tx(language, 'Districts served', 'सेवा दिने जिल्लाहरू')}</dt><dd>{form.districts}</dd></div>
              <div><dt>{tx(language, 'Contact person', 'सम्पर्क व्यक्ति')}</dt><dd>{form.contactName}</dd></div>
              <div><dt>{tx(language, 'Email', 'इमेल')}</dt><dd>{form.contactEmail}</dd></div>
              <div><dt>{tx(language, 'Phone', 'फोन')}</dt><dd>{form.contactPhone}</dd></div>
              <div><dt>{tx(language, 'Services', 'सेवाहरू')}</dt><dd>{services.join(', ')}</dd></div>
            </dl>
          </div>
        )}
        <AuthFormError message={error} />
        <div className="auth-form-actions">
          {step > 1 && <button className="button button-secondary" onClick={() => setStep((current) => current - 1)} type="button">{tx(language, 'Back', 'पछाडि')}</button>}
          {step < 4 ? (
            <button className="button button-primary auth-submit" type="submit">{tx(language, 'Next', 'अर्को')}</button>
          ) : (
            <AuthSubmitButton
              label={tx(language, 'Submit application', 'आवेदन पठाउनुहोस्')}
              loading={loading}
              loadingLabel={tx(language, 'Submitting…', 'पठाउँदैछ…')}
            />
          )}
        </div>
      </form>
      <p className="auth-cross-link">
        {tx(language, 'Already registered?', 'पहिले नै दर्ता गर्नुभयो?')} <AuthTextLink to="/ngo/login">{tx(language, 'Sign in', 'लगइन गर्नुहोस्')}</AuthTextLink>
      </p>
    </section>
  )
}
