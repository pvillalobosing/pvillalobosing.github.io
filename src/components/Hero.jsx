import site from '../data/site'
import { ui, useLang } from '../lib/i18n'
import { href } from '../lib/router'

const TRACES = [
  'M60 90 H330 L390 150 H720',
  'M20 200 H270 L330 260 H540 L600 320 H760',
  'M160 330 H400 L450 380 H720',
  'M30 450 H240 L300 390 H470',
  'M330 510 H760',
  'M520 40 V120 L560 160',
]

const PADS = [
  [60, 90], [20, 200], [160, 330], [30, 450], [470, 390], [330, 510], [520, 40],
]

function HeroBoard() {
  return (
    <svg className="hero-board" viewBox="0 0 760 560" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3DDC84" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3DDC84" stopOpacity="0" />
        </radialGradient>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#1D2A26" />
        </pattern>
      </defs>
      <rect width="760" height="560" fill="url(#grid)" />
      <g className="hero-board__traces">
        {TRACES.map((d, i) => (
          <path key={i} id={`trace-${i}`} d={d} style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </g>
      <g className="hero-board__pads">
        {PADS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="8" style={{ animationDelay: `${0.9 + i * 0.08}s` }} />
        ))}
      </g>
      {/* signal pulses travelling along the traces */}
      {[0, 1, 2, 4].map((i, k) => (
        <circle key={i} r="4" className="hero-board__pulse">
          <animateMotion dur={`${3.2 + k * 0.7}s`} begin={`${1.6 + k * 0.5}s`} repeatCount="indefinite">
            <mpath href={`#trace-${i}`} />
          </animateMotion>
        </circle>
      ))}
      <ellipse cx="505" cy="225" rx="150" ry="120" fill="url(#glow)" className="hero-board__glow" />
      <g className="hero-board__chip">
        <rect x="430" y="170" width="150" height="110" rx="8" />
        <g className="hero-board__pins">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${452 + i * 26} 170 V154 M${452 + i * 26} 280 V296`} />
          ))}
        </g>
        <text x="505" y="222" textAnchor="middle">MCU</text>
        <text x="505" y="244" textAnchor="middle" className="hero-board__chip-sub">
          C · FreeRTOS
        </text>
      </g>
    </svg>
  )
}

export default function Hero() {
  const { t } = useLang()
  return (
    <section className="hero">
      <HeroBoard />
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="eyebrow eyebrow--green hero__eyebrow">
            <span className="status-dot" />
            {t(site.eyebrow)}
          </div>
          <h1 className="hero__title">{t(site.headline)}</h1>
          <p className="hero__intro">{t(site.intro)}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={href.section('work')}>
              {t(ui.viewProjects)}
            </a>
            <a className="btn btn--ghost" href={href.section('contact')}>
              {t(ui.getInTouch)}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
