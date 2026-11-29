import { useEffect } from 'react'
import site from '../data/site'
import { ui, useLang } from '../lib/i18n'
import { assetUrl, mediaUrl } from '../lib/router'
import Carousel from '../components/Carousel'
import Hero from '../components/Hero'
import { Eyebrow, Media, Reveal, StatStrip } from '../components/Common'

export default function Home({ section }) {
  const { t, lang } = useLang()

  useEffect(() => {
    if (!section) return
    const el = document.getElementById(section)
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [section])

  return (
    <>
      <Hero />

      <section className="container section--tight">
        <Reveal>
          <StatStrip items={site.stats} />
        </Reveal>
      </section>

      <section id="work" className="section section--band">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <Eyebrow>{t(ui.selectedWork)}</Eyebrow>
            <h2>{t(ui.projects)}</h2>
          </Reveal>
          <Reveal delay={100}>
            <Carousel />
          </Reveal>
        </div>
      </section>

      <section className="section container">
        <Reveal className="section-head section-head--split">
          <div>
            <Eyebrow>{t(ui.whatIWorkWith)}</Eyebrow>
            <h2>{t(ui.skills)}</h2>
          </div>
          <p>{t(ui.skillsIntro)}</p>
        </Reveal>
        <div className="grid grid--4">
          {site.skills.map((s, i) => (
            <Reveal key={i} delay={i * 80} className="panel skill">
              <div className="skill__title">{t(s.title)}</div>
              <ul>
                {t(s.items).map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section--tight">
        <Reveal>
          <Eyebrow>{t(ui.competitions)}</Eyebrow>
          <div style={{ height: 18 }} />
          <StatStrip items={site.achievements} big />
        </Reveal>
      </section>

      <section id="about" className="section container">
        <div className="about">
          <Reveal className="about__media">
            <Media
              src={mediaUrl('profile', 'portrait.jpg')}
              label={{ en: 'Pedro Villalobos', es: 'Pedro Villalobos' }}
              ratio="4 / 5"
              pos="48% 50%"
            />
            <Media
              className="about__bench"
              src={mediaUrl('profile', 'bench.jpg')}
              label={{ en: 'At a robotics competition with the CRAUC team', es: 'En una competencia de robótica con el equipo CRAUC' }}
              ratio="4 / 3"
              pos="50% 45%"
            />
          </Reveal>
          <div className="about__copy">
            <Reveal>
              <Eyebrow>{t(ui.aboutEyebrow)}</Eyebrow>
              <h2>{t(ui.aboutTitle)}</h2>
              {t(site.about).map((p) => (
                <p key={p.slice(0, 20)} className="lead">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal delay={80}>
              <h3 className="about__sub">{t(ui.experience)}</h3>
              <ol className="timeline">
                {site.experience.map((e) => (
                  <li key={e.company}>
                    <div className="timeline__head">
                      <span className="timeline__role">{t(e.role)}</span>
                      <span className="timeline__period">{t(e.period)}</span>
                    </div>
                    <div className="timeline__company">{e.company}</div>
                    <p>{t(e.text)}</p>
                  </li>
                ))}
              </ol>
              <div className="about__langs">
                <span>{t(ui.languages)}</span>
                {t(site.languages)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="section container">
        <Reveal className="contact">
          <div className="contact__glow" aria-hidden="true" />
          <div className="contact__copy">
            <h2>{t(ui.contactTitle)}</h2>
            <p>{t(ui.contactText)}</p>
          </div>
          <div className="contact__actions">
            <a className="btn btn--primary btn--lg" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="contact__links">
              {site.linkedin && (
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={assetUrl(site.cv[lang])} download>
                CV (PDF)
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
