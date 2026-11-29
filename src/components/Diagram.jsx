import { useLang } from '../lib/i18n'

// Block diagram for confidential case studies.
export function ArchitectureDiagram({ blocks }) {
  const { t } = useLang()
  return (
    <div className="arch">
      {blocks.map((b, i) =>
        b.link ? (
          <div className="arch__link" key={i}>
            <span className="arch__link-label">{t(b.link)}</span>
            <span className="arch__wire arch__wire--fwd" />
            {b.back && (
              <>
                <span className="arch__wire arch__wire--back" />
                <span className="arch__link-label arch__link-label--back">{t(b.back)}</span>
              </>
            )}
          </div>
        ) : (
          <div className={`arch__block ${b.accent ? 'arch__block--accent' : ''}`} key={i} style={{ animationDelay: `${i * 120}ms` }}>
            <div className="arch__tag">{t(b.tag)}</div>
            <div className="arch__box">
              <div className="arch__title">{t(b.title)}</div>
              <ul>
                {t(b.lines).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        ),
      )}
    </div>
  )
}

// Small abstract diagram used as the carousel image for confidential projects.
export function CaseThumb({ project }) {
  const { t } = useLang()
  const blocks = project.diagram.filter((b) => !b.link)
  const xs = [28, 152, 276]
  return (
    <div className="case-thumb">
      <svg viewBox="0 0 400 220" aria-hidden="true">
        <defs>
          <pattern id={`g-${project.id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#1F2D29" />
          </pattern>
        </defs>
        <rect width="400" height="220" fill={`url(#g-${project.id})`} />
        <path className="case-thumb__wire" d="M124 110 H152" />
        <path className="case-thumb__wire" d="M248 110 H276" />
        <path className="case-thumb__trace" d="M20 190 H120 L140 170 H260 L280 190 H380" />
        <path className="case-thumb__trace" d="M60 30 H180 L200 50 H340" />
        {blocks.slice(0, 3).map((b, i) => (
          <g key={i} transform={`translate(${xs[i]} 66)`}>
            <rect width="96" height="88" rx="8" className={b.accent ? 'case-thumb__box case-thumb__box--accent' : 'case-thumb__box'} />
            <text x="48" y="40" textAnchor="middle" className="case-thumb__title">
              {String(t(b.title)).split(' ').slice(0, 2).join(' ')}
            </text>
            <text x="48" y="60" textAnchor="middle" className="case-thumb__sub">
              {String(t(b.tag)).replace('× N ', '')}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
