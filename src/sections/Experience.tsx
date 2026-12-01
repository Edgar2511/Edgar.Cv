import { Link } from 'react-router-dom'
import { jobUses, lensTechnologies } from '../content/tech'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'

interface Props {
  lens: string | null
  onLens: (tech: string | null) => void
}

const startYear = (period: string) => period.match(/\d{4}/)?.[0] ?? ''

export default function Experience({ lens, onLens }: Props) {
  const t = useT()
  const { experience, projects } = useContent()
  const matching = lens ? experience.filter((j) => jobUses(j, lens)).length : experience.length

  return (
    <section id="experience" className="xp" aria-labelledby="xp-title">
      <div className="wrap">
        <header className="xp__head">
          <h2 id="xp-title" className="xp__title">
            {t.experience.title}
          </h2>
          <div className="lens" role="group" aria-label={t.experience.filter}>
            <p className="lens__hint">{t.experience.hint}</p>
            <ul className="lens__chips">
              {lensTechnologies.map((tech) => (
                <li key={tech}>
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={lens === tech}
                    onClick={() => onLens(lens === tech ? null : tech)}
                  >
                    {tech}
                  </button>
                </li>
              ))}
            </ul>
            <p className="lens__status" role="status">
              {lens ? t.experience.status(matching, experience.length, lens) : ''}
            </p>
          </div>
        </header>

        <ol className="xp__list">
          {experience.map((job) => {
            const hit = !lens || jobUses(job, lens)
            return (
              <li key={job.id} className={`job${hit ? '' : ' is-dim'}`}>
                <div className="job__when">
                  <span className="job__year" aria-hidden="true">
                    {startYear(job.period)}
                  </span>
                  <span className="job__period mono">{job.period}</span>
                </div>
                <div className="job__main">
                  <h3 className="job__role">
                    {job.role}, <span>{job.company}</span>
                  </h3>
                  <p className="job__summary">{job.summary}</p>
                  <ul className="job__bullets">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <p className="job__tech mono">
                    {job.tech.map((tech, i) => (
                      <span key={tech}>
                        {i > 0 && ' / '}
                        {lens === tech ? <mark>{tech}</mark> : tech}
                      </span>
                    ))}
                    {lens && hit && !job.tech.includes(lens) && (
                      <span>
                        {' / '}
                        <mark>{lens}</mark>
                      </span>
                    )}
                  </p>
                  {job.projectSlugs && (
                    <p className="job__projects">
                      {t.experience.related}{' '}
                      {job.projectSlugs.map((slug, i) => {
                        const project = projects.find((p) => p.slug === slug)
                        if (!project) return null
                        return (
                          <span key={slug}>
                            {i > 0 && ', '}
                            <Link className="text-link" to={`/projects/${slug}`}>
                              {project.name}
                            </Link>
                          </span>
                        )
                      })}
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
