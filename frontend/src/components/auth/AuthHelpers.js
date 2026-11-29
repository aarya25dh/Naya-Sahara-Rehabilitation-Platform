import { tx } from '../../i18n.js'

export const HANDOVER_CODE_PATTERN = /^NS-[A-Za-z0-9]{4,10}$/i

export function getNextPath(search) {
  const next = new URLSearchParams(search).get('next')
  return next && /^\/(?![\\/])/.test(next) ? next : '/portal/home'
}

export function memberNicknameError(value, language) {
  const nickname = value.trim().toLowerCase()
  if (!nickname) return tx(language, 'Choose a nickname.', 'उपनाम छान्नुहोस्।')
  if (nickname.length < 2 || nickname.length > 24) {
    return tx(language, 'Use 2 to 24 characters.', '२ देखि २४ अक्षर प्रयोग गर्नुहोस्।')
  }
  if (!/^[a-z0-9_-]+$/.test(nickname)) {
    return tx(language, 'Use letters, numbers, underscores, or hyphens only.', 'अक्षर, अंक, अन्डरस्कोर वा हाइफन मात्र प्रयोग गर्नुहोस्।')
  }
  return ''
}

export function memberPasswordError(value, language) {
  if (value.length < 8) return tx(language, 'Use at least 8 characters.', 'कम्तीमा ८ अक्षर प्रयोग गर्नुहोस्।')
  if (value.length > 128) return tx(language, 'Use no more than 128 characters.', '१२८ भन्दा बढी अक्षर प्रयोग नगर्नुहोस्।')
  return ''
}

export function emailError(value, language) {
  if (!value.trim()) return tx(language, 'Enter your email address.', 'आफ्नो इमेल ठेगाना राख्नुहोस्।')
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ? ''
    : tx(language, 'Enter a valid email address.', 'मान्य इमेल ठेगाना राख्नुहोस्।')
}

export function requiredError(value, language, en, ne) {
  return value.trim() ? '' : tx(language, en, ne)
}

export function friendlyAuthError(error, language, flow = 'login') {
  const message = typeof error === 'string' ? error : error?.message || ''
  const normalized = message.toLowerCase()
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false

  if (offline || /network|offline|failed to fetch|load failed|internet|connection/.test(normalized)) {
    return tx(language, 'Connection problem. Check your internet and try again.', 'इन्टरनेट जडान जाँचेर फेरि प्रयास गर्नुहोस्।')
  }
  if (/too many|rate limit|temporarily locked|many attempts|too frequent/.test(normalized)) {
    return tx(language, 'Too many attempts. Please wait a while before trying again.', 'धेरै पटक प्रयास भयो। केही समयपछि फेरि प्रयास गर्नुहोस्।')
  }
  if (/currently being processed|being used right now/.test(normalized)) {
    return tx(language, 'This code is being used right now. Try again shortly or ask your NGO for a new code.', 'यो कोड अहिले प्रयोग भइरहेको छ। केहीबेरपछि प्रयास गर्नुहोस् वा संस्थासँग नयाँ कोड माग्नुहोस्।')
  }
  if (/handover|claim code|code.*(expired|used|invalid|required)|invalid or expired/.test(normalized)) {
    return tx(language, 'This handover code is expired, used, or incorrect. Ask your NGO for a new code.', 'यो हस्तान्तरण कोडको म्याद सकिएको, प्रयोग भएको वा गलत छ। संस्थासँग नयाँ कोड माग्नुहोस्।')
  }
  if (/nickname.*(taken|exists|already|available)|already.*nickname/.test(normalized)) {
    return tx(language, 'This nickname is already in use. Try another one.', 'यो उपनाम पहिले नै प्रयोगमा छ। अर्को उपनाम छान्नुहोस्।')
  }
  if (/wrong-password|invalid-credential|invalid nickname or password|incorrect.*password|password.*incorrect|user-not-found|invalid email or password/.test(normalized)) {
    return tx(language, 'Those sign-in details do not match. Please try again.', 'लगइन विवरण मिलेनन्। कृपया फेरि प्रयास गर्नुहोस्।')
  }
  if (/duplicate|already registered|already exists/.test(normalized) && flow === 'application') {
    return tx(language, 'This organization or email is already in an application. Check the details or contact the platform team.', 'यो संस्था वा इमेलबाट आवेदन पहिले नै दर्ता छ। विवरण जाँच्नुहोस् वा प्लेटफर्म टोलीलाई सम्पर्क गर्नुहोस्।')
  }
  if (/not verified|pending|inactive|not authorized|staff profile|organization/.test(normalized)) {
    return flow === 'ngo-login'
      ? tx(language, 'NGO access is not available yet. The organization may still be awaiting verification.', 'संस्थाको पहुँच अहिले उपलब्ध छैन। संस्था स्वीकृतिको प्रतीक्षामा हुन सक्छ।')
      : tx(language, 'We could not confirm access for this account. Please contact your organization.', 'यो खाताको पहुँच पुष्टि हुन सकेन। कृपया आफ्नो संस्थालाई सम्पर्क गर्नुहोस्।')
  }
  if (flow === 'application') {
    return tx(language, 'We could not submit the application. Check the information and try again.', 'आवेदन पठाउन सकिएन। जानकारी जाँचेर फेरि प्रयास गर्नुहोस्।')
  }
  if (flow === 'register') {
    return tx(language, 'We could not create the account. Check the information and try again.', 'खाता बनाउन सकिएन। जानकारी जाँचेर फेरि प्रयास गर्नुहोस्।')
  }
  return tx(language, 'We could not sign you in. Check your details and try again.', 'लगइन हुन सकेन। विवरण जाँचेर फेरि प्रयास गर्नुहोस्।')
}
