import { sponsors } from '@/data/team'
import { useSiteLocale } from '@/components/site-locale'

const flatSponsors = sponsors.flatMap(group => group.sponsors)

export function SponsorStrip() {
  const { locale } = useSiteLocale()

  return (
    <section className="sponsor-strip" aria-labelledby="sponsors-title">
      <h2 id="sponsors-title">{locale === 'en' ? 'Sponsors' : 'Sponsorlar'}</h2>
      <ul className="sponsor-logos">
        {flatSponsors.map(sponsor => (
          <li key={sponsor.name}>
            {sponsor.logo ? (
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                loading="lazy"
                decoding="async"
                className={sponsor.logoClass}
              />
            ) : sponsor.name}
          </li>
        ))}
      </ul>
    </section>
  )
}
