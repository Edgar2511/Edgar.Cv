import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import { projectUses } from '../content/tech'
import type { Project } from '../content/types'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'
import { asset } from '../lib/url'

interface Props {
  /** Active technology filter; projects that do not use it are dimmed. */
  lens: string | null
}

export default function Work({ lens }: Props) {
  const t = useT()
  const { projects } = useContent()
  const featured = projects.filter((p) => p.demo)
  const others = projects.filter((p) => !p.demo)
  const dim = (p: Project) => (lens && !projectUses(p, lens) ? ' is-dim' : '')

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="work__head">
          <h2 id="work-title" className="work__title">
            {t.work.title}
          </h2>
          <p className="work__sub">
            {t.work.sub}
          </p>
        </header>

        <div className="features">
          {featured.map((p, i) => (
            <article key={p.slug} className={`feature${i % 2 ? ' feature--flip' : ''}${dim(p)}`}>
              <div className="feature__text">
                <p className="feature__meta">
                  {t.work.kind[p.kind]}, {p.period}
                </p>
                <h3 className="feature__name">
                  <Link to={`/projects/${p.slug}`}>{p.name}</Link>
                </h3>
                <p className="feature__tagline">{p.tagline}</p>
                <p className="feature__stack">{p.tech.slice(0, 6).join(' / ')}</p>
                <div className="feature__links">
                  <Link className="btn btn--primary" to={`/projects/${p.slug}`}>
                    <span>{t.work.tryIt}</span>
                    <HiArrowRight aria-hidden />
                  </Link>
                  <a className="text-link" href={asset(p.demo!.href)} target="_blank" rel="noopener noreferrer">
                    {t.work.fullScreen}
                    <span className="sr-only"> {t.opensInNewTab}</span>
                  </a>
                </div>
              </div>

              <Link to={`/projects/${p.slug}`} className="frame feature__frame" tabIndex={-1} aria-hidden="true">
                <span className="frame__bar">
                  <span className="frame__path">{p.demo!.href}</span>
                </span>
                <img src={asset(p.images[0].src)} alt="" loading="lazy" width={1440} height={900} />
              </Link>
            </article>
          ))}
        </div>

        <div className="index">
          <h3 className="index__title">{t.work.also}</h3>
          <ul className="index__list">
            {others.map((p) => (
              <li key={p.slug} className={`index__item${dim(p)}`}>
                <Link to={`/projects/${p.slug}`} className="index__row">
                  <span className="index__name">{p.name}</span>
                  <span className="index__tagline">{p.tagline}</span>
                  <span className="index__period mono">{p.period}</span>
                  <HiArrowRight className="index__arrow" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="work__more">
          {t.playground.workLead}{' '}
          <Link className="text-link" to="/playground">
            {t.playground.title}
            <HiArrowRight aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  )
}
