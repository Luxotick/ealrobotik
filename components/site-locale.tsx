'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { hackathonLocaleForPath } from '@/lib/hackathon-locale'
import type { SiteLocale } from '@/lib/site-locale'

const SiteLocaleContext = createContext<{
  locale: SiteLocale
  setHomeLocale: (locale: SiteLocale) => void
} | null>(null)

export function SiteLocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [homeLocale, setHomeLocale] = useState<SiteLocale>('tr')
  const locale = pathname === '/' ? homeLocale : hackathonLocaleForPath(pathname) ?? 'tr'

  useEffect(() => {
    setHomeLocale(navigator.language.toLowerCase().split('-')[0] === 'tr' ? 'tr' : 'en')
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return <SiteLocaleContext.Provider value={{ locale, setHomeLocale }}>{children}</SiteLocaleContext.Provider>
}

export function useSiteLocale() {
  const context = useContext(SiteLocaleContext)
  if (!context) throw new Error('useSiteLocale requires SiteLocaleProvider')
  return context
}
