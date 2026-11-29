import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lib/i18n'

// Image that falls back to a labeled placeholder while the file is missing.
export function Media({ src, label, ratio = '16 / 9', className = '', fit = 'cover', pos = 'center', eager = false }) {
  const { t } = useLang()
  const [failedSrc, setFailedSrc] = useState(null)
  const failed = !src || failedSrc === src

  if (failed) {
    return (
      <div className={`media media--empty ${className}`} style={{ aspectRatio: ratio }}>
        <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="10" r="1.6" />
          <path d="M21 16l-5-5-8 8" />
        </svg>
        <span>{t(label)}</span>
      </div>
    )
  }
  return (
    <div className={`media ${className}`} style={{ aspectRatio: ratio }}>
      <img
        src={src}
        alt={t(label)}
        loading={eager ? 'eager' : 'lazy'}
        style={{ objectFit: fit, objectPosition: pos }}
        onError={() => setFailedSrc(src)}
      />
    </div>
  )
}

// Fades its children in when they scroll into view.
export function Reveal({ children, as: Tag = 'div', delay = 0, className = '', ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-shown' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, color = 'copper' }) {
  return <div className={`eyebrow eyebrow--${color}`}>{children}</div>
}

export function Tags({ items, size = 'md' }) {
  return (
    <ul className={`tags tags--${size}`}>
      {items.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

export function NdaBadge({ short = false }) {
  const { t } = useLang()
  return (
    <span className="nda-badge">
      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
      {short ? t({ en: 'NDA', es: 'Confidencial' }) : t({ en: 'Client work · details under NDA', es: 'Trabajo para cliente · detalles confidenciales' })}
    </span>
  )
}

export function Arrow({ dir = 'right', size = 20 }) {
  const d = {
    right: 'M9 6l6 6-6 6',
    left: 'M15 6l-6 6 6 6',
    long: 'M5 12h14M13 6l6 6-6 6',
    back: 'M19 12H5M11 6l-6 6 6 6',
  }[dir]
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

// Result strip used on home and project pages.
export function StatStrip({ items, big = false }) {
  const { t } = useLang()
  return (
    <div className={`stat-strip ${big ? 'stat-strip--big' : ''}`} style={{ '--cols': items.length }}>
      {items.map((it, i) => (
        <div className="stat-strip__item" key={i}>
          <div className="stat-strip__value">{t(it.value)}</div>
          <div className="stat-strip__label">{t(it.label)}</div>
        </div>
      ))}
    </div>
  )
}
