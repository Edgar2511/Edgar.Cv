import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'
import { asset } from '../lib/url'
import { TextLink } from '../components/ui/TextLink'

export default function Playground() {
  const t = useT()
  const { playground } = useContent()
  const groups = (['vanilla', 'app'] as const).map((kind) => ({ kind, items: playground.filter((item) => item.kind === kind) }))

  useEffect(() => {
    document.title = t.titles.playground
  }, [t])

  return (
    <article className="pg">
      <header className="wrap pg__head">
        <Link to={{ pathname: '/', hash: '#work' }} className="pp__back">
          <HiArrowLeft aria-hidden /> {t.playground.back}
        </Link>
        <h1 className="pp__title">{t.playground.title}</h1>
        <p className="pp__lead">{t.playground.lead}</p>
      </header>

      <div className="wrap">
        {groups.map(({ kind, items }) => (
          <section key={kind} className="pg__group" aria-labelledby={`pg-${kind}`}>
            <header className="pg__group-head">
              <h2 id={`pg-${kind}`} className="pg__group-title">
                {t.playground.groups[kind].title}
              </h2>
              <p className="pg__group-sub">{t.playground.groups[kind].sub}</p>
            </header>
            <ul className="features pg__list">
              {items.map((item, i) => (
                <li key={item.slug} className={`feature pg__item${i % 2 ? ' feature--flip' : ''}`}>
                  <div className="feature__text">
                    <p className="feature__meta">
                      {t.playground.kind[item.kind]}, {item.year}
                    </p>
                    <h3 className="feature__name">
                      <a href={asset(item.demoHref)} target="_blank" rel="noopener noreferrer">
                        {item.name}
                        <span className="sr-only"> {t.opensInNewTab}</span>
                      </a>
                    </h3>
                    <p className="feature__tagline">{item.description}</p>
                    {item.note && <p className="pg__note">{item.note}</p>}
                    <p className="feature__stack">{item.tech.join(' / ')}</p>
                    {item.credit && <p className="pg__credit">{item.credit}</p>}
                    <div className="feature__links">
                      <a className="btn btn--primary" href={asset(item.demoHref)} target="_blank" rel="noopener noreferrer">
                        <span>{t.playground.open}</span>
                        <HiArrowRight aria-hidden />
                        <span className="sr-only">
                          {' '}
                          {item.name} {t.opensInNewTab}
                        </span>
                      </a>
                      <TextLink href={item.github}>
                        {t.playground.source}
                        <span className="sr-only">: {item.name}</span>
                      </TextLink>
                    </div>
                  </div>

                  <a
                    href={asset(item.demoHref)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="frame feature__frame"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <span className="frame__bar">
                      <span className="frame__path">{item.demoHref}</span>
                    </span>
                    <img src={asset(item.image)} alt="" loading="lazy" width={1440} height={900} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  )
}
