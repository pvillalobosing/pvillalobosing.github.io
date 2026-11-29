import { useEffect, useState } from 'react'
import site from '../data/site'
import { ui, useLang } from '../lib/i18n'
import { assetUrl, href } from '../lib/router'

const YEAR = new Date().getFullYear()

export function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang-toggle" role="group" aria-label="Language">
      {['en', 'es'].map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Header() {
  const { t, lang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  const links = [
    { s: 'work', label: ui.projects },
    { s: 'about', label: ui.about },
    { s: 'contact', label: ui.contact },
  ]

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container site-header__inner">
        <a className="logo" href={href.home()} aria-label={site.name}>
          <span className="logo__mark">{site.initials}</span>
          <span className="logo__name">{site.name}</span>
        </a>

        <button className="menu-btn" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>

        <nav className="site-nav">
          {links.map((l) => (
            <a key={l.s} href={href.section(l.s)}>
              {t(l.label)}
            </a>
          ))}
          <LangToggle />
          <a className="btn btn--primary btn--sm" href={assetUrl(site.cv[lang])} download>
            {t(ui.downloadCv)}
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="logo logo--small">
          <span className="logo__mark">{site.initials}</span>
          <span className="logo__name">{site.name}</span>
        </div>
        <span className="site-footer__note">
          © {YEAR} · {t(ui.builtWith)}
        </span>
        <div className="site-footer__links">
          <a href={`mailto:${site.email}`}>Email</a>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
