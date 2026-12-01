import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'

export default function Skills() {
  const t = useT()
  const { skills, education, languages } = useContent()
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="skills__title">
          {t.skills.title}
        </h2>
        <dl className="skills__list">
          {skills.map((group) => (
            <div key={group.label} className="skills__row">
              <dt>{group.label}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>

        <div className="learn">
          {education.map((e) => (
            <div key={e.institution} className="learn__block">
              <h3>{t.skills.education}</h3>
              <p className="learn__main">{e.degree}</p>
              <p>
                {e.institution}, {e.faculty}
              </p>
              <p className="mono">{e.period}</p>
            </div>
          ))}
          <div className="learn__block">
            <h3>{t.skills.languages}</h3>
            <ul>
              {languages.map((l) => (
                <li key={l.name}>
                  <span className="learn__main">{l.name}</span> <span>{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
