import type { SiteText } from '@/lib/site-locale'
import eskisehirLogo from '@/assets/eskisehir.webp'
import mezunlarLogo from '@/assets/mezunlar.webp'
import evrenayLogo from '@/assets/evrenay.webp'
import tgdLogo from '@/assets/tgd makine.webp'
import solidworksLogo from '@/assets/solidworks.webp'
import ikizlerLogo from '@/assets/ikizler.webp'
import fikretyukselLogo from '@/assets/fikretyuksel.webp'
import boeingLogo from '@/assets/boeing.webp'
import baranisikLogo from '@/assets/baranisik.webp'
import ealLogo from '@/assets/eal.webp'
import korelLogo from '@/assets/korel.webp'
import m3Logo from '@/assets/3m.webp'

export const vision = {
  tr: 'Bilim ve teknolojiyle topluma fayda sağlayan projeler üretmek; mekanik, elektronik ve yazılım alanlarında birlikte öğrenen, öğrendiklerini paylaşan bir topluluk olmaktır.',
  en: 'We want to build projects that benefit our community through science and technology and create a place where we can learn and share what we know about mechanics, electronics, and software.',
}

export const mission = {
  tr: 'Öğrencilere robotik ve STEM alanlarında uygulamalı deneyim kazandırmak, yarışmalar ve projelerle takım çalışmasını geliştirmek, edindiğimiz bilgileri yeni kuşaklarla paylaşmaktır.',
  en: 'We give students hands-on experience in robotics and STEM, build teamwork through competitions and projects, and pass what we learn on to new members.',
}

export interface Sponsor {
  name: string
  logo?: string
  logoClass?: string
}

export interface SponsorGroup {
  group: SiteText
  sponsors: Sponsor[]
}

export const sponsors: SponsorGroup[] = [
  {
    group: { tr: 'Kurumlar', en: 'Institutions' },
    sponsors: [
      { name: 'Eskişehir İl Milli Eğitim Müdürlüğü', logo: eskisehirLogo.src },
      { name: 'Eskişehir Anadolu Lisesi', logo: ealLogo.src },
      { name: 'Fikret Yüksel Vakfı', logo: fikretyukselLogo.src }
    ]
  },
  {
    group: { tr: 'Mezun & Dernek', en: 'Alumni and associations' },
    sponsors: [
      { name: 'Eskişehir Anadolu Lisesi Mezunlar Derneği', logo: mezunlarLogo.src },
      { name: 'EAL 98 Mezunları', logo: mezunlarLogo.src }
    ]
  },
  {
    group: { tr: 'Özel Sektör', en: 'Private sector' },
    sponsors: [
      { name: 'Evrenay İnşaat', logo: evrenayLogo.src },
      { name: 'TGD Konveyör Sistemleri & Üretim Hatları', logo: tgdLogo.src },
      { name: 'KOREL Elektronik', logo: korelLogo.src, logoClass: 'sponsor-white' },
      { name: 'SolidWorks Corp.', logo: solidworksLogo.src },
      { name: 'İkizler Mantı ve Börek', logo: ikizlerLogo.src },
      { name: 'Boeing Corp.', logo: boeingLogo.src },
      { name: 'Baran Işık', logo: baranisikLogo.src },
      { name: '3M Company', logo: m3Logo.src }
    ]
  }
]

const mebTitle = { tr: 'MEB Robot Yarışması', en: 'MEB Robot Competition' }
const teknofestTitle = { tr: 'TEKNOFEST Yarışmaları', en: 'TEKNOFEST Competitions' }

export interface Source { title: SiteText; url: string }
export const sources: Source[] = [
  { title: mebTitle, url: 'https://robot.meb.gov.tr/organizasyon/yarisma-hakkinda' },
  { title: teknofestTitle, url: 'https://www.teknofest.org/tr/competitions/' },
  { title: { tr: 'TÜBİTAK 4006 Bilim Fuarları', en: 'TÜBİTAK 4006 Science Fairs' }, url: 'https://tubitak.gov.tr/tr/destekler/bilim-toplum/ulusal-destek-programlari/4006-tubitak-bilim-fuarlari-destekleme-programi' }
]

export interface TrainingLink extends Source { category: 'software' | 'mechanical' | 'document' }

export const trainingLinks: TrainingLink[] = [
  { title: 'Python Full Course', url: 'https://www.youtube.com/watch?v=K5KVEU3aaeQ', category: 'software' },
  { title: { tr: '1 Saatte Python (Türkçe)', en: 'Python in One Hour (Turkish)' }, url: 'https://www.youtube.com/watch?v=_wZUNiGtkcw', category: 'software' },
  { title: { tr: 'Arduino Dokümantasyonu', en: 'Arduino Documentation' }, url: 'https://docs.arduino.cc/', category: 'software' },
  { title: { tr: 'Python Dokümantasyonu', en: 'Python Documentation' }, url: 'https://docs.python.org/3/', category: 'software' },
  { title: 'GitHub', url: 'https://github.com/', category: 'software' },
  { title: 'GitHub Student Pack', url: 'https://education.github.com/pack', category: 'software' },
  { title: 'Fusion 360', url: 'https://www.autodesk.com/', category: 'mechanical' },
  { title: 'Fusion 360 Education Pack', url: 'https://www.autodesk.com/education/edu-software/overview', category: 'mechanical' },
  { title: { tr: 'Fusion 360 Kurulum & Eğitim Videosu', en: 'Fusion 360 Setup and Tutorial Video' }, url: 'https://www.youtube.com/watch?v=ufBiBPoZJuI', category: 'mechanical' },
  { title: { tr: 'Fusion Eğitimleri Playlist', en: 'Fusion Tutorials Playlist' }, url: 'https://www.youtube.com/playlist?list=PL2hEqvQGoz6tvtmszZASqKR_OjwL1hdL_', category: 'mechanical' },
  { title: { tr: 'İleri Teknik Fusion Eğitimleri', en: 'Advanced Fusion Tutorials' }, url: 'https://www.youtube.com/playlist?list=PL0fZjEQc8oaMEkOGcNvueT8lAZvcoKuie', category: 'mechanical' },
  { title: mebTitle, url: 'https://robot.meb.gov.tr/organizasyon/yarisma-hakkinda', category: 'document' },
  { title: teknofestTitle, url: 'https://www.teknofest.org/tr/competitions/', category: 'document' }
]
