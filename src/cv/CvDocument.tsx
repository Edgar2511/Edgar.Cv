import { education, languages, skills } from '../content/skills'
import { experience } from '../content/experience'
import { profile } from '../content/profile'
import { projects } from '../content/projects'

/**
 * Single-column, text-first CV. No tables, icons or images so that PDF
 * parsers and ATS extract it in reading order. It is rendered by the /cv page
 * and by scripts/generate-cv-pdf.tsx, so both always match the content files.
 * This module must not import CSS or browser-only APIs (it runs in Node).
 */
export function CvDocument({ phone }: { phone?: string }) {
  const contact = [
    profile.location,
    profile.email,
    ...(phone ? [phone] : []),
    profile.linkedin.replace('https://', ''),
    profile.github.replace('https://', ''),
  ]

  return (
    <article className="cv-doc">
      <header className="cv-doc__header">
        <h1>{profile.name}</h1>
        <p className="cv-doc__title">{profile.title} | React, TypeScript, Next.js</p>
        <p className="cv-doc__contact">{contact.join(' | ')}</p>
        <p className="cv-doc__contact">Portfolio: {profile.siteUrl.replace('https://', '')}</p>
      </header>

      <section>
        <h2>Summary</h2>
        {profile.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((job) => (
          <div key={job.id} className="cv-doc__entry">
            <div className="cv-doc__row">
              <h3>
                {job.role}, {job.company}
              </h3>
              <span className="cv-doc__date">{job.period}</span>
            </div>
            <ul>
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="cv-doc__tech">Technologies: {job.tech.join(', ')}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Projects</h2>
        {projects.map((p) => (
          <div key={p.slug} className="cv-doc__entry cv-doc__entry--compact">
            <p>
              <strong>{p.name}</strong> ({p.kind.toLowerCase()} project, {p.period}): {p.tagline}
              {p.demo && ` Live demo: ${profile.siteUrl.replace('https://', '')}${p.demo.href}`}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="cv-doc__skills">
          {skills.map((g) => (
            <li key={g.label}>
              <strong>{g.label}:</strong> {g.items.join(', ')}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Education</h2>
        {education.map((e) => (
          <div key={e.institution} className="cv-doc__row">
            <p>
              <strong>{e.degree}</strong>, {e.institution}, {e.faculty}
            </p>
            <span className="cv-doc__date">{e.period}</span>
          </div>
        ))}
      </section>

      <section>
        <h2>Languages</h2>
        <p>{languages.map((l) => `${l.name} (${l.level})`).join(', ')}</p>
      </section>
    </article>
  )
}
