'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { hackathonLocaleForPath, hackathonPaths } from '@/lib/hackathon-locale'
import { useSiteLocale } from '@/components/site-locale'

const homeNav = [
  { href: '#hero', label: 'Ana sayfa', english: 'Home' },
  { href: '#hakkinda', label: 'Hakkında', english: 'About' },
  { href: '#performans', label: 'Yarışmalar', english: 'Competitions' },
  { href: '#projeler', label: 'Projeler', english: 'Projects' },
  { href: '#ekosistem', label: 'Destek', english: 'Support' },
  { href: '#kaynaklar', label: 'Kaynaklar', english: 'Resources' },
  { href: '#egitimler', label: 'Eğitimler', english: 'Training' },
  { href: '#sosyal', label: 'Sosyal sorumluluk', english: 'Community' },
  { href: '#iletisim', label: 'İletişim', english: 'Contact' },
] as const

const hackathonNav = [
  { href: '#etkinlik', label: 'Etkinlik', english: 'Event' },
  { href: '#program', label: 'Program', english: 'Schedule' },
  { href: '#destek-ve-oduller', label: 'Sponsorlar ve ödüller', english: 'Sponsors and prizes' },
  { href: '#konum', label: 'Konum', english: 'Location' },
  { href: '#kickoff', label: 'Kickoff', english: 'Kickoff' },
  { href: '#sss', label: 'SSS', english: 'FAQ' },
  { href: '#iletisim', label: 'İletişim', english: 'Contact' },
] as const
const languages = [
  { locale: 'tr', name: 'Türkçe' },
  { locale: 'en', name: 'English' },
] as const

export function SiteSkipLink() {
  const { locale } = useSiteLocale()

  return <a className="site-skip-link" href="#icerik" lang={locale}>{locale === 'en' ? 'Skip to content' : 'İçeriğe geç'}</a>
}

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { locale, setHomeLocale } = useSiteLocale()
  const isHackathon = Boolean(hackathonLocaleForPath(pathname))
  const isEnglish = locale === 'en'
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
    <header className="site-header" lang={locale} onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        closeMenu()
        menuButton.current?.focus()
      }
    }}>
      <div className={`site-shell header-inner${isHome ? ' header-home' : isHackathon ? ' header-event' : ''}`}>
        <Link href={isHome ? '#hero' : '/#hero'} onClick={closeMenu} className="site-brand" aria-label={isEnglish ? 'EAL Robotik home' : 'EAL Robotik ana sayfa'}>
          <img src="/ealrobotik.png" width={36} height={36} alt="" />
          <span>EAL Robotik</span>
        </Link>

        <nav className="header-nav" aria-label={isEnglish ? 'Main navigation' : 'Ana menü'}>
          {desktopNav.map(item => (
            <Link key={item.href} href={hrefFor(item.href)} aria-current={isCurrent(item.href)}>
              {isEnglish ? item.english : item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {isHome ? (
            <Link href="/hackathon" className="site-button site-button-primary header-hackathon" onClick={closeMenu}>
              AI Hackathon <ArrowUpRight aria-hidden="true" />
            </Link>
          ) : (
            <Link href={hrefFor('#iletisim')} className="site-button site-button-secondary header-contact" aria-current={isCurrent('#iletisim')}>
              {isEnglish ? 'Contact' : 'İletişim'} <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
          {isHome && (
            <div className="header-languages" role="group" aria-label={isEnglish ? 'Page language' : 'Sayfa dili'}>
              {languages.map(({ locale: language, name }) => (
                <button key={language} type="button" lang={language} aria-label={name} title={name} aria-pressed={locale === language} onClick={() => setHomeLocale(language)}>
                  {language.toUpperCase()}
                </button>
              ))}
            </div>
          )}
          {isHackathon && (
            <nav className="header-languages" aria-label={isEnglish ? 'Page language' : 'Sayfa dili'}>
              <Link href={hackathonPaths.tr} hrefLang="tr" lang="tr" aria-label="Türkçe" title="Türkçe" aria-current={locale === 'tr' ? 'page' : undefined} onClick={closeMenu}>TR</Link>
              <Link href={hackathonPaths.en} hrefLang="en" lang="en" aria-label="English" title="English" aria-current={locale === 'en' ? 'page' : undefined} onClick={closeMenu}>EN</Link>
            </nav>
          )}
          <button
            ref={menuButton}
            type="button"
            className="site-icon-button header-menu-toggle"
            aria-label={isEnglish ? (menuOpen ? 'Close menu' : 'Open menu') : (menuOpen ? 'Menüyü kapat' : 'Menüyü aç')}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" className="mobile-nav" aria-label={isEnglish ? 'Mobile navigation' : 'Mobil menü'} hidden={!menuOpen}>
        <ul className="site-shell">
          {nav.map(item => (
            <li key={item.href}>
              <Link href={hrefFor(item.href)} onClick={closeMenu} aria-current={isCurrent(item.href)}>
                {isEnglish ? item.english : item.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
