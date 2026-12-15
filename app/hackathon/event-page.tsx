import type { Metadata } from 'next'
import { ArrowDown, ArrowUpRight, Instagram, Mail, MapPin, Plus } from 'lucide-react'
import { hackathonPaths, type HackathonLocale } from '@/lib/hackathon-locale'
import { Countdown } from './countdown'
import { hackathonCopy } from './copy'
import './hackathon.css'

const title = 'EAL Robotics AI Hackathon 2027'
const eventDate = '2027-01-16'
const registrationUrl = 'https://forms.gle/FnRVgPe5aTWzZxHTA'
const latitude = '39.75352621129854'
const longitude = '30.497133142747433'
const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude}%2C${longitude}`
const openStreetMapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`

const fulminarePlans = [
  { key: 'lumen', name: 'Lumen', monthlyPrice: 8 },
  { key: 'maximus', name: 'Maximus', monthlyPrice: 48 },
] as const

const kickoffPhotos = [
  {
    src: '/hackothon/kickoff-sahne.webp',
    key: 'stage',
    width: 1520,
    height: 857,
  },
  {
    src: '/hackothon/kickoff-salon.webp',
    key: 'audience',
    width: 900,
    height: 508,
  },
  {
    src: '/hackothon/kickoff-katilimcilar.webp',
    key: 'teams',
    width: 900,
    height: 508,
  },
] as const

export function getHackathonMetadata(locale: HackathonLocale): Metadata {
  const { description, logoAlt } = hackathonCopy[locale]
  const path = hackathonPaths[locale]

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: { ...hackathonPaths, 'x-default': '/hackathon' } },
    openGraph: {
      type: 'website',
      locale: locale === 'en' ? 'en_US' : 'tr_TR',
      siteName: 'EAL Robotik',
      url: path,
      title,
      description,
      images: [{ url: '/ealrobotik.png', width: 308, height: 306, alt: logoAlt }],
    },
    twitter: { card: 'summary', title, description, images: ['/ealrobotik.png'] },
  }
}

export function HackathonPage({ locale }: { locale: HackathonLocale }) {
  const copy = hackathonCopy[locale]

  return (
    <div lang={locale}>
      <section id="etkinlik" className="site-hero" aria-labelledby="hackathon-title">
        <div className="hero-main">
          <div className="hero-copy">
            <p className="hero-school technical-label">EAL Robotics</p>
            <h1 id="hackathon-title" className="hero-title hackathon-title">AI <span>Hackathon</span></h1>
            <p className="hero-intro">{copy.intro}</p>
            <div className="hero-actions">
              <a className="site-button site-button-primary" href={registrationUrl} target="_blank" rel="noopener noreferrer">
                {copy.registration} <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="site-button site-button-secondary" href="#program">
                {copy.program.title} <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hackathon-clock">
            <div className="hackathon-clock-screen">
              <h2 id="countdown-title" className="technical-label">{copy.countdown}</h2>
              <Countdown target={Date.parse(`${eventDate}T00:00:00+03:00`)} locale={locale} />
            </div>
            <div className="hero-caption technical-label">
              <time dateTime={eventDate}>{copy.date}</time>
              <span>{copy.startTime}</span>
            </div>
          </div>
        </div>

        <dl className="hero-stats hackathon-stats">
          {copy.stats.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>

      <section id="program" className="site-section" aria-labelledby="program-title">
        <header className="section-intro">
          <h2 id="program-title">{copy.program.title}</h2>
          <p>{copy.program.intro}</p>
        </header>
        <div className="division-grid">
          {copy.program.steps.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="destek-ve-oduller" className="site-section" aria-labelledby="sponsors-title">
        <header className="section-intro">
          <h2 id="sponsors-title">{copy.sponsors.title}</h2>
          <p>{copy.sponsors.thanks}</p>
        </header>
        <div className="hackathon-sponsor">
          <a className="hackathon-sponsor-link" href="https://fulmina.re/" target="_blank" rel="noopener noreferrer" aria-label={copy.sponsors.website}>
            <img src="/hackothon/fulminare-logo-dark.svg" width={539} height={112} alt="Fulminare" />
          </a>
          <ul className="hackathon-sponsor-offers">
            {fulminarePlans.map(({ key, name, monthlyPrice }) => {
              const offer = copy.sponsors.offers[key]

              return (
                <li key={key}>
                  <div>
                    <p className="hackathon-sponsor-recipient">{offer.recipient}</p>
                    <h3>{name}</h3>
                    {'delivery' in offer && <p className="hackathon-sponsor-delivery">{offer.delivery}</p>}
                  </div>
                  <div className="hackathon-sponsor-terms">
                    <strong>{offer.duration}</strong>
                    <span>{copy.sponsors.priceLabel} <span className="hackathon-sponsor-price">${monthlyPrice}{copy.sponsors.billingPeriod}</span></span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="konum" className="site-section" aria-labelledby="venue-title">
        <header className="section-intro">
          <h2 id="venue-title">{copy.venue.title}</h2>
          <p>{copy.venue.intro}</p>
        </header>
        <div className="event-feature hackathon-venue">
          <div className="event-copy">
            <p className="technical-label accent-text">{copy.venue.planned}</p>
            <h3>{copy.venue.name}</h3>
            <p>Büyükdere, Odunpazarı / Eskişehir</p>
            <a className="site-text-link" href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
              {copy.venue.directions} <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <figure className="hero-figure">
            <a className="hackathon-map" href={openStreetMapUrl} target="_blank" rel="noopener noreferrer" aria-label={copy.venue.mapLink}>
              <img src="/hackothon/konum.webp" alt="" width={1200} height={672} loading="lazy" />
              <span className="hackathon-map-pin" aria-hidden="true"><MapPin /></span>
            </a>
            <figcaption className="hero-caption technical-label">
              <span>{copy.venue.mapCaption}</span>
              <a className="hackathon-map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">{copy.venue.mapCredit}</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="kickoff" className="site-section" aria-labelledby="kickoff-title">
        <header className="section-intro hackathon-kickoff-intro">
          <h2 id="kickoff-title">{copy.kickoff.title}</h2>
          <div>
            <p>{copy.kickoff.definition}</p>
            <p>{copy.kickoff.history}</p>
          </div>
        </header>
        <div className="hackathon-archive">
          {kickoffPhotos.map(({ key, src, width, height }) => (
            <figure className="hero-figure" key={src}>
              <div className="hero-photo">
                <img src={src} alt={copy.kickoff.photos[key].alt} width={width} height={height} loading="lazy" decoding="async" />
              </div>
              <figcaption className="hero-caption technical-label">{copy.kickoff.photos[key].caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="sss" className="site-section" aria-labelledby="faq-title">
        <header className="section-intro">
          <h2 id="faq-title">{copy.faq.title}</h2>
        </header>
        <div className="hackathon-faq">
          {copy.faq.items.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question} <Plus aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="iletisim" className="site-section contact-section" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">{copy.contact.title}</h2>
          <p>{copy.contact.text}</p>
        </div>
        <ul className="contact-links">
          <li>
            <a href="mailto:info@ealrobotik.com">
              <Mail aria-hidden="true" /> <span>info@ealrobotik.com</span> <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/ealrobotik_8828" target="_blank" rel="noopener noreferrer">
              <Instagram aria-hidden="true" /> <span>@ealrobotik_8828</span> <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}
