export type Lang = 'hy' | 'ru' | 'en'

/** Order shown in the menu. `label` is always written in its own language. */
export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: 'hy', label: 'Հայերեն', short: 'HY' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
]

export const STORAGE_KEY = 'lang'

export const isLang = (v: unknown): v is Lang => v === 'hy' || v === 'ru' || v === 'en'

export function readSavedLang(): Lang | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return isLang(v) ? v : null
  } catch {
    return null
  }
}

/** A saved choice wins; otherwise follow the browser's language list; otherwise English. */
export function detectLang(): Lang {
  const saved = readSavedLang()
  if (saved) return saved
  const preferred = typeof navigator !== 'undefined' ? (navigator.languages?.length ? navigator.languages : [navigator.language]) : []
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return 'en'
}
