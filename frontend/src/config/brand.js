/**
 * brand.js — Central Branding Configuration
 *
 * To replace the logo throughout the application:
 * Option 1: Replace the file at frontend/public/images/branding/logo-placeholder.svg
 * Option 2: Update the `logoSrc` property below to point to any new logo asset.
 */
export const BRAND_CONFIG = {
  nameEn: 'Naya Sahara',
  nameNe: 'नयाँ सहारा',
  tagline: {
    en: 'Connecting women with trusted support and public services.',
    ne: 'महिलाहरूलाई भरपर्दो सहयोग र सार्वजनिक सेवासँग जोड्दै।',
  },
  // Active logo emblem path (referenced centrally by the Brand component)
  logoSrc: '/images/branding/logo-placeholder.png',
  fallbackSrc: '/images/branding/logo-mark.svg',
  ariaLabel: 'Naya Sahara home',
}
