import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'
import { asset } from '../lib/url'
import { LiveDemo } from '../components/LiveDemo'
import { TextLink } from '../components/ui/TextLink'
import NotFound from './NotFound'

function Block({ title, items, text }: { title: string; items?: string[]; text?: string }) {
  return (
    <section className="story__block">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {items && (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const t = useT()
  const { projects } = useContent()
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    if (project) document.title = t.titles.project(project.name)
  }, [project, t])

  if (!project) return <NotFound />

  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]
  const [poster, ...more] = project.images

  return (
    <article className="pp">
      <header className="wrap pp__head">
        <Link to={{ pathname: '/', hash: '#work' }} className="pp__back">
          <HiArrowLeft aria-hidden /> {t.project.back}
        </Link>
        <p className="pp__meta">
          {t.work.kind[project.kind]}, {project.period}
        </p>
        <h1 className="pp__title">{project.name}</h1>
        <p className="pp__lead">{project.tagline}</p>
      </header>

      {project.demo && poster && (
        <section className="wrap pp__demo" aria-label={t.project.liveDemo}>
          <LiveDemo
            src={asset(project.demo.href)}
            title={project.name}
            poster={asset(poster.src)}
            posterAlt={poster.alt}
            note={project.demo.note}
          />
        </section>
      )}

      <div className="wrap pp__body">
        <aside className="facts" aria-label={t.project.glance}>
          <dl>
            <div>
              <dt>{t.project.kind}</dt>
              <dd>{t.project.kindProject[project.kind]}</dd>
            </div>
            <div>
              <dt>{t.project.period}</dt>
              <dd>{project.period}</dd>
            </div>
            <div>
              <dt>{t.project.stack}</dt>
              <dd className="mono">{project.tech.join(' / ')}</dd>
            </div>
            <div>
              <dt>{t.project.availability}</dt>
              <dd>{project.availability}</dd>
            </div>
            {project.links.length > 0 && (
              <div>
                <dt>{t.project.links}</dt>
                <dd>
                  <ul className="facts__links">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <TextLink href={l.href}>{l.label}</TextLink>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </aside>

        <div className="story">
          <Block title={t.project.what} text={project.overview} />
          <Block title={t.project.problem} text={project.problem} />
          <Block title={t.project.mine} items={project.contribution} />
          <Block title={project.demo ? t.project.try : t.project.functionality} items={project.features} />
          <Block title={t.project.built} items={project.implementation} />
        </div>
      </div>

      {more.length > 0 && (
        <section className="wrap pp__more" aria-label={t.project.more}>
          <h2 className="pp__more-title">{t.project.more}</h2>
          <div className="pp__shots">
            {more.map((img) => (
              <figure key={img.src} className={img.layout === 'tall' ? 'shot shot--tall' : 'shot'}>
                <img src={asset(img.src)} alt={img.alt} loading="lazy" />
                {img.caption && <figcaption>{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="wrap pp__next-wrap" aria-label={t.project.next}>
        <div className="pp__next">
          <p>{t.project.next}</p>
          <Link to={`/projects/${next.slug}`}>
            {next.name} <HiArrowRight aria-hidden />
          </Link>
        </div>
      </nav>
    </article>
  )
}
