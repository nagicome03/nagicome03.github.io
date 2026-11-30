import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategory, projects } from '../data/projects'
import Polaroid from '../components/Polaroid'
import Stamp from '../components/Stamp'
import SplitText from '../components/SplitText'
import NotFound from './NotFound'
import { useLang } from '../i18n'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, tr } = useLang()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />

  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const cat = getCategory(p.category)

  return (
    <article className="case wrap">
      <Link to="/projectes" className="case__back">
        {t('case.back')}
      </Link>

      <header className="case__head">
        <div className="case__file">
          <span>
            {t('case.file')} {cat.code}-{String(index + 1).padStart(2, '0')} · {tr(p.kicker)}
          </span>
          <Stamp tilt={6}>{p.draft ? t('case.draft') : tr(cat.label)}</Stamp>
        </div>
        <h1 className="case__title">
          <SplitText key={p.slug} text={p.title} stagger={30} />
        </h1>
        {p.client && <p className="case__client">{p.client}</p>}
      </header>

      <div className="case__cover" data-reveal>
        <Polaroid tone={p.tone} src={p.cover} alt={p.title} tilt={-1} clip placeholder={t('case.cover')} />
      </div>

      <section className="case__about">
        <p className="case__label" data-reveal>
          {t('case.about')}
        </p>
        <p className="case__summary" data-reveal>
          {tr(p.summary)}
        </p>
        <dl className="case__meta" data-reveal>
          <div>
            <dt>{t('case.role')}</dt>
            <dd>{tr(p.role)}</dd>
          </div>
          <div>
            <dt>{t('case.category')}</dt>
            <dd>{tr(cat.label)}</dd>
          </div>
          <div>
            <dt>{t('case.year')}</dt>
            <dd>{p.year ?? '—'}</dd>
          </div>
        </dl>
        <div className="case__tags" data-reveal>
          {tr(p.tags).map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </section>

      {p.video && (
        <figure className="case__video" data-reveal>
          <video src={p.video} autoPlay muted loop playsInline controls preload="metadata" />
          <figcaption>{t('case.prototype')}</figcaption>
        </figure>
      )}

      {p.process && (
        <ol className="case__process" aria-label={t('case.process')}>
          {tr(p.process).map((step, i) => (
            <li key={step} data-reveal style={{ '--rd': `${i * 90}ms` } as CSSProperties}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {step}
            </li>
          ))}
        </ol>
      )}

      {p.highlights && (
        <section className="case__highlights">
          <p className="case__label" data-reveal>
            {t('case.needs')}
          </p>
          <ul>
            {tr(p.highlights).map((h, i) => (
              <li key={h.title} data-reveal style={{ '--rd': `${(i % 2) * 100}ms` } as CSSProperties}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Link to={`/projectes/${next.slug}`} className="case__next">
        <span>{t('case.next')}</span>
        {next.title} →
      </Link>
    </article>
  )
}
