'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const homeNav = [
  { href: '#hero', label: 'Ana sayfa' },
  { href: '#hakkinda', label: 'Hakkında' },
  { href: '#performans', label: 'Yarışmalar' },
  { href: '#projeler', label: 'Projeler' },
  { href: '#ekosistem', label: 'Destek' },
  { href: '#kaynaklar', label: 'Kaynaklar' },
  { href: '#egitimler', label: 'Eğitimler' },
  { href: '#sosyal', label: 'Sosyal sorumluluk' },
  { href: '#iletisim', label: 'İletişim' },
] as const

const hackathonNav = [
  { href: '#etkinlik', label: 'Etkinlik' },
  { href: '#program', label: 'Program' },
  { href: '#destek-ve-oduller', label: 'Destek ve ödüller' },
  { href: '#konum', label: 'Konum' },
  { href: '#kickoff', label: 'Kickoff' },
  { href: '#sss', label: 'SSS' },
  { href: '#iletisim', label: 'İletişim' },
] as const

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isHackathon = pathname === '/hackothon'
  const nav = isHackathon ? hackathonNav : homeNav
  const hasLocalSections = isHome || isHackathon
  const desktopNav = isHome ? nav.slice(1) : nav.slice(isHackathon ? 0 : 1, -1)
  const [active, setActive] = useState('#hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!hasLocalSections) return

    const observer = new IntersectionObserver(entries => {
      const section = entries.find(entry => entry.isIntersecting)
      if (section) setActive(`#${section.target.id}`)
    }, { rootMargin: '-20% 0px -65% 0px' })

    for (const item of nav) {
      const section = document.getElementById(item.href.slice(1))
      if (section) observer.observe(section)
    }

    return () => observer.disconnect()
  }, [hasLocalSections, nav])

  const hrefFor = (hash: string) => hasLocalSections ? hash : `/${hash}`
  const isCurrent = (hash: string) => hasLocalSections && active === hash ? 'location' : undefined
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        closeMenu()
        menuButton.current?.focus()
      }
    }}>
      <div className={`site-shell header-inner${isHome ? ' header-home' : ''}`}>
        <Link href={isHome ? '#hero' : '/#hero'} onClick={closeMenu} className="site-brand" aria-label="EAL Robotik ana sayfa">
          <img src="/ealrobotik.png" width={36} height={36} alt="" />
          <span>EAL Robotik</span>
        </Link>

        <nav className="header-nav" aria-label="Ana menü">
          {desktopNav.map(item => (
            <Link key={item.href} href={hrefFor(item.href)} aria-current={isCurrent(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {isHome ? (
            <Link href="/hackothon" className="site-button site-button-primary header-hackathon" onClick={closeMenu}>
              AI Hackathon <ArrowUpRight aria-hidden="true" />
            </Link>
          ) : (
            <Link href={hrefFor('#iletisim')} className="site-button site-button-secondary header-contact" aria-current={isCurrent('#iletisim')}>
              İletişim <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
          <button
            ref={menuButton}
            type="button"
            className="site-icon-button header-menu-toggle"
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobil menü" hidden={!menuOpen}>
        <ul className="site-shell">
          {nav.map(item => (
            <li key={item.href}>
              <Link href={hrefFor(item.href)} onClick={closeMenu} aria-current={isCurrent(item.href)}>
                {item.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
