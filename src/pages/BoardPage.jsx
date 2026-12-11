import { useEffect, useState } from 'react'
import projects from '../data/projects'
import { ui, useLang } from '../lib/i18n'
import { href, mediaUrl } from '../lib/router'
import { Arrow } from '../components/Common'

const LAYERS = [
  { key: 'top', label: ui.topCopper, color: '#D08A4E' },
  { key: 'bottom', label: ui.bottomCopper, color: '#6E9BF0' },
  { key: 'silk', label: ui.silkscreen, color: '#F2F2EE' },
]

// Illustrative board shown until the real layer images are added.
function IllustrativeBoard({ show }) {
  return (
    <svg viewBox="0 0 640 400" className="board__svg" aria-hidden="true">
      <rect x="2" y="2" width="636" height="396" rx="18" fill="#0E4A31" stroke="#1B6B48" strokeWidth="3" />
      {[[24, 24], [616, 24], [24, 376], [616, 376]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill="#0A0E0D" stroke="#C9A227" strokeWidth="3" />
      ))}
      <g style={{ opacity: show.bottom ? 0.85 : 0, transition: 'opacity .3s' }} fill="none" stroke="#6E9BF0" strokeWidth="5" strokeLinecap="round">
        <path d="M150 105 V300 H520" />
        <path d="M320 250 V330 H90" />
        <path d="M480 220 V290 H600" />
        <path d="M40 60 H600" />
      </g>
      <g style={{ opacity: show.top ? 1 : 0, transition: 'opacity .3s' }}>
        <g fill="none" stroke="#D08A4E" strokeLinecap="round">
          <path d="M210 44 V120 H270" strokeWidth="3" />
          <path d="M330 44 V150" strokeWidth="3" />
          <path d="M450 44 V100 H370 V150" strokeWidth="3" />
          <path d="M370 200 H440" strokeWidth="3" />
          <path d="M520 190 H580 V160" strokeWidth="8" />
          <path d="M520 210 H560 V260 H580" strokeWidth="8" />
          <path d="M160 105 H230 V180 H270" strokeWidth="6" />
          <path d="M70 340 V230 H270" strokeWidth="3" />
          <path d="M570 340 V300 H400 V250" strokeWidth="3" />
        </g>
        <rect x="270" y="150" width="100" height="100" rx="4" fill="#161A19" stroke="#2B3330" strokeWidth="2" />
        <rect x="440" y="160" width="80" height="60" rx="4" fill="#161A19" stroke="#2B3330" strokeWidth="2" />
        <rect x="90" y="80" width="70" height="50" rx="4" fill="#2A2F2D" />
        {[180, 300, 420].map((x) => (
          <rect key={x} x={x} y="20" width="60" height="24" rx="3" fill="#E9E4D8" />
        ))}
        <rect x="40" y="340" width="60" height="24" rx="3" fill="#E9E4D8" />
        <rect x="540" y="340" width="60" height="24" rx="3" fill="#E9E4D8" />
        <rect x="580" y="140" width="34" height="40" rx="3" fill="#C9A227" />
        <rect x="580" y="240" width="34" height="40" rx="3" fill="#C9A227" />
      </g>
      <g style={{ opacity: show.silk ? 1 : 0, transition: 'opacity .3s' }} fill="#F2F2EE" fontFamily="IBM Plex Mono, monospace" fontSize="12">
        <text x="276" y="268">U1</text>
        <text x="446" y="236">U2</text>
        <text x="96" y="146">PWR</text>
        <text x="186" y="58" fontSize="11">S1</text>
        <text x="306" y="58" fontSize="11">S2</text>
        <text x="426" y="58" fontSize="11">S3</text>
        <text x="40" y="384" fontSize="11">S-L</text>
        <text x="560" y="384" fontSize="11">S-R</text>
        <text x="560" y="58" fontSize="11">PV</text>
      </g>
    </svg>
  )
}

export default function BoardPage({ id }) {
  const { t } = useLang()
  const p = projects.find((x) => x.id === id && x.kind === 'robot')
  const [show, setShow] = useState({ top: true, bottom: false, silk: true })
  const [active, setActive] = useState(0)
  const [sel, setSel] = useState(0)
  // Real exported layers (opaque screenshots) are shown one at a time.
  const list = p && Array.isArray(p.media.layers) ? p.media.layers : null
  const [missing, setMissing] = useState(false)

  // Projects without PCB files have no explorer: go back to the project page.
  useEffect(() => {
    if (p && p.media.board === false) window.location.replace(href.project(p.id))
  }, [p])

  useEffect(() => {
    if (!p) return
    const img = new Image()
    img.onload = () => setMissing(false)
    img.onerror = () => setMissing(true)
    img.src = mediaUrl(p.id, Array.isArray(p.media.layers) ? p.media.layers[0].file : p.media.layers.top)
  }, [p])

  if (!p) {
    return (
      <section className="container section empty-state">
        <p>{t(ui.notFound)}</p>
        <a className="btn btn--primary" href={href.home()}>
          {t(ui.backHome)}
        </a>
      </section>
    )
  }

  const spots = p.hotspots
  const cur = spots[sel]
  const n = spots.length

  return (
    <div className="board-page">
      <div className="board-page__bar">
        <div className="board-page__title">
          <a href={href.project(p.id)} className="icon-btn" aria-label={t(ui.backToProject)}>
            <Arrow dir="left" size={18} />
          </a>
          <div>
            <div className="eyebrow eyebrow--copper">{t(ui.pcbExplorer)}</div>
            <div className="board-page__name">
              {t(p.title)} · {t(ui.mainBoard)}
            </div>
          </div>
        </div>
      </div>

      <div className="board-page__body">
        <aside className="board-page__layers">
          <div className="eyebrow eyebrow--muted">{t(ui.layers)}</div>
          {list && !missing
            ? list.map((l, i) => {
                const on = i === active
                return (
                  <button
                    key={l.file}
                    type="button"
                    className={`layer-btn ${on ? 'is-on' : ''}`}
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                  >
                    <span className="layer-btn__swatch" style={{ background: l.color, opacity: on ? 1 : 0.3 }} />
                    <span className="layer-btn__name">{t(l.label)}</span>
                    <span className="mono small">{on ? 'ON' : ''}</span>
                  </button>
                )
              })
            : LAYERS.map((l) => {
            const on = show[l.key]
            return (
              <button
                key={l.key}
                type="button"
                className={`layer-btn ${on ? 'is-on' : ''}`}
                aria-pressed={on}
                onClick={() => setShow((s) => ({ ...s, [l.key]: !s[l.key] }))}
              >
                <span className="layer-btn__swatch" style={{ background: l.color, opacity: on ? 1 : 0.3 }} />
                <span className="layer-btn__name">{t(l.label)}</span>
                <span className="mono small">{on ? 'ON' : 'OFF'}</span>
              </button>
            )
          })}
          <p className="muted small board-page__note">{t(list && !missing ? ui.layersNoteSingle : ui.layersNote)}</p>
        </aside>

        <main className="board-page__stage">
          <div
            className={`board${list && !missing ? ' board--image' : ''}`}
            style={list && !missing ? { aspectRatio: p.media.boardRatio } : undefined}
          >
            {missing ? (
              <IllustrativeBoard show={show} />
            ) : list ? (
              list.map((l, i) => (
                <img
                  key={l.file}
                  className="board__layer"
                  src={mediaUrl(p.id, l.file)}
                  alt={t(l.label)}
                  style={{ opacity: i === active ? 1 : 0 }}
                />
              ))
            ) : (
              LAYERS.map((l) => (
                <img
                  key={l.key}
                  className="board__layer"
                  src={mediaUrl(p.id, p.media.layers[l.key])}
                  alt=""
                  style={{ opacity: show[l.key] ? 1 : 0 }}
                />
              ))
            )}
            {spots.map((s, i) => (
              <button
                key={i}
                type="button"
                className={`hotspot ${i === sel ? 'is-active' : ''}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                aria-label={t(s.title)}
                onClick={() => setSel(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          {missing && <div className="board-page__badge">{t(ui.previewBoard)}</div>}
        </main>

        <aside className="board-page__info">
          <div className="eyebrow eyebrow--muted">
            {t(ui.part)} {sel + 1} {t(ui.of)} {n}
          </div>
          <h2 key={sel} className="board-page__part">
            {t(cur.title)}
          </h2>
          <p className="board-page__text">{t(cur.text)}</p>
          <div className="board-page__nav">
            <button type="button" className="btn btn--quiet" onClick={() => setSel((sel - 1 + n) % n)}>
              {t(ui.previous)}
            </button>
            <button type="button" className="btn btn--primary" onClick={() => setSel((sel + 1) % n)}>
              {t(ui.nextPart)}
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
