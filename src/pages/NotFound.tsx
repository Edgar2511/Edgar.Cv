import { useEffect } from 'react'
import { useT } from '../i18n/useT'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  const t = useT()
  useEffect(() => {
    document.title = t.titles.notFound
  }, [t])
  return (
    <section className="wrap lost">
      <p className="lost__code" aria-hidden="true">
        404
      </p>
      <h1 className="lost__title">{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Button to="/">{t.notFound.back}</Button>
    </section>
  )
}
