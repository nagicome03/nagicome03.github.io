import type { CSSProperties } from 'react'
import Polaroid from '../components/Polaroid'
import Stamp from '../components/Stamp'
import SplitText from '../components/SplitText'
import { education, facts, intro, sections } from '../data/about'
import { site } from '../data/site'
import { useLang } from '../i18n'

export default function About() {
  const { lang, t, tr } = useLang()
  return (
    <section className="about wrap">
      <h1 className="about__title">
        <SplitText className="about__serif" text="Nayeli" />
        <SplitText text="Córdova Mendoza" delay={300} stagger={30} />
      </h1>

      <div className="about__top">
        <div>
          <dl className="about__facts" data-reveal>
            {facts.map((f) => (
              <div key={f.label.ca}>
                <dt>{tr(f.label)}</dt>
                <dd>{tr(f.value)}</dd>
              </div>
            ))}
          </dl>
          <p className="about__intro" data-reveal>
            {tr(intro)}
          </p>
          <a className="about__cv" href={site.cv} target="_blank" rel="noreferrer" data-reveal>
            {t('about.cv')}
          </a>
        </div>
        <div className="about__photo" data-reveal="drop">
          <Polaroid src="/img/nayeli.jpg" alt="Nayeli Córdova" tilt={3} clip caption={t('about.caption')} />
          <Stamp className="about__stamp" tilt={-10} animateDelay={900}>
            {t('hero.available')}
          </Stamp>
        </div>
      </div>

      {/* Long texts live in folders you open on demand, so the page stays light. */}
      <div className="about__folders">
        {tr(sections).map((s, i) => (
          <details key={`${lang}-${i}`} className="drawer" data-reveal style={{ '--rd': `${i * 60}ms` } as CSSProperties}>
            <summary>
              <span className="drawer__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="drawer__title">{s.title}</span>
              <span className="drawer__icon" aria-hidden="true" />
            </summary>
            <div className="drawer__body">{s.body}</div>
          </details>
        ))}
      </div>

      <h2 className="about__h2" data-reveal>
        {t('about.education')}
        <em>.</em>
      </h2>
      <ol className="about__files">
        {education.map((f) => (
          <li key={f.year} data-reveal>
            <span className="about__year">{f.year}</span>
            <span className="about__file-title">{tr(f.title)}</span>
            <span className="about__place">{f.place}</span>
            <span className="about__tag">{tr(f.tag)}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
