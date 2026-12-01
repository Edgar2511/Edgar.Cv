import { useEffect, useState } from 'react'
import { HiMoon, HiSun } from 'react-icons/hi'
import { useT } from '../../i18n/useT'

type Theme = 'light' | 'dark'

const systemTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

const initialTheme = (): Theme => {
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'light' || attr === 'dark' ? attr : systemTheme()
}

export function ThemeToggle() {
  const t = useT()
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    const saved = (() => {
      try {
        return localStorage.getItem('theme')
      } catch {
        return null
      }
    })()
    if (saved !== 'light' && saved !== 'dark') {
      // Follow the OS until the visitor picks explicitly.
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const onChange = () => setTheme(systemTheme())
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
    >
      {theme === 'dark' ? <HiSun size={20} aria-hidden /> : <HiMoon size={20} aria-hidden />}
    </button>
  )
}
