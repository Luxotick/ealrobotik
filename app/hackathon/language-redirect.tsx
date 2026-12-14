'use client'

import { useEffect } from 'react'
import { hackathonPaths, type HackathonLocale } from '@/lib/hackathon-locale'

export function HackathonLanguageRedirect() {
  useEffect(() => {
    const preferredLanguages = navigator.languages?.length ? navigator.languages : [navigator.language]
    const locale = preferredLanguages
      .map(language => language.toLowerCase().split('-')[0])
      .find((language): language is HackathonLocale => language === 'tr' || language === 'en') ?? 'tr'

    window.location.replace(hackathonPaths[locale] + window.location.search + window.location.hash)
  }, [])

  return (
    <section className="missing-page" aria-labelledby="hackathon-title">
      <h1 id="hackathon-title">AI Hackathon</h1>
      <div className="hero-actions">
        <a className="site-button site-button-primary" href={hackathonPaths.tr} lang="tr" hrefLang="tr">Türkçe</a>
        <a className="site-button site-button-secondary" href={hackathonPaths.en} lang="en" hrefLang="en">English</a>
      </div>
    </section>
  )
}
