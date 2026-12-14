import type { Metadata } from 'next'
import { ArrowDown, ArrowUpRight, Instagram, Mail, MapPin, Plus } from 'lucide-react'
import { Countdown } from './countdown'
import './hackothon.css'

const title = 'EAL Robotics AI Hackathon 2027'
const description = '16 Ocak 2027’de Eskişehir’de lise öğrencileri için yapay zekâ araçlarıyla web tabanlı oyun geliştirme hackathon’u.'
const eventDate = '2027-01-16'
const registrationUrl = 'https://forms.gle/FnRVgPe5aTWzZxHTA'
const latitude = '39.75352621129854'
const longitude = '30.497133142747433'
const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude}%2C${longitude}`
const openStreetMapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`

const kickoffPhotos = [
  {
    src: '/hackothon/kickoff-sahne.webp',
    alt: 'EAL Robotik ekibi, Kickoff sahnesinde salondaki katılımcılara sunum yapıyor',
    caption: 'EAL Robotik sahnede',
    width: 1520,
    height: 857,
  },
  {
    src: '/hackothon/kickoff-salon.webp',
    alt: 'Kickoff sunumunu izlemek için salonda toplanan öğrenciler',
    caption: 'Salondaki katılımcılar',
    width: 900,
    height: 508,
  },
  {
    src: '/hackothon/kickoff-katilimcilar.webp',
    alt: 'FRC takımlarından öğrenciler okul koridorundaki etkinlik masalarının etrafında',
    caption: 'Takımlar bir arada',
    width: 900,
    height: 508,
  },
]

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/hackothon' },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: 'EAL Robotik',
    url: '/hackothon',
    title,
    description,
    images: [{ url: '/ealrobotik.png', width: 308, height: 306, alt: 'EAL Robotik logosu' }],
  },
  twitter: { card: 'summary', title, description, images: ['/ealrobotik.png'] },
}

export default function HackathonPage() {
  return (
    <>
      <section id="etkinlik" className="site-hero" aria-labelledby="hackathon-title">
        <div className="hero-main">
          <div className="hero-copy">
            <p className="hero-school technical-label">EAL Robotics</p>
            <h1 id="hackathon-title" className="hero-title hackathon-title">AI <span>Hackathon</span></h1>
            <p className="hero-intro">Yapay zekâ araçlarıyla bir günde tarayıcıda oynanabilen bir oyun geliştir. Günün sonunda oyununu sun.</p>
            <div className="hero-actions">
              <a className="site-button site-button-primary" href={registrationUrl} target="_blank" rel="noopener noreferrer">
                Ön katılım formu <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="site-button site-button-secondary" href="#program">
                Etkinlik akışı <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hackathon-clock">
            <div className="hackathon-clock-screen">
              <h2 id="countdown-title" className="technical-label">Etkinliğe kalan süre</h2>
              <Countdown target={Date.parse(`${eventDate}T00:00:00+03:00`)} />
            </div>
            <div className="hero-caption technical-label">
              <time dateTime={eventDate}>16 Ocak 2027 Cumartesi</time>
              <span>Başlangıç saati duyurulacak</span>
            </div>
          </div>
        </div>

        <dl className="hero-stats hackathon-stats">
          <div><dt>Lise sınıfları</dt><dd>9–12</dd></div>
          <div><dt>Katılım</dt><dd>Yüz yüze</dd></div>
          <div><dt>Takım</dt><dd>2–4 kişi</dd></div>
        </dl>
      </section>

      <section id="program" className="site-section" aria-labelledby="program-title">
        <header className="section-intro">
          <h2 id="program-title">Etkinlik akışı</h2>
          <p>Eskişehir’de yüz yüze bir araya geleceğiz. Günün programını ve saatlerini netleştiğinde paylaşacağız.</p>
        </header>
        <div className="division-grid">
          <div>
            <h3>Oyun fikrini belirle</h3>
            <p>Takımınla oyunun amacını ve oyuncunun neler yapabileceğini kararlaştır.</p>
          </div>
          <div>
            <h3>Geliştir ve dene</h3>
            <p>Yapay zekâ araçlarıyla fikrini oynanabilir bir prototipe dönüştür ve tarayıcıda test et.</p>
          </div>
          <div>
            <h3>Oyununu sun</h3>
            <p>Demoda oyunun nasıl oynandığını ve yapay zekâyı nerede kullandığını anlat.</p>
          </div>
        </div>
      </section>

      <section id="destek-ve-oduller" className="site-section" aria-labelledby="support-title">
        <header className="section-intro">
          <h2 id="support-title">Destek ve ödüller</h2>
          <p>Kullanılacak araçları ve ödüllerin kapsamını netleştikçe duyuracağız.</p>
        </header>
        <div className="division-grid hackathon-support">
          <div>
            <h3>Yapay zekâ araçlarına erişim</h3>
            <p>Etkinlik boyunca ihtiyaç duyacağınız yapay zekâ araçlarına sponsor desteğiyle erişim sağlamayı planlıyoruz.</p>
          </div>
          <div>
            <h3>İlk üçe abonelik</h3>
            <p>İlk üçe giren takımlara yapay zekâ aboneliği vermeyi planlıyoruz.</p>
          </div>
        </div>
      </section>

      <section id="konum" className="site-section" aria-labelledby="venue-title">
        <header className="section-intro">
          <h2 id="venue-title">Konum</h2>
          <p>Mekân kesinleştiğinde bu sayfadan duyuracağız.</p>
        </header>
        <div className="event-feature hackathon-venue">
          <div className="event-copy">
            <p className="technical-label accent-text">Planlanan mekân</p>
            <h3>Şehit Suat Çelik Gençlik Merkezi</h3>
            <p>Büyükdere, Odunpazarı / Eskişehir</p>
            <a className="site-text-link" href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
              Google Maps’te yol tarifi al <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <figure className="hero-figure">
            <a className="hackathon-map" href={openStreetMapUrl} target="_blank" rel="noopener noreferrer" aria-label="Planlanan mekânı OpenStreetMap’te aç">
              <img src="/hackothon/konum.webp" alt="" width={1200} height={672} loading="lazy" />
              <span className="hackathon-map-pin" aria-hidden="true"><MapPin /></span>
            </a>
            <figcaption className="hero-caption technical-label">
              <span>Planlanan konum</span>
              <a className="hackathon-map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap katkıda bulunanlar</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="kickoff" className="site-section" aria-labelledby="kickoff-title">
        <header className="section-intro hackathon-kickoff-intro">
          <h2 id="kickoff-title">Eskişehir Kickoff 2025</h2>
          <div>
            <p>Kickoff, FIRST Robotics Competition (FRC) sezonunun açılışıdır. Takımlar bu buluşmada sezonun yeni robot oyununu öğrenir.</p>
            <p>4 Ocak 2025’te Eskişehir Anadolu Lisesi’nde düzenlediğimiz Kickoff’ta şehirdeki FRC takımlarını bir araya getirdik.</p>
          </div>
        </header>
        <div className="hackathon-archive">
          {kickoffPhotos.map(({ src, alt, caption, width, height }) => (
            <figure className="hero-figure" key={src}>
              <div className="hero-photo">
                <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
              </div>
              <figcaption className="hero-caption technical-label">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="sss" className="site-section" aria-labelledby="faq-title">
        <header className="section-intro">
          <h2 id="faq-title">Sık sorulan sorular</h2>
        </header>
        <div className="hackathon-faq">
          <details>
            <summary>Takımım yoksa formu doldurabilir miyim? <Plus aria-hidden="true" /></summary>
            <p>Evet. Formdaki takım arkadaşı alanını boş bırakıp varsa deneyimini paylaşabilirsin. Ekibimiz bu bilgilerle takım eşleştirmesi yapabilir.</p>
          </details>
          <details>
            <summary>Ön katılımdan sonra ne olacak? <Plus aria-hidden="true" /></summary>
            <p>Ön katılım formu etkinliğe ilgi duyduğunu bildirmek için. Kesin kayıt sürecini ve katılım koşullarını ayrıntılar netleştiğinde paylaşacağız.</p>
          </details>
          <details>
            <summary>Yanımda ne getirmeliyim? <Plus aria-hidden="true" /></summary>
            <p>Bilgisayar ve diğer ekipman gereksinimlerini etkinlik programıyla birlikte duyuracağız.</p>
          </details>
        </div>
      </section>

      <section id="iletisim" className="site-section contact-section" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Bize ulaşın</h2>
          <p>Katılım ve sponsorlukla ilgili sorularınız için bize yazın.</p>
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
    </>
  )
}
