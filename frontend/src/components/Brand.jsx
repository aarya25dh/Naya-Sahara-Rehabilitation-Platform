import { Link } from 'react-router-dom'
import { BRAND_CONFIG } from '../config/brand.js'

export default function Brand({ className = '', asLink = true, onClick }) {
  const content = (
    <>
      <span className="brand-emblem-frame">
        <img
          alt=""
          className="brand-emblem"
          onError={(e) => {
            if (e.currentTarget.src !== BRAND_CONFIG.fallbackSrc) {
              e.currentTarget.src = BRAND_CONFIG.fallbackSrc
            }
          }}
          src={BRAND_CONFIG.logoSrc}
        />
      </span>
      <span className="brand-copy">
        <strong>{BRAND_CONFIG.nameEn}</strong>
        <span>{BRAND_CONFIG.nameNe}</span>
      </span>
    </>
  )

  if (asLink) {
    return (
      <Link
        aria-label={BRAND_CONFIG.ariaLabel}
        className={`brand ${className}`.trim()}
        onClick={onClick}
        to="/"
      >
        {content}
      </Link>
    )
  }

  return (
    <span className={`brand ${className}`.trim()}>
      {content}
    </span>
  )
}
