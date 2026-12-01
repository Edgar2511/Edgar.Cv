import type { ReactNode } from 'react'
import { useT } from '../../i18n/useT'

interface Props {
  href: string
  children: ReactNode
  /** Opens in a new tab with safe rel attributes. Defaults to true for absolute URLs. */
  external?: boolean
}

export function TextLink({ href, children, external = /^https?:/.test(href) }: Props) {
  const t = useT()
  return (
    <a
      className="text-link"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external && <span className="sr-only"> {t.opensInNewTab}</span>}
    </a>
  )
}
