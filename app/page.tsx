'use client'

import { ArrowRight, ArrowUpRight, Instagram, Mail, MapPin } from 'lucide-react'
import { Hero } from '@/components/sections/hero'
import { SponsorStrip } from '@/components/sections/sponsor-strip'
import { Timeline } from '@/components/sections/timeline'
import { DevSignature } from '@/components/signature'
import { useSiteLocale } from '@/components/site-locale'
import { Wave } from '@/components/ui/wave'
import { competitionHighlights, projects } from '@/data/activities'
import { mission, sources, sponsors, trainingLinks, vision, type TrainingLink } from '@/data/team'
import { localize } from '@/lib/site-locale'
import { homeCopy } from './home-copy'

const trainingCategories: TrainingLink['category'][] = ['software', 'mechanical', 'document']

function SectionIntro({ title, description }: { title: string; description: string }) {
  return (
    <header className="section-intro">
      <h2>{title}</h2>
      <p>{description}</p>
    </header>
  )
}

export default function HomePage() {
  const { locale } = useSiteLocale()
  const copy = homeCopy[locale]

  return (
    <>
      <Hero />
      <SponsorStrip />

      <section id="hakkinda" className="site-section">
        <SectionIntro {...copy.about} />
        <div className="division-grid">
          <div>
            <h3>{copy.vision}</h3>
            <p>{vision[locale]}</p>
          </div>
          <div>
            <h3>{copy.mission}</h3>
            <p>{mission[locale]}</p>
          </div>
          <div>
            <h3>{copy.peerTraining.title}</h3>
            <p>{copy.peerTraining.description}</p>
          </div>
        </div>
      </section>

      <section id="performans" className="site-section">
        <SectionIntro {...copy.competitions} />
        <article className="event-feature">
          <div className="event-copy">
            <p className="technical-label accent-text">{copy.meb.focus}</p>
            <h3>{copy.meb.title}</h3>
            <p>{copy.meb.description}</p>
            <a className="site-text-link" href="https://robot.meb.gov.tr/organizasyon/yarisma-hakkinda" target="_blank" rel="noopener noreferrer">
              {copy.meb.link} <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <figure className="event-figure">
            <img src="/meb/meb-2026.jpg" alt={copy.meb.photo} width={896} height={1195} loading="lazy" />
            <figcaption className="technical-label">{copy.meb.caption}</figcaption>
          </figure>
        </article>

        <div className="section-row">
          <h3>{copy.teknofest.title}</h3>
          <div>
            <p>{copy.teknofest.description}</p>
            <a className="site-text-link" href="#projeler">{copy.teknofest.link} <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>

        <div className="competition-results">
          <h3 id="results-title">{copy.results.title}</h3>
          <div className="results-table" role="region" aria-labelledby="results-title" tabIndex={0}>
            <table aria-labelledby="results-title">
              <thead>
                <tr>
                  {copy.results.columns.map(column => <th key={column} scope="col">{column}</th>)}
                </tr>
              </thead>
              <tbody>
                {competitionHighlights.map(({ year, team, event, result }) => (
                  <tr key={`${year}-${team}`}>
                    <td className="technical-label">{year}</td>
                    <td>{team}</td>
                    <td>{localize(event, locale)}</td>
                    <td>{localize(result, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="section-row">
          <h3>{copy.beyond.title}</h3>
          <p>{copy.beyond.description}</p>
        </div>

        <div className="timeline-section">
          <h3>{copy.timeline}</h3>
          <Timeline />
        </div>
      </section>

      <section id="projeler" className="site-section">
        <SectionIntro {...copy.projects} />
        <ul className="project-list">
          {projects.map(project => (
            <li key={localize(project.name, 'tr')}>
              <article>
                <p className="technical-label accent-text">{localize(project.category, locale)}</p>
                <h3>{localize(project.name, locale)}</h3>
                <p>{localize(project.description, locale)}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="ekosistem" className="site-section">
        <SectionIntro {...copy.support} />
        <div className="division-grid support-grid">
          {sponsors.map(group => (
            <div key={localize(group.group, 'tr')}>
              <h3>{localize(group.group, locale)}</h3>
              <ul>{group.sponsors.map(sponsor => <li key={sponsor.name}>{sponsor.name}</li>)}</ul>
              <Wave />
            </div>
          ))}
        </div>
      </section>

      <section id="kaynaklar" className="site-section">
        <SectionIntro {...copy.resources} />
        <div className="division-grid">
          {copy.resourceGroups.map(({ title, items }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <ul className="source-links" aria-label={copy.resources.linksLabel}>
          {sources.map(({ title, url }) => (
            <li key={url}>
              <a className="site-text-link" href={url} target="_blank" rel="noopener noreferrer">{localize(title, locale)} <ArrowUpRight aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </section>

      <section id="egitimler" className="site-section">
        <SectionIntro {...copy.training} />
        <div className="division-grid training-grid">
          {trainingCategories.map(category => (
            <div key={category}>
              <h3>{copy.trainingGroups[category]}</h3>
              <ul>
                {trainingLinks.filter(link => link.category === category).map(({ title, url }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer">{localize(title, locale)} <ArrowUpRight aria-hidden="true" /></a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="sosyal" className="site-section">
        <SectionIntro {...copy.community} />
        <div className="initiative-grid">
          <article>
            <h3>Waves of Innovation</h3>
            <p>{copy.waves.description}</p>
            <a className="site-text-link" href="https://waves.ealrobotik.com/" target="_blank" rel="noopener noreferrer">
              {copy.waves.link} <ArrowUpRight aria-hidden="true" />
            </a>
            <Wave />
          </article>
          <article>
            <h3>Girls of Innovation</h3>
            <p>{copy.girls.description}</p>
            <a className="site-text-link" href="https://girls.ealrobotik.com/" target="_blank" rel="noopener noreferrer">
              {copy.girls.link} <ArrowUpRight aria-hidden="true" />
            </a>
            <Wave backColor="#9d174d" frontColor="#f9a8d4" />
          </article>
        </div>
      </section>

      <section id="iletisim" className="site-section contact-section">
        <div>
          <h2>{copy.contact.title}</h2>
          <p>{copy.contact.description}</p>
        </div>
        <ul className="contact-links">
          <li>
            <a href="mailto:info@ealrobotik.com">
              <Mail aria-hidden="true" /> <span>info@ealrobotik.com</span> <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/ealrobotik_8828?igsh=cTI0cGMxZWpydGc1" target="_blank" rel="noopener noreferrer">
              <Instagram aria-hidden="true" /> <span>@ealrobotik_8828</span> <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
          <li><p><MapPin aria-hidden="true" /> <span>{copy.school}</span></p></li>
        </ul>
      </section>

      <DevSignature />
    </>
  )
}
