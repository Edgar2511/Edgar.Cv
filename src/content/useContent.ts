import { useLang } from '../i18n/context'
import { getContent, type LocalizedContent } from './translations/localize'

/** The portfolio content in the current language. The ATS CV never uses this: it stays English. */
export function useContent(): LocalizedContent {
  return getContent(useLang().lang)
}
