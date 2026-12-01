import { Fragment, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'
import { useContent } from '../content/useContent'
import { useT } from '../i18n/useT'
import { LanguageMenu } from './ui/LanguageMenu'
import { ThemeToggle } from './ui/ThemeToggle'

const navIds = ['work', 'experience', 'skills', 'contact'] as const

export default function Header() {
  const t = useT()
  const { profile } = useContent()
  const navItems = navIds.map((id) => ({ id, label: t.nav[id] }))
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // The menu is open only for the page it was opened on, so navigating closes it.
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const [pastHero, setPastHero] = useState(false)

  // Transparent over the cobalt hero, solid once it has scrolled away.
  useEffect(() => {
    if (!isHome) return
    const hero = document.getElementById('hero')
    if (!hero) return
    const io = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: '-64px 0px 0px 0px',
    })
    io.observe(hero)
    return () => io.disconnect()
  }, [isHome])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenPath(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const overHero = isHome && !pastHero && !open
  const close = () => setOpenPath(null)

  return (
    <header className={`header${overHero ? ' header--over' : ''}`}>
      <div className="wrap header__inner">
        <Link to="/" className="header__brand" aria-label={t.homeAria(profile.name)} onClick={close}>
          {profile.name}
        </Link>

        <nav className="header__nav" aria-label={t.nav.primary}>
          {navItems.map((item) => (
            <Fragment key={item.id}>
              <Link to={{ pathname: '/', hash: `#${item.id}` }} className="header__link">
                {item.label}
              </Link>
              {item.id === 'work' && (
                <NavLink to="/playground" className="header__link">
                  {t.nav.playground}
                </NavLink>
              )}
            </Fragment>
          ))}
          <NavLink to="/cv" className="header__link">
            {t.nav.cv}
          </NavLink>
        </nav>

        <div className="header__actions">
          <LanguageMenu />
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn header__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.menu.close : t.menu.open}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <HiX size={22} aria-hidden /> : <HiMenu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <nav className="wrap mobile-menu__nav" aria-label={t.nav.mobile}>
            {navItems.map((item) => (
              <Fragment key={item.id}>
                <Link to={{ pathname: '/', hash: `#${item.id}` }} className="mobile-menu__link" onClick={close}>
                  {item.label}
                </Link>
                {item.id === 'work' && (
                  <Link to="/playground" className="mobile-menu__link" onClick={close}>
                    {t.nav.playground}
                  </Link>
                )}
              </Fragment>
            ))}
            <Link to="/cv" className="mobile-menu__link" onClick={close}>
              {t.nav.cv}
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
