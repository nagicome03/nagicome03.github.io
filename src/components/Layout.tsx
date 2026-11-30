import { useEffect } from 'react'
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom'
import useReveal from './useReveal'
import CursorDot from './CursorDot'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { langs, useLang } from '../i18n'

const tabs = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/projectes', key: 'nav.projects' },
  { to: '/ncm', key: 'nav.about' },
] as const

export default function Layout() {
  const { pathname, key } = useLocation()
  const { lang, setLang, t } = useLang()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  useReveal(`${key}-${lang}`)

  return (
    <>
      <CursorDot />
      <header className="site-header">
        <div className="wrap site-header__inner">
          <Link to="/" className="site-header__mark" aria-label={t('nav.home')}>
            <img src="/logo-ncm.png" alt="Ncm." width="800" height="361" />
          </Link>
          <div className="langs" role="group" aria-label={t('nav.language')}>
            {langs.map((l) => (
              <button
                key={l}
                type="button"
                className={`langs__btn ${l === lang ? 'is-active' : ''}`}
                aria-pressed={l === lang}
                onClick={() => setLang(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <nav className="tabs" aria-label={t('nav.main')}>
            {tabs.map((tab) => (
              <NavLink key={tab.to} to={tab.to} end={'end' in tab} className="tabs__tab">
                {t(tab.key)}
              </NavLink>
            ))}
            <a className="tabs__tab" href={site.cv} target="_blank" rel="noreferrer">
              CV
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p className="site-footer__question" data-reveal>
            {t('footer.question')}
          </p>
          <a className="site-footer__cta" href={`mailto:${site.email}`} data-reveal>
            {t('footer.cta')}
            <em>.</em>
          </a>
          <div className="site-footer__cols">
            <div>
              <p className="site-footer__label">{t('footer.projects')}</p>
              {projects.map((p) => (
                <Link key={p.slug} to={`/projectes/${p.slug}`}>
                  {p.title}
                </Link>
              ))}
            </div>
            <div>
              <p className="site-footer__label">{t('footer.contact')}</p>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${site.email}`}>{t('footer.email')}</a>
              <a href={site.cv} target="_blank" rel="noreferrer">
                CV
              </a>
            </div>
            <span className="site-footer__place">{site.location}</span>
          </div>
          <img className="site-footer__logo" src="/logo-ncm.png" alt="" width="800" height="361" loading="lazy" />
        </div>
      </footer>
    </>
  )
}
