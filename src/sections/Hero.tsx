import type { CSSProperties } from 'react'
import { HiArrowDown, HiDownload } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'
import { asset } from '../lib/url'
import { Button } from '../components/ui/Button'

/** One word of the name, set letter by letter so each letter can rise and widen in sequence. */
function Word({ text, from }: { text: string; from: number }) {
  return (
    <span className="name__word" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className="name__ch" style={{ '--i': from + i } as CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const t = useT()
  const { profile } = useContent()
  const [first, last] = profile.name.split(' ')
  return (
    <section id="hero" className="hero" aria-labelledby="hero-name">
      <div className="wrap hero__inner">
        <p className="hero__where">
          {profile.where}
        </p>

        <h1 id="hero-name" className="hero__name" aria-label={profile.name}>
          <Word text={first} from={0} />
          {' '}
          <Word text={last} from={first.length} />
        </h1>

        <div className="hero__foot">
          <div className="hero__lede">
            <p className="hero__stack">{profile.stackLine}</p>
            <p className="hero__intro">{profile.intro}</p>
          </div>

          <div className="hero__actions">
            <div className="hero__buttons">
              <Button variant="signal" href={asset(profile.cvFile)} download icon={<HiDownload aria-hidden />}>
                {t.hero.download}
              </Button>
              <Button variant="light" href="#work" icon={<HiArrowDown aria-hidden />}>
                {t.hero.seeWork}
              </Button>
            </div>
            <ul className="hero__social" aria-label={t.hero.profiles}>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <FaLinkedinIn aria-hidden /> LinkedIn<span className="sr-only"> {t.opensInNewTab}</span>
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden /> GitHub<span className="sr-only"> {t.opensInNewTab}</span>
                </a>
              </li>
              <li>
                <a href="#contact">{t.hero.contact}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
