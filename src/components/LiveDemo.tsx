import { useState } from 'react'
import { HiExternalLink, HiPlay } from 'react-icons/hi'
import { useT } from '../i18n/useT'

interface Props {
  /** URL of the demo build (same origin). */
  src: string
  title: string
  /** Real screenshot of the demo, shown until the visitor launches it. */
  poster: string
  posterAlt: string
  note: string
}

type Device = 'desktop' | 'phone'

/**
 * Runs the real demo build inside the page. The iframe is created only after the visitor asks for it, so
 * the page stays light, and the Phone option narrows the frame to 390px so the app switches to its own
 * mobile layout.
 */
export function LiveDemo({ src, title, poster, posterAlt, note }: Props) {
  const t = useT()
  const [launched, setLaunched] = useState(false)
  const [device, setDevice] = useState<Device>('desktop')

  return (
    <div className="demo">
      <div className="demo__bar">
        <p className="demo__note">{note}</p>
        <div className="demo__tools">
          <div className="seg" role="group" aria-label={t.demo.previewSize}>
            {(['desktop', 'phone'] as const).map((d) => (
              <button key={d} type="button" className="seg__btn" aria-pressed={device === d} onClick={() => setDevice(d)}>
                {d === 'desktop' ? t.demo.desktop : t.demo.phone}
              </button>
            ))}
          </div>
          <a className="text-link" href={src} target="_blank" rel="noopener noreferrer">
            {t.demo.fullScreen} <HiExternalLink aria-hidden />
            <span className="sr-only"> {t.opensInNewTab}</span>
          </a>
        </div>
      </div>

      <div className={`demo__stage demo__stage--${device}`}>
        {launched ? (
          <iframe key={device} className="demo__iframe" src={src} title={t.demo.frameTitle(title)} />
        ) : (
          <button type="button" className="demo__poster" onClick={() => setLaunched(true)}>
            <img src={poster} alt={posterAlt} width={1440} height={900} />
            <span className="demo__launch">
              <HiPlay aria-hidden /> {t.demo.launch}
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
