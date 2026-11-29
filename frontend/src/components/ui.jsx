import {
  Component,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js'
import SlotImage from './SlotImage.jsx'

const ToastContext = createContext(null)
const toastListeners = new Set()

// eslint-disable-next-line react-refresh/only-export-components
export function notifyToast(message) {
  toastListeners.forEach((listener) => listener(message))
}

function resolveToastMessage(message) {
  if (typeof message === 'string') return message
  const language = typeof document !== 'undefined' && document.documentElement.lang === 'ne' ? 'ne' : 'en'
  return message?.[language] || message?.en || ''
}

export function Toast({ message, onDismiss }) {
  const isNepali = typeof document !== 'undefined' && document.documentElement.lang === 'ne'
  return (
    <div aria-live="assertive" className="toast" role="alert">
      <span>{message}</span>
      <button
        aria-label={isNepali ? 'सूचना बन्द गर्नुहोस्' : 'Dismiss notification'}
        className="toast-dismiss"
        onClick={onDismiss}
        type="button"
      >
        <Icon name="close" size={18} />
      </button>
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const nextId = useRef(0)
  const showToast = useCallback((message) => {
    setToast({ id: nextId.current++, message: resolveToastMessage(message) })
  }, [])
  const dismissToast = useCallback(() => setToast(null), [])

  useEffect(() => {
    toastListeners.add(showToast)
    return () => toastListeners.delete(showToast)
  }, [showToast])

  useEffect(() => {
    if (!toast) return undefined
    const timeoutId = window.setTimeout(dismissToast, 5000)
    return () => window.clearTimeout(timeoutId)
  }, [dismissToast, toast])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && <Toast key={toast.id} message={toast.message} onDismiss={dismissToast} />}
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}

export function Skeleton({ className = '', height, width, rounded = false }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setVisible(true), 300)
    return () => window.clearTimeout(timeoutId)
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`skeleton ${visible ? '' : 'skeleton-pending'} ${rounded ? 'skeleton-rounded' : ''} ${className}`.trim()}
      style={{ height, width }}
    />
  )
}

export function ErrorState({ message, onRetry }) {
  const isNepali = typeof document !== 'undefined' && document.documentElement.lang === 'ne'
  return (
    <div className="error-state" role="alert">
      <Icon name="error_outline" size={30} />
      <p>{message}</p>
      <Button icon="refresh" onClick={onRetry} variant="secondary">
        {isNepali ? 'फेरि प्रयास गर्नुहोस्' : 'Retry'}
      </Button>
    </div>
  )
}

export class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('[Routes] Unhandled render error', error, info)
    notifyToast({
      en: 'Something went wrong. Please try again.',
      ne: 'केही समस्या भयो। कृपया पुनः प्रयास गर्नुहोस्।',
    })
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          message={resolveToastMessage({
            en: 'Something went wrong. Please try again.',
            ne: 'केही समस्या भयो। कृपया पुनः प्रयास गर्नुहोस्।',
          })}
          onRetry={() => this.setState({ error: null })}
        />
      )
    }

    return this.props.children
  }
}

export function AssetImage({ src, fallbackSrc, alt = '', className = '', ...props }) {
  const [failedSrc, setFailedSrc] = useState('')
  const activeSrc = !src || failedSrc === src ? fallbackSrc : src

  return (
    <img
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      className={className}
      decoding={props.decoding || 'async'}
      loading={props.loading || 'lazy'}
      onError={() => {
        if (src && failedSrc !== src) {
          setFailedSrc(src)
        }
      }}
      src={activeSrc}
      {...props}
    />
  )
}

export function Icon({ name, size = 20, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined ${className}`}
      style={{ '--icon-size': `${size}px` }}
    >
      {name}
    </span>
  )
}

export function Button({
  children,
  variant = 'primary',
  icon,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`button button-${variant} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} size={19} />}
      <span>{children}</span>
    </button>
  )
}

export function Card({ children, className = '', ...props }) {
  return (
    <section className={`card ${className}`} {...props}>
      {children}
    </section>
  )
}

export function Badge({ children, tone = 'neutral', dot = false }) {
  return (
    <span className={`badge badge-${tone}`}>
      {dot && <span className="badge-dot" />}
      {children}
    </span>
  )
}

export function PageHeader({ title, description, action }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action && <div className="page-header-action">{action}</div>}
    </div>
  )
}

export function StatCard({ icon, label, value, note, tone = 'lavender', onClick }) {
  const isClickable = Boolean(onClick)
  return (
    <Card
      className={`stat-card ${isClickable ? 'stat-card-clickable' : ''}`.trim()}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      <div className={`stat-icon stat-icon-${tone}`}>
        <Icon name={icon} size={22} />
      </div>
      <div className="stat-copy">
        <p>{label}</p>
        <strong>{value}</strong>
        {note && <span>{note}</span>}
      </div>
    </Card>
  )
}

export function Modal({ open, title, description, onClose, children, size = 'medium' }) {
  const dialogRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return undefined

    const previousFocus = document.activeElement
    const dialog = dialogRef.current
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    const getFocusable = () => [...(dialog?.querySelectorAll(focusableSelector) || [])]
    const animationFrame = window.requestAnimationFrame(() => (getFocusable()[0] || dialog)?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (!focusable.length) {
        event.preventDefault()
        dialog?.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) previousFocus.focus()
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="modal-title"
        aria-modal="true"
        className={`modal modal-${size}`}
        ref={dialogRef}
        role="dialog"
        tabIndex="-1"
      >
        <div className="modal-heading">
          <div>
            <h2 id="modal-title">{title}</h2>
            {description && <p>{description}</p>}
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Close dialog"
            title="Close dialog"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}

export function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}

export function EmptyState({
  icon = 'inbox',
  illustration,
  title,
  text,
  description,
  action,
}) {
  return (
    <div className="empty-state">
      {illustration ? (
        typeof illustration === 'string' && illustration.startsWith('empty.') ? (
          <div className="empty-state-illustration-wrap">
            <SlotImage className="empty-state-illustration" slot={illustration} />
          </div>
        ) : (
          <AssetImage alt="" className="empty-state-illustration" src={illustration} />
        )
      ) : (
        <span className="empty-icon"><Icon name={icon} size={28} /></span>
      )}
      <strong>{title}</strong>
      {(text || description) && <span>{text || description}</span>}
      {action}
    </div>
  )
}
