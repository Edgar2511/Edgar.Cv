import { Link } from 'react-router-dom'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'
import { TextLink } from './ui/TextLink'

export default function Footer() {
  const t = useT()
  const { profile } = useContent()
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>
          {t.footer.copyright(new Date().getFullYear(), profile.name)} {t.footer.fonts}
        </p>
        <p className="footer__links">
          <Link className="text-link" to="/playground">
            {t.playground.title}
          </Link>
          <TextLink href={profile.github}>GitHub</TextLink>
          <TextLink href={profile.linkedin}>LinkedIn</TextLink>
        </p>
      </div>
    </footer>
  )
}
