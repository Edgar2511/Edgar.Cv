import { useEffect, useState } from 'react'
import { useT } from '../i18n/useT'
import About from '../sections/About'
import Contact from '../sections/Contact'
import Experience from '../sections/Experience'
import Hero from '../sections/Hero'
import Skills from '../sections/Skills'
import Work from '../sections/Work'

export default function Home() {
  const t = useT()
  // The technology filter is shared so the Work section can dim projects that do not use it.
  const [lens, setLens] = useState<string | null>(null)

  useEffect(() => {
    document.title = t.titles.home
  }, [t])

  return (
    <>
      <Hero />
      <About />
      <Work lens={lens} />
      <Experience lens={lens} onLens={setLens} />
      <Skills />
      <Contact />
    </>
  )
}
