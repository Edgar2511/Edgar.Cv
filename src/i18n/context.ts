import { createContext, useContext } from 'react'
import type { Lang } from './lang'

export interface LangState {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const LangContext = createContext<LangState | null>(null)

export function useLang(): LangState {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
