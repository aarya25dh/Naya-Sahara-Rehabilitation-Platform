import { useState } from 'react'
import { AssetImage, Button, Card, Field, Icon, PageHeader } from './ui.jsx'
import { tx } from '../i18n.js'
import { IMAGE_PLACEHOLDERS, MEMBER_AVATAR_OPTIONS, normalizeAvatarId } from '../config/images.js'
import { changePasswordApi } from '../services/memberService.js'

export default function PortalSettings({
  role,
  language,
  user,
  onUpdateProfile,
  onSignOut,
  onQuickExit,
  view = 'settings', // 'profile' | 'privacy' | 'settings'
}) {
  const isMember = role === 'member'
  const [nickname, setNickname] = useState(user?.nickname || user?.name || '')
  const [avatarId, setAvatarId] = useState(normalizeAvatarId(user?.avatarId || 'avatar1'))
  const [district, setDistrict] = useState(user?.district || 'Lalitpur')
  const [interestsText, setInterestsText] = useState(
    Array.isArray(user?.interests) ? user.interests.join(', ') : 'Tailoring, Handicrafts'
  )
  const [communityOptIn, setCommunityOptIn] = useState(user?.communityOptIn !== false)
  const [statusMessage, setStatusMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [pwStatus, setPwStatus] = useState('')
  const [pwError, setPwError] = useState('')

  const handleProfileSubmit = (e) => {
    e.preventDefault()
    setErrorMessage('')
    setStatusMessage('')

    const parsedInterests = interestsText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    const updates = {
      nickname: nickname.trim() || user?.nickname,
      avatarId,
      district: district.trim(),
      interests: parsedInterests,
      communityOptIn,
    }

    if (onUpdateProfile) {
      onUpdateProfile(updates)
    }
    setStatusMessage(tx(language, 'Profile settings updated successfully!', 'प्रोफाइल सेटिङहरू सफलतापूर्वक अद्यावधिक गरियो!'))
  }

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()
    setPwError('')
    setPwStatus('')

    if (newPassword.length < 8) {
      setPwError(tx(language, 'Password must be at least 8 characters.', 'पासवर्ड कम्तीमा ८ अक्षरको हुनुपर्छ।'))
      return
    }
    if (newPassword !== confirmPassword) {
      setPwError(tx(language, 'New passwords do not match.', 'नयाँ पासवर्ड मिलेनन्।'))
      return
    }

    const res = await changePasswordApi(user?.nickname || user?.email, currentPassword, newPassword)
    if (res.ok) {
      setPwStatus(tx(language, 'Password changed successfully!', 'पासवर्ड सफलतापूर्वक परिवर्तन भयो!'))
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } else {
      setPwError(res.error || tx(language, 'Failed to change password.', 'पासवर्ड परिवर्तन हुन सकेन।'))
    }
  }

  const pageTitle =
    view === 'profile'
      ? tx(language, 'My Profile & Avatar', 'मेरो प्रोफाइल तथा अवतार')
      : view === 'privacy'
      ? tx(language, 'Privacy, Safety & Consent', 'गोपनीयता, सुरक्षा र सहमति')
      : tx(language, 'Account & Preferences', 'खाता तथा प्राथमिकताहरू')

  return (
    <div className="portal-settings-page">
      <PageHeader
        description={
          isMember
            ? tx(
                language,
                'Manage your pseudonymous persona, community visibility, and account security.',
                'आफ्नो उपनाम, समुदाय दृश्यता र खाता सुरक्षा व्यवस्थापन गर्नुहोस्।'
              )
            : tx(
                language,
                'Manage your workspace profile, contact information, and security preferences.',
                'आफ्नो कार्यस्थल प्रोफाइल, सम्पर्क जानकारी र सुरक्षा प्राथमिकताहरू व्यवस्थापन गर्नुहोस्।'
              )
        }
        title={pageTitle}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Left Column: Profile & Avatar (or Workspace Info) */}
        {(view === 'profile' || view === 'settings') && (
          <Card className="section-card">
            <div className="section-heading" style={{ marginBottom: '1.25rem' }}>
              <h2>{isMember ? tx(language, 'Pseudonymous Identity', 'उपनाम पहिचान') : tx(language, 'Workspace Profile', 'कार्यस्थल विवरण')}</h2>
            </div>

            {statusMessage && (
              <div className="notice-inline notice-inline-success" style={{ marginBottom: '1rem' }}>
                <Icon name="check_circle" />
                <span>{statusMessage}</span>
              </div>
            )}
            {errorMessage && (
              <div className="notice-inline notice-inline-warning" style={{ marginBottom: '1rem' }}>
                <Icon name="error" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form className="form-stack" onSubmit={handleProfileSubmit}>
              {isMember && (
                <Field label={tx(language, 'Illustrated Avatar', 'चित्रित अवतार')}>
                  <div className="avatar-picker-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {MEMBER_AVATAR_OPTIONS.map((av) => (
                      <button
                        className={`avatar-choice-card ${avatarId === av.id ? 'avatar-choice-selected' : ''}`}
                        key={av.id}
                        onClick={() => setAvatarId(av.id)}
                        style={{
                          border: avatarId === av.id ? '2px solid var(--aubergine)' : '1px solid var(--line)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '6px',
                          background: avatarId === av.id ? 'var(--sand)' : 'var(--paper)',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                        type="button"
                      >
                        <AssetImage
                          alt={av.label}
                          fallbackSrc={IMAGE_PLACEHOLDERS.avatar}
                          src={av.src}
                          style={{ width: '40px', height: '40px', borderRadius: '50%' }}
                        />
                        <span style={{ fontSize: '11px', textAlign: 'center' }}>{av.label}</span>
                      </button>
                    ))}
                  </div>
                </Field>
              )}

              <Field label={isMember ? tx(language, 'Nickname', 'उपनाम') : tx(language, 'Name / Title', 'नाम / पद')}>
                <input
                  className="input-control"
                  onChange={(e) => setNickname(e.target.value)}
                  required
                  value={nickname}
                />
              </Field>

              {isMember && (
                <>
                  <Field label={tx(language, 'Approximate District', 'अनुमानित जिल्ला')}>
                    <input
                      className="input-control"
                      onChange={(e) => setDistrict(e.target.value)}
                      value={district}
                    />
                  </Field>

                  <Field label={tx(language, 'Skills & Interests (comma-separated)', 'सीप तथा रुचिहरू (अल्पविरामले छुट्याइएको)')}>
                    <input
                      className="input-control"
                      onChange={(e) => setInterestsText(e.target.value)}
                      value={interestsText}
                    />
                  </Field>

                  <div style={{ background: 'var(--sand)', padding: '1rem', borderRadius: 'var(--radius-md)', marginTop: '0.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                      <input
                        checked={communityOptIn}
                        onChange={(e) => setCommunityOptIn(e.target.checked)}
                        style={{ marginTop: '3px' }}
                        type="checkbox"
                      />
                      <div>
                        <strong style={{ fontSize: '14px' }}>
                          {tx(language, 'Participate in the Community Directory', 'समुदाय निर्देशिकामा सहभागी हुनुहोस्')}
                        </strong>
                        <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)', lineHeight: '1.5' }}>
                          {tx(
                            language,
                            'Allows other women on Naya Sahara to see your nickname, avatar, and send you 1:1 message requests. Chat opens only after you accept.',
                            'नयाँ सहाराका अन्य महिलाहरूलाई तपाईंको उपनाम र अवतार हेर्न र सन्देश अनुरोध पठाउन अनुमति दिन्छ।'
                          )}
                        </p>
                      </div>
                    </label>
                  </div>
                </>
              )}

              {!isMember && (
                <Field label={tx(language, 'Email Address', 'इमेल ठेगाना')}>
                  <input
                    className="input-control"
                    disabled
                    value={user?.email || 'admin@nayasahara.org'}
                  />
                </Field>
              )}

              <div style={{ marginTop: '1rem' }}>
                <Button icon="save" type="submit">
                  {tx(language, 'Save Changes', 'परिवर्तन सुरक्षित गर्नुहोस्')}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Right Column: Password & Security */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card className="section-card">
            <div className="section-heading" style={{ marginBottom: '1.25rem' }}>
              <h2>{tx(language, 'Change Password', 'पासवर्ड परिवर्तन')}</h2>
            </div>

            {pwStatus && (
              <div className="notice-inline notice-inline-success" style={{ marginBottom: '1rem' }}>
                <Icon name="check_circle" />
                <span>{pwStatus}</span>
              </div>
            )}
            {pwError && (
              <div className="notice-inline notice-inline-warning" style={{ marginBottom: '1rem' }}>
                <Icon name="error" />
                <span>{pwError}</span>
              </div>
            )}

            <form className="form-stack" onSubmit={handlePasswordSubmit}>
              <Field label={tx(language, 'Current Password', 'हालको पासवर्ड')}>
                <input
                  className="input-control"
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  type="password"
                  value={currentPassword}
                />
              </Field>

              <Field label={tx(language, 'New Password', 'नयाँ पासवर्ड')}>
                <input
                  className="input-control"
                  minLength={8}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={tx(language, 'At least 8 characters', 'कम्तीमा ८ अक्षर')}
                  required
                  type="password"
                  value={newPassword}
                />
              </Field>

              <Field label={tx(language, 'Confirm New Password', 'नयाँ पासवर्ड पुष्टि गर्नुहोस्')}>
                <input
                  className="input-control"
                  minLength={8}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  type="password"
                  value={confirmPassword}
                />
              </Field>

              <div style={{ marginTop: '0.75rem' }}>
                <Button icon="lock_reset" type="submit" variant="secondary">
                  {tx(language, 'Update Password', 'पासवर्ड अद्यावधिक')}
                </Button>
              </div>
            </form>
          </Card>

          {/* Privacy & Safety Controls */}
          <Card className="section-card">
            <div className="section-heading" style={{ marginBottom: '1rem' }}>
              <h2>{tx(language, 'Privacy & Safety Controls', 'गोपनीयता तथा सुरक्षा सुविधा')}</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--sand)', borderRadius: 'var(--radius-sm)' }}>
                <div>
                  <strong style={{ fontSize: '14px' }}>{tx(language, 'Quick Exit Shield', 'छिटो बाहिरिने सुरक्षा')}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--muted)' }}>
                    {tx(language, 'Instantly hides the screen and redirects to a neutral date view.', 'तुरुन्तै स्क्रिन बन्द गरी तटस्थ मिति पृष्ठमा लैजान्छ।')}
                  </p>
                </div>
                <Button icon="logout" onClick={onQuickExit} size="small" variant="secondary">
                  {tx(language, 'Quick exit', 'छिटो बाहिरिनुहोस्')}
                </Button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--sand)', borderRadius: 'var(--radius-sm)' }}>
                <div>
                  <strong style={{ fontSize: '14px' }}>{tx(language, 'Session Sign Out', 'सत्र अन्त्य / लगआउट')}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--muted)' }}>
                    {tx(language, 'Ends your current session and clears access keys.', 'तपाईंको चालु सत्र बन्द गर्छ।')}
                  </p>
                </div>
                <Button icon="power_settings_new" onClick={onSignOut} size="small" variant="danger">
                  {tx(language, 'Sign Out', 'लगआउट')}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
