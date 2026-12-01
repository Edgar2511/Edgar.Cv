import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scroll to the hash target after navigation, otherwise to the top. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        // Wait a frame so the destination page has rendered.
        requestAnimationFrame(() => el.scrollIntoView())
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
