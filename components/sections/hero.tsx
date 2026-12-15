import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useSiteLocale } from '@/components/site-locale'
import { localize } from '@/lib/site-locale'

const stats = [
  { label: { tr: 'Kuruluş', en: 'Founded' }, value: '2019' },
  { label: { tr: 'Robot yarışmaları', en: 'Robotics competitions' }, value: 'MEB' },
  { label: { tr: 'İHA Performans Ödülü', en: 'UAV Performance Award' }, value: '2023' },
]

export function Hero() {
  const { locale } = useSiteLocale()
  const isEnglish = locale === 'en'

  return (
    <section id="hero" className="site-hero" aria-labelledby="hero-title">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-school technical-label">{isEnglish ? 'Eskişehir Anatolian High School' : 'Eskişehir Anadolu Lisesi'}</p>
          <h1 id="hero-title" className="hero-title">EAL <span>Robotik</span></h1>
          <p className="hero-intro">
            {isEnglish
              ? 'We are a student club that designs robots together, shares what we learn, and takes part in MEB robotics competitions.'
              : 'Birlikte robot tasarlayan, öğrendiklerini paylaşan ve MEB robot yarışmalarına katılan bir öğrenci kulübüyüz.'}
          </p>
          <div className="hero-actions">
            <a className="site-button site-button-primary" href="#performans">{isEnglish ? 'Our competitions' : 'Yarışmalarımız'} <ArrowDown aria-hidden="true" /></a>
            <a className="site-button site-button-secondary" href="#projeler">{isEnglish ? 'Our projects' : 'Projelerimiz'} <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>

        <figure className="hero-figure">
          <div className="hero-photo">
            <img
              src="/timeline/2025/_DSF5367.webp"
              alt={isEnglish ? 'EAL Robotik students in the stands holding up their team number, 8828' : 'EAL Robotik öğrencileri yarışma tribününde 8828 takım numarasını taşıyor'}
              width={3120}
              height={1760}
              fetchPriority="high"
            />
          </div>
          <figcaption className="hero-caption technical-label">
            <span><span className="registration-mark" aria-hidden="true" /> {isEnglish ? 'Team 8828' : 'Takım 8828'}</span>
            <span>{isEnglish ? 'FRC archive / 2025' : 'FRC arşivi / 2025'}</span>
          </figcaption>
        </figure>
      </div>

      <dl className="hero-stats">
        {stats.map(({ label, value }) => (
          <div key={value}>
            <dt>{localize(label, locale)}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
