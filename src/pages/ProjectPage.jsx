import projects from '../data/projects'
import site from '../data/site'
import { ui, useLang } from '../lib/i18n'
import { href, mediaUrl } from '../lib/router'
import { Arrow, Eyebrow, Media, NdaBadge, Reveal, StatStrip, Tags } from '../components/Common'
import { ArchitectureDiagram } from '../components/Diagram'

function PageBar({ index }) {
  const { t } = useLang()
  return (
    <div className="container page-bar">
      <a href={href.section('work')} className="back-link">
        <Arrow dir="back" size={18} />
        {t(ui.allProjects)}
      </a>
      <span className="mono muted">
        {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
      </span>
    </div>
  )
}

function NextProject({ index }) {
  const { t } = useLang()
  const nextP = projects[(index + 1) % projects.length]
  return (
    <a className="next-project" href={href.project(nextP.id)}>
      <span className="eyebrow eyebrow--copper">{t(ui.next)}</span>
      <span className="next-project__title">
        {t(nextP.title)} <Arrow dir="long" size={26} />
      </span>
    </a>
  )
}

function RobotPage({ p, index }) {
  const { t } = useLang()
  const m = p.media
  return (
    <>
      <section className="container project-head">
        <Reveal>
          <Eyebrow>{t(p.eyebrow)}</Eyebrow>
        </Reveal>
        <div className="project-head__row">
          <Reveal className="project-head__copy">
            <h1>{t(p.title)}</h1>
            <p className="lead">{t(p.summary)}</p>
          </Reveal>
          <Reveal delay={80} className="meta-grid">
            {p.meta.map((it, i) => (
              <div key={i}>
                <span>{t(it.label)}</span>
                <strong className={it.accent ? 'accent' : ''}>{t(it.value)}</strong>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal delay={120}>
          <Tags items={p.tags} />
        </Reveal>
      </section>

      <section className="container">
        <Reveal>
          {m.board === false ? (
            <div className="board-hero board-hero--photo">
              <Media src={mediaUrl(p.id, m.hero.file)} label={m.hero.label} ratio="16 / 9" fit="contain" eager />
            </div>
          ) : (
          <a className="board-hero" href={href.board(p.id)}>
            <Media src={mediaUrl(p.id, m.hero.file)} label={m.hero.label} ratio="16 / 9" fit="contain" eager className={m.hero.tall ? 'media--tall' : ''} />
            <span className="board-hero__chips">
              {(Array.isArray(m.layers) ? m.layers.map((l) => l.chip) : ['Top', 'Bottom', 'Silk']).map((c) => (
                <span key={c}>{c}</span>
              ))}
            </span>
            <span className="btn btn--primary board-hero__btn">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l9 5-9 5-9-5 9-5z" />
                <path d="M3 13l9 5 9-5" />
              </svg>
              {t(ui.exploreBoard)}
            </span>
          </a>
          )}
        </Reveal>
      </section>

      <section className="container section--tight two-col">
        <Reveal>
          <Eyebrow>{t(ui.challenge)}</Eyebrow>
          <p className="body-lg">{t(p.challenge)}</p>
        </Reveal>
        <Reveal delay={80}>
          <Eyebrow>{t(ui.approach)}</Eyebrow>
          <p className="body-lg">{t(p.approach)}</p>
        </Reveal>
      </section>

      <section className="container section--tight">
        <Reveal>
          <Eyebrow>{t(ui.keyDecisions)}</Eyebrow>
        </Reveal>
        <div className="grid grid--3 decisions">
          {p.decisions.map((d, i) => (
            <Reveal key={i} delay={i * 90} className="panel decision">
              <span className="decision__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t(d.title)}</h3>
              <p>{t(d.text)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section--tight">
        <Reveal>
          <Eyebrow>{t(ui.gallery)}</Eyebrow>
        </Reveal>
        <div className={`gallery${m.gallery.length === 0 ? ' gallery--solo' : ''}`}>
          <Reveal className={`video${!m.youtube && (m.feature || m.video) ? ' video--photo' : ''}`}>
            {!m.youtube && m.video ? (
              <video
                className="video__file"
                src={mediaUrl(p.id, m.video.file)}
                poster={m.video.poster ? mediaUrl(p.id, m.video.poster) : undefined}
                muted
                loop
                playsInline
                autoPlay
                controls
                preload="metadata"
                aria-label={t(m.video.label)}
              />
            ) : !m.youtube && m.feature ? (
              <Media src={mediaUrl(p.id, m.feature.file)} label={m.feature.label} ratio="auto" className="media--fill" />
            ) : m.youtube ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${m.youtube}?rel=0`}
                title={t(p.title)}
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="video__empty">
                <span className="video__play">
                  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span>{t(m.videoLabel)}</span>
              </div>
            )}
          </Reveal>
          {m.gallery.length > 0 && (
          <div className="gallery__grid">
            {m.gallery.map((g, i) => (
              <Reveal key={g.file} delay={i * 60} className={g.wide ? 'gallery__wide' : ''}>
                <Media src={mediaUrl(p.id, g.file)} label={g.label} ratio={g.wide ? '16 / 9' : '4 / 3'} fit={g.fit} pos={g.pos} />
              </Reveal>
            ))}
          </div>
          )}
        </div>
      </section>

      <section className="container section--tight">
        <Reveal>
          <Eyebrow>{t(ui.results)}</Eyebrow>
          <div style={{ height: 18 }} />
          <StatStrip items={p.results} big />
        </Reveal>
      </section>

      <section className="container section--tight">
        <Reveal className="project-foot">
          <div className="project-foot__links">
            {p.links?.press && (
              <a className="btn btn--ghost" href={p.links.press} target="_blank" rel="noreferrer">
                {t(ui.pressArticle)}
              </a>
            )}
            {p.links?.code !== false && (
              <a className="btn btn--ghost" href={site.github} target="_blank" rel="noreferrer">
                {t(ui.codeOnGithub)}
              </a>
            )}
            {m.schematicPdf && (
              <a className="btn btn--quiet" href={mediaUrl(p.id, m.schematicPdf)} target="_blank" rel="noreferrer">
                {t(ui.schematicPdf)}
              </a>
            )}
          </div>
          <NextProject index={index} />
        </Reveal>
      </section>
    </>
  )
}

function CasePage({ p, index }) {
  const { t } = useLang()
  return (
    <>
      <section className="container project-head">
        <Reveal className="project-head__eyebrow">
          <Eyebrow>{t(p.eyebrow)}</Eyebrow>
          <NdaBadge />
        </Reveal>
        <Reveal>
          <h1 className="project-head__title-wide">{t(p.title)}</h1>
          <p className="lead project-head__lead-wide">{t(p.summary)}</p>
        </Reveal>
        <Reveal delay={80}>
          <Tags items={p.tags} />
        </Reveal>
      </section>

      {p.illustration && (
        <section className="container">
          <Reveal className="case-illustration">
            <img src={mediaUrl(p.id, p.illustration)} alt={t(ui.illustrationAlt)} loading="eager" />
          </Reveal>
        </section>
      )}

      <section className="container">
        <Reveal className="arch-panel">
          <Eyebrow>{t(ui.architecture)}</Eyebrow>
          <ArchitectureDiagram blocks={p.diagram} />
          <p className="muted small">{t(ui.diagramNote)}</p>
        </Reveal>
      </section>

      <section className="container section--tight two-col">
        <Reveal>
          <Eyebrow>{t(ui.problem)}</Eyebrow>
          <p className="body-lg">{t(p.problem)}</p>
        </Reveal>
        <Reveal delay={80}>
          <Eyebrow>{t(ui.myRole)}</Eyebrow>
          <p className="body-lg">{t(p.role)}</p>
        </Reveal>
      </section>

      <section className="container section--tight">
        <Reveal>
          <Eyebrow>{t(ui.techChallenges)}</Eyebrow>
        </Reveal>
        <div className="grid grid--3 decisions">
          {p.challenges.map((c, i) => (
            <Reveal key={i} delay={i * 90} className="panel decision">
              <span className="decision__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t(c.title)}</h3>
              <p>{t(c.text)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section--tight">
        <Reveal>
          <Eyebrow>{t(ui.results)}</Eyebrow>
          <div style={{ height: 18 }} />
          <StatStrip items={p.results} big />
        </Reveal>
      </section>

      <section className="container section--tight">
        <Reveal className="nda-note">
          <NdaBadge />
          <p>{t(ui.ndaNote)}</p>
        </Reveal>
      </section>

      <section className="container section--tight">
        <Reveal className="project-foot project-foot--end">
          <NextProject index={index} />
        </Reveal>
      </section>
    </>
  )
}

export default function ProjectPage({ id }) {
  const { t } = useLang()
  const index = projects.findIndex((p) => p.id === id)
  if (index < 0) {
    return (
      <section className="container section empty-state">
        <p>{t(ui.notFound)}</p>
        <a className="btn btn--primary" href={href.home()}>
          {t(ui.backHome)}
        </a>
      </section>
    )
  }
  const p = projects[index]
  return (
    <div className="project-page" key={id}>
      <PageBar index={index} />
      {p.kind === 'robot' ? <RobotPage p={p} index={index} /> : <CasePage p={p} index={index} />}
    </div>
  )
}
