import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'

export default function About() {
  const t = useT()
  const { profile, focus } = useContent()
  const [lead, ...rest] = profile.summary
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <h2 id="about-title" className="about__title">
          {t.about.title}
        </h2>
        <div className="about__body">
          <p className="about__lead">{lead}</p>
          {rest.map((p) => (
            <p key={p} className="about__more">
              {p}
            </p>
          ))}
          <ul className="about__focus" aria-label={t.about.focus}>
            {focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
