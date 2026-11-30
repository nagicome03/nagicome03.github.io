import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import Polaroid from '../components/Polaroid'
import Stamp from '../components/Stamp'
import SplitText from '../components/SplitText'
import Marquee from '../components/Marquee'
import Greeting from '../components/Greeting'
import Rich from '../components/Rich'
import { getCategory, projects, tools } from '../data/projects'
import { useLang } from '../i18n'

const d = (ms: number) => ({ '--rd': `${ms}ms` }) as CSSProperties

export default function Home() {
  const { t, tr } = useLang()
  return (
    <>
      <section className="hero wrap">
        <p className="hero__meta" data-reveal>
          <Greeting />
          <span>Roses · Girona</span>
        </p>

        <h1 className="hero__title">
          <SplitText className="hero__first" text="Nayeli" delay={150} />
          <SplitText className="hero__last" text="Córdova" delay={500} stagger={35} />
        </h1>

        <Rich as="p" className="hero__line" html={t('hero.role')} data-reveal style={d(900)} />

        <Stamp className="hero__stamp" tilt={-12} animateDelay={1300}>
          {t('hero.available')}
        </Stamp>

        <div className="hero__photo" data-reveal="drop" style={d(1000)}>
          <Polaroid src="/img/nayeli.jpg" alt="Nayeli Córdova" tilt={5} clip caption={t('hero.caption')} />
        </div>

        <span className="hero__scroll" aria-hidden="true">
          scroll ↓
        </span>
      </section>

      <Marquee items={t('marquee').split('|')} />

      {/* Projects appear one by one: each sheet is sticky and the next one piles on top. */}
      <section className="stack" aria-labelledby="stack-title">
        <div className="wrap">
          <h2 id="stack-title" className="stack__title" data-reveal>
            {t('home.projects')}
            <em>.</em>
          </h2>
        </div>

        <ol className="stack__list wrap">
          {projects.map((p, i) => (
            <li key={p.slug} className="stack__item" style={{ '--i': i } as CSSProperties}>
              <Link to={`/projectes/${p.slug}`} className="sheet">
                <span className="sheet__num">
                  {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                <span className="sheet__cat">{tr(getCategory(p.category).label)}</span>
                <span className="sheet__year">{tr(p.kicker)}</span>
                <span className="sheet__title">{p.title}</span>
                <span className="sheet__summary">{p.client ?? tr(p.role)}</span>
                <span className="sheet__tags">
                  {tr(p.tags)
                    .slice(0, 3)
                    .map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                </span>
                <Polaroid
                  className="sheet__photo"
                  tone={p.tone}
                  src={p.cover}
                  alt={p.title}
                  tilt={i % 2 ? 4 : -3}
                  clip
                  placeholder={tr(p.kicker)}
                />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="manifesto wrap" aria-label={t('home.howLabel')}>
        <Rich as="p" className="manifesto__quote" html={t('home.quote')} data-reveal="wipe" />
        <div className="manifesto__body">
          <div data-reveal="left">
            <Polaroid src="/img/nayeli.jpg" alt="" tilt={-3} clip />
          </div>
          <div className="manifesto__text" data-reveal style={d(150)}>
            <p>{t('home.how')}</p>
            <Link to="/ncm" className="link-arrow">
              {t('home.meet')}
            </Link>
          </div>
        </div>
      </section>

      <section className="tools wrap" aria-labelledby="tools-title">
        <header className="section-head">
          <h2 id="tools-title">
            {t('home.tools')}
            <em>.</em>
          </h2>
          <span className="section-head__link">{String(tools.length).padStart(2, '0')}</span>
        </header>
        <ul className="tools__list">
          {tools.map((tool) => (
            <li key={tool.name}>
              <span className="tools__name">{tool.name}</span>
              <span className="tools__use">{tr(tool.use)}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
