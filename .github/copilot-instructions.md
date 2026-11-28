# Naya Sahara project rules

Stack: React 19 + Vite, JavaScript/JSX only, plain CSS in frontend/src/styles.css (Tailwind is installed but UNUSED: do not write utility classes), Firebase client SDK, Vercel serverless API in frontend/api (do NOT edit frontend/api or firestore.rules unless the prompt says so).

Strings: every user-facing string is bilingual via tx(language, 'English', 'नेपाली'). Never hardcode English only.
Images: only through IMAGE_PATHS (src/config/images.js) and the AssetImage component so placeholder fallbacks keep working. No external image URLs. Never show photos of real members.
Copy: never show text containing demo, hackathon, prototype, synthetic, simulated, placeholder, preview, "(Demo)". No eyebrow labels (small uppercase letter-spaced text above headings). Never use the same CTA wording twice on one screen. Short, concrete copy. No invented statistics, partners or testimonials.

Design tokens (CSS variables on :root):
--aubergine:#4A2545 (primary, headings, main buttons) --mulberry:#6B3A63 (links, hover)
--marigold:#D98A1E (Donate/hope CTA, always with dark text #2A2127) --marigold-soft:#FBF0DC
--sage:#2F6F62 (verified/success) --sage-soft:#E3F0EB
--terracotta:#B4533A (error/rejected) --terracotta-soft:#F8E6E0
--slate:#34506F (government notices) --slate-soft:#E4EBF3
--paper:#FAF6F1 (page bg) --sand:#F1E9DF (alt section bg) --surface:#FFFFFF
--ink:#2A2127 --muted:#6F6670 --line:#E6DDD3
Typography: headings serif (Source Serif 4 / Noto Serif Devanagari), body Inter / Noto Sans Devanagari. Body 16px, small 14px, captions 13px, never below 12px. Line-height 1.6 body, 1.2 headings.
Shape: --radius-sm 4px (inputs, buttons, badges), --radius-md 6px (cards, modals). Circles only for avatars. No pill buttons. No box-shadows except modals/menus; cards use a 1px var(--line) border.
Layout: .container max-width 1200px, padding-inline 24px (16px below 640px). Buttons min-height 44px.
Accessibility: visible focus rings, alt text in the current language (empty alt only for decorative images), WCAG AA contrast.

Never open, search inside, or print any .env, .env.local or .env.\* file or any credentials. Exclude them from searches.

Process: after changes run `npm run lint` and `npm run build` in frontend/, fix errors YOU caused, and finish with the list of changed files. Do not refactor unrelated code.
