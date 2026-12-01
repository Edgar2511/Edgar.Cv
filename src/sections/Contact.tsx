import { useState } from 'react'
import { HiCheck, HiClipboardCopy } from 'react-icons/hi'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'

export default function Contact() {
  const t = useT()
  const { profile } = useContent()
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const finish = (next: 'copied' | 'failed') => {
    setState(next)
    window.setTimeout(() => setState('idle'), 2600)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      finish('copied')
      return
    } catch {
      /* fall through to the legacy path */
    }
    try {
      const area = document.createElement('textarea')
      area.value = profile.email
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      area.remove()
      finish(ok ? 'copied' : 'failed')
    } catch {
      finish('failed')
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="contact__title">
          {t.contact.title}
        </h2>
        <p className="contact__lead">
          {t.contact.lead}
        </p>

        <a className="contact__mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <div className="contact__row">
          <button type="button" className="btn btn--signal" onClick={copy}>
            <span>{state === 'copied' ? t.contact.copied : state === 'failed' ? t.contact.failed : t.contact.copy}</span>
            {state === 'copied' ? <HiCheck aria-hidden /> : <HiClipboardCopy aria-hidden />}
          </button>
          <span className="sr-only" role="status">
            {state === 'copied' ? t.contact.copiedStatus : state === 'failed' ? t.contact.failedStatus : ''}
          </span>
          <ul className="contact__links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> {t.opensInNewTab}</span>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub<span className="sr-only"> {t.opensInNewTab}</span>
              </a>
            </li>
            <li>{profile.location}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
