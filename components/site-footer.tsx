'use client'

import { ArrowUpRight } from 'lucide-react'
import { useSiteLocale } from '@/components/site-locale'

const YEAR = 2026

export function SiteFooter() {
  const { locale } = useSiteLocale()
  const isEnglish = locale === 'en'

  return (
    <footer className="site-footer" lang={locale}>
      <div className="site-shell footer-inner">
        <p><strong>EAL Robotik</strong> <span>{isEnglish ? 'Eskişehir Anatolian High School' : 'Eskişehir Anadolu Lisesi'} · {YEAR}</span></p>
        <ul aria-label={isEnglish ? 'Website credits' : 'Siteyi geliştirenler'}>
          <li><a href="https://github.com/yamanist0" target="_blank" rel="noopener noreferrer" aria-label={isEnglish ? 'Website maintainer Yamanist0 on GitHub' : 'Sitenin bakımını yapan Yamanist0, GitHub'}>@Yamanist0 <ArrowUpRight aria-hidden="true" /></a></li>
        </ul>
      </div>
    </footer>
  )
}
