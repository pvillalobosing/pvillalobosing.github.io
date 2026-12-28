import { useEffect, useRef, useState } from 'react'
import projects from '../data/projects'
import { ui, useLang } from '../lib/i18n'
import { href, mediaUrl } from '../lib/router'
import { Arrow, Media, NdaBadge } from './Common'
import { CaseThumb } from './Diagram'

function useWidth(ref) {
  const [w, setW] = useState(1200)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return w
}

export default function Carousel() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const stage = useRef(null)
  const drag = useRef(null)
  const width = useWidth(stage)
  const n = projects.length

  const go = (i) => setActive(((i % n) + n) % n)
  const prev = () => go(active - 1)
  const next = () => go(active + 1)

  // Card geometry adapts to the available width
  const mobile = width < 640
  const cardW = Math.min(360, width * (mobile ? 0.78 : 0.3))
  const spread = mobile ? cardW * 0.62 : Math.min(250, width * 0.2)

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, moved: false }
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    if (Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true
  }
  const onPointerUp = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
    setTimeout(() => (drag.current = null), 0)
  }

  const onKey = (e) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <div className="carousel" onKeyDown={onKey}>
      <div
        className="carousel__stage"
        ref={stage}
        style={{ height: mobile ? cardW * 0.69 + 300 : 520 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => (drag.current = null)}
      >
        {projects.map((p, i) => {
          let d = i - active
          if (d > n / 2) d -= n
          if (d < -n / 2) d += n
          const ad = Math.abs(d)
          const isActive = d === 0
          const style = {
            width: cardW,
            transform: `translateX(${d * spread}px) translateY(${ad * 26}px) rotate(${d * 7}deg) scale(${1 - ad * 0.1})`,
            zIndex: 10 - ad,
            opacity: ad > 2 ? 0 : ad > 1 ? 0.5 : 1,
            pointerEvents: ad > 2 ? 'none' : undefined,
          }
          const onClick = (e) => {
            if (drag.current?.moved) {
              e.preventDefault()
              return
            }
            if (!isActive) {
              e.preventDefault()
              go(i)
            }
          }
          return (
            <a
              key={p.id}
              href={href.project(p.id)}
              className={`card ${isActive ? 'card--active' : ''}`}
              style={style}
              onClick={onClick}
              draggable={false}
              aria-label={`${t(p.cardTitle || p.title)}${isActive ? '' : ` (${i + 1}/${n})`}`}
              tabIndex={isActive ? 0 : -1}
            >
              <div className="card__visual">
                {p.kind === 'robot' ? (
                  <Media src={mediaUrl(p.id, p.media.cover.file)} label={p.media.cover.label} pos={p.media.cover.pos} ratio="16 / 11" eager={i < 2} />
                ) : p.illustration ? (
                  <Media src={mediaUrl(p.id, p.illustration)} label={p.title} ratio="16 / 11" fit="contain" className="media--illustration" eager={i < 2} />
                ) : (
                  <CaseThumb project={p} />
                )}
                <span className="card__index">{String(i + 1).padStart(2, '0')}</span>
                {p.kind === 'case' && (
                  <span className="card__nda">
                    <NdaBadge short />
                  </span>
                )}
              </div>
              <ul className="tags tags--sm">
                {p.cardTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="card__title">{t(p.cardTitle || p.title)}</div>
              <div className="card__line">{t(p.line)}</div>
              <div className="card__cta">
                {t(ui.openProject)} <Arrow dir="long" size={16} />
              </div>
            </a>
          )
        })}
      </div>

      <div className="carousel__controls">
        <button type="button" className="round-btn" onClick={prev} aria-label="Previous project">
          <Arrow dir="left" />
        </button>
        <div className="carousel__dots">
          {projects.map((p, i) => (
            <button
              type="button"
              key={p.id}
              className={i === active ? 'is-active' : ''}
              aria-label={t(p.cardTitle || p.title)}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="round-btn" onClick={next} aria-label="Next project">
          <Arrow dir="right" />
        </button>
      </div>
      <p className="carousel__hint">{t(ui.carouselHint)}</p>
    </div>
  )
}
