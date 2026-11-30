import type { CSSProperties } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { categories, getCategory, projects, type Category } from '../data/projects'
import Polaroid from '../components/Polaroid'
import SplitText from '../components/SplitText'
import Rich from '../components/Rich'
import { useLang } from '../i18n'

export default function Archive() {
  const { t, tr } = useLang()
  const [params, setParams] = useSearchParams()
  const active = (params.get('c') as Category | null) ?? null
  const list = active ? projects.filter((p) => p.category === active) : projects

  const select = (id: Category | null) => setParams(id ? { c: id } : {}, { replace: true })

  return (
    <section className="archive wrap">
      <h1 className="archive__title">
        <SplitText key={t('nav.projects')} text={t('nav.projects')} />
        <em>*</em>
      </h1>

      <div className="archive__filters tabs" role="tablist" aria-label={t('projects.filter')}>
        <button role="tab" aria-selected={!active} className={`tabs__tab ${!active ? 'active' : ''}`} onClick={() => select(null)}>
          {t('projects.all')}
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={active === c.id}
            className={`tabs__tab ${active === c.id ? 'active' : ''}`}
            onClick={() => select(c.id)}
          >
            {tr(c.label)}
          </button>
        ))}
      </div>

      <ol className="index">
        {list.map((p, i) => (
          <li key={p.slug} data-reveal style={{ '--rd': `${i * 70}ms` } as CSSProperties}>
            <Link to={`/projectes/${p.slug}`} className="index__row">
              <span className="index__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="index__title">{p.title}</span>
              <span className="index__cat">{tr(getCategory(p.category).label)}</span>
              <span className="index__year">{tr(p.kicker)}</span>
              <Polaroid className="index__peek" tone={p.tone} src={p.cover} tilt={4} placeholder={tr(p.kicker)} />
            </Link>
          </li>
        ))}
      </ol>

      {list.length === 0 && (
        <Rich as="p" className="archive__empty" html={t('projects.empty')} data-reveal />
      )}
    </section>
  )
}
