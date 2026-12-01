import { useEffect, useRef, useState } from 'react'
import { HiCheck, HiTranslate } from 'react-icons/hi'
import { useLang } from '../../i18n/context'
import { LANGS } from '../../i18n/lang'
import { useT } from '../../i18n/useT'

/** Language picker: a compact button that opens a short list. Each language is named in itself. */
export function LanguageMenu() {
  const { lang, setLang } = useLang()
  const t = useT()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[2]

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="lang" ref={root}>
      <button
        ref={button}
        type="button"
        className="icon-btn lang__btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${t.language}: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
      >
        <HiTranslate size={18} aria-hidden />
        <span className="lang__code" aria-hidden="true">
          {current.short}
        </span>
      </button>

      {open && (
        <ul id="lang-menu" className="lang__menu">
          {LANGS.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                lang={l.code}
                className="lang__opt"
                aria-current={l.code === lang ? 'true' : undefined}
                onClick={() => {
                  setLang(l.code)
                  setOpen(false)
                  button.current?.focus()
                }}
              >
                <span>{l.label}</span>
                {l.code === lang && <HiCheck aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
