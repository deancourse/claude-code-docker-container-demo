import { useEffect, useState } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

const LINKS = [
  { label: '體驗', href: '#hero' },
  { label: '理念', href: '#features' },
  { label: '作品', href: '#showcase' },
  { label: '數據', href: '#stats' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const ctaRef = useMagnetic(0.4)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a className="nav__brand" href="#hero" aria-label="AURORA 首頁">
        <span className="nav__logo" aria-hidden="true" />
        <span className="nav__brand-text">AURORA</span>
      </a>
      <ul className="nav__links">
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="nav__link">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a ref={ctaRef} href="#cta" className="nav__cta" data-cursor="hover">
        開始創作
      </a>
    </nav>
  )
}
