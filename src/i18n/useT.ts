import { useLang } from './context'
import { ui, type UiStrings } from './ui'

/** The interface strings for the current language. */
export function useT(): UiStrings {
  return ui[useLang().lang]
}
