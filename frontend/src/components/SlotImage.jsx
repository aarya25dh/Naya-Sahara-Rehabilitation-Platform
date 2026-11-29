import { useEffect, useState } from 'react'
import { IMAGE_SLOT_FALLBACKS, IMAGE_SLOTS } from '../config/images.js'

const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'svg']
const TONED_PLACEHOLDERS = new Set(['landscape', 'standard'])
const resolvedImages = new Map()

function getInitialAttempt(base) {
  if (resolvedImages.has(base)) {
    return { base, index: 0, done: true, resolved: resolvedImages.get(base) }
  }
  return { base, index: 0, done: false, resolved: null }
}

export default function SlotImage({
  slot,
  src: staticSrc,
  fallbackSrc: staticFallbackSrc,
  base: dynamicBase,
  ratio: dynamicRatio,
  placeholder: dynamicPlaceholder,
  tone: dynamicTone,
  alt: dynamicAlt,
  language: languageProp,
  className = '',
  wrapperClassName = '',
  fit = 'cover',
  priority = false,
}) {
  const definition = slot ? IMAGE_SLOTS[slot] : null
  const base = definition?.base || dynamicBase || '/images/placeholders/standard'
  const ratio = definition?.ratio || dynamicRatio || '4 / 3'
  const placeholder = definition?.placeholder || dynamicPlaceholder || 'standard'
  const tone = definition?.tone || dynamicTone || 'plum'
  const placeholderSrc = slot ? (IMAGE_SLOT_FALLBACKS[slot] || `/images/placeholders/${placeholder}-${tone}.svg`) : undefined
  const alt = definition?.alt || dynamicAlt || ''

  const [attempt, setAttempt] = useState(() => getInitialAttempt(base || staticSrc))
  const [staticFailed, setStaticFailed] = useState(false)
  const activeAttempt = attempt.base === base ? attempt : getInitialAttempt(base || staticSrc)
  const candidates = IMAGE_EXTENSIONS.map((extension) => `${base}.${extension}`)
  const fallbackTone = TONED_PLACEHOLDERS.has(placeholder) ? `-${tone}` : ''
  const fallbackSrc = placeholderSrc || `/images/placeholders/${placeholder}${fallbackTone}.svg`
  const src = activeAttempt.done
    ? activeAttempt.resolved || fallbackSrc
    : candidates[activeAttempt.index]
  const language = languageProp || (typeof document !== 'undefined' && document.documentElement.lang.startsWith('ne')
    ? 'ne'
    : 'en')
  const altText = typeof alt === 'string' ? alt : alt?.[language] || ''

  useEffect(() => {
    if (staticSrc) return
    setAttempt(getInitialAttempt(base))
  }, [base, staticSrc])

  useEffect(() => {
    setStaticFailed(false)
  }, [staticSrc])

  const handleLoad = () => {
    if (src === fallbackSrc) return
    resolvedImages.set(base, src)
    setAttempt({ base, index: 0, done: true, resolved: src })
  }

  const handleError = () => {
    if (staticSrc) return
    if (activeAttempt.done) return

    const nextIndex = activeAttempt.index + 1
    if (nextIndex >= candidates.length) {
      resolvedImages.set(base, null)
      setAttempt({ base, index: activeAttempt.index, done: true, resolved: null })
      return
    }

    setAttempt({ base, index: nextIndex, done: false, resolved: null })
  }

  if (staticSrc) {
    return (
      <div
        className={`slot-image-wrapper ${wrapperClassName}`.trim()}
        style={{
          aspectRatio: ratio,
          backgroundColor: 'var(--sand, #F1E9DF)',
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <img
          alt={altText}
          className={`slot-image ${className}`.trim()}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          onError={() => {
            if (staticFallbackSrc && !staticFailed) setStaticFailed(true)
          }}
          src={staticFailed ? staticFallbackSrc || staticSrc : staticSrc}
          style={{ display: 'block', height: '100%', objectFit: fit, width: '100%' }}
        />
      </div>
    )
  }

  return (
    <div
      className={`slot-image-wrapper ${wrapperClassName}`.trim()}
      style={{
        aspectRatio: ratio,
        backgroundColor: 'var(--sand, #F1E9DF)',
        overflow: 'hidden',
        width: '100%',
      }}
    >
      <img
        alt={altText}
        className={`slot-image ${className}`.trim()}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? 'eager' : 'lazy'}
        onError={handleError}
        onLoad={handleLoad}
        src={src}
        style={{ display: 'block', height: '100%', objectFit: 'cover', width: '100%' }}
      />
    </div>
  )
}
