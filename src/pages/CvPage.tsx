import { useEffect } from 'react'
import { HiDownload, HiPrinter } from 'react-icons/hi'
import { profile } from '../content/profile'
import { CvDocument } from '../cv/CvDocument'
import { useT } from '../i18n/useT'
import { asset } from '../lib/url'
import { Button } from '../components/ui/Button'

export default function CvPage() {
  const t = useT()
  useEffect(() => {
    document.title = t.titles.cv
  }, [t])

  return (
    <div className="wrap cv-page">
      <header className="cv-page__head">
        <div>
          <h1 className="cv-page__title">{t.cv.title}</h1>
          <p className="cv-page__note">{t.cv.note}</p>
        </div>
        <div className="cv-page__toolbar">
          <Button variant="primary" href={asset(profile.cvFile)} download icon={<HiDownload aria-hidden />}>
            {t.cv.download}
          </Button>
          <button type="button" className="btn btn--secondary" onClick={() => window.print()}>
            <span>{t.cv.print}</span>
            <HiPrinter aria-hidden />
          </button>
        </div>
      </header>
      {/* The document itself stays English on purpose: it is what recruiters and ATS parsers read. */}
      <div className="cv-page__paper" lang="en">
        <CvDocument />
      </div>
    </div>
  )
}
