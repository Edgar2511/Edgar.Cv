import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'signal' | 'light'

interface CommonProps {
  variant?: Variant
  children: ReactNode
  icon?: ReactNode
}

type ButtonProps =
  | (CommonProps & { to: string; href?: never; download?: never })
  | (CommonProps & { href: string; download?: boolean | string; to?: never })

/** One button style for router links, in-page anchors and file downloads. */
export function Button({ variant = 'primary', children, icon, ...rest }: ButtonProps) {
  const className = `btn btn--${variant}`
  const content = (
    <>
      <span>{children}</span>
      {icon}
    </>
  )
  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} className={className}>
        {content}
      </Link>
    )
  }
  const { href, download } = rest as { href: string; download?: boolean | string }
  return (
    <a href={href} className={className} download={download}>
      {content}
    </a>
  )
}
