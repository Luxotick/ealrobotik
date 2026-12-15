import { useSiteLocale } from '@/components/site-locale'

const milestones = [
  {
    year: '2019',
    tr: { title: 'Kulübün kuruluşu', description: 'Eskişehir Anadolu Lisesi Robotik Kulübü kuruldu; ilk yılında eğitimlere ve atölye altyapısına odaklandı.' },
    en: { title: 'The club is founded', description: 'Eskişehir Anatolian High School Robotics Club was founded and spent its first year training members and setting up its workshop.' },
  },
  {
    year: '2020',
    tr: { title: 'TEKNOFEST ile ilk başarı', description: 'VITECH, İnsanlık Yararına Teknolojiler Yarışması’nda Türkiye 13.sü oldu.' },
    en: { title: 'First TEKNOFEST result', description: 'VITECH placed 13th in Türkiye in the Technology for Humanity competition.' },
  },
  {
    year: '2021',
    tr: { title: 'Yeni takımlar, yeni alanlar', description: 'VITECH ve EAL.ino, İnsanlık Yararına Teknolojiler’de sırasıyla Türkiye 18.si ve 21.si oldu. Gökdoğan, Liseler Arası İHA Yarışması’nda finale kaldı.' },
    en: { title: 'New teams, new fields', description: 'VITECH and EAL.ino placed 18th and 21st in Türkiye, respectively, in the Technology for Humanity competition. Gökdoğan reached the finals of the High School UAV Competition.' },
    image: {
      src: '/timeline/2021/649590704_18083905697460203_2252134629097400636_n.webp',
      alt: { tr: '2021 yılında TEKNOFEST’te EAL Robotik ekibi', en: 'The EAL Robotik team at TEKNOFEST in 2021' },
    },
  },
  {
    year: '2022',
    tr: { title: 'Gökdoğan ilk onda', description: 'Gökdoğan, TEKNOFEST Liseler Arası İHA Yarışması’nda Türkiye 10.su oldu.' },
    en: { title: 'Gökdoğan makes the top ten', description: 'Gökdoğan placed 10th in Türkiye in the TEKNOFEST High School UAV Competition.' },
  },
  {
    year: '2023',
    tr: { title: 'İHA Performans Ödülü', description: 'Gökdoğan, TEKNOFEST Liseler Arası İHA Yarışması’nda Performans Ödülü aldı. İnsanlık yararına teknoloji projeleri için de raporlar hazırlandı.' },
    en: { title: 'UAV Performance Award', description: 'Gökdoğan received the Performance Award at the TEKNOFEST High School UAV Competition. We also prepared reports for Technology for Humanity projects.' },
  },
  {
    year: '2024',
    tr: { title: 'Fikirden proje raporuna', description: 'Gökdoğan için yangın gözlem ve müdahale tasarımı; Akıllı Saksı, BebekDuyu ve Güvenli Nefes için proje açıklamaları hazırlandı.' },
    en: { title: 'From idea to project report', description: 'We developed a fire monitoring and response design for Gökdoğan and prepared project briefs for Smart Planter, BebekDuyu, and Safe Breathing.' },
  },
  {
    year: '2025',
    tr: { title: 'Yeni fikirler ve bilim fuarları', description: 'SmartPark, SafePlug, EcoWarm, AutoScale ve deniz taşıtı için ön değerlendirme taslakları hazırlandı. Üyelerimiz TÜBİTAK 4006 projelerinde ve Gençtek etkinliklerinde yer aldı.' },
    en: { title: 'New ideas and science fairs', description: 'We prepared preliminary drafts for SmartPark, SafePlug, EcoWarm, AutoScale, and a marine vehicle. Our members took part in TÜBİTAK 4006 projects and Gençtek events.' },
  },
  {
    year: '2026',
    tr: { title: 'MEB robot yarışmaları', description: '18. Uluslararası MEB Robot Yarışması’na katıldık. TEKNOFEST RoboLig için de bir mobil robot tasarım çalışması hazırladık.' },
    en: { title: 'MEB robotics competitions', description: 'We took part in the 18th International MEB Robot Competition. We also prepared a mobile robot design for TEKNOFEST RoboLig.' },
  },
]

export function Timeline() {
  const { locale } = useSiteLocale()
  const isEnglish = locale === 'en'

  return (
    <div className="timeline">
      <ol>
        {milestones.map((milestone) => (
          <li key={milestone.year}>
            <time dateTime={milestone.year} className="technical-label"><span className="registration-mark" aria-hidden="true" />{milestone.year}</time>
            <div>
              <h4>{milestone[locale].title}</h4>
              <p>{milestone[locale].description}</p>
              {milestone.image && (
                <img src={milestone.image.src} alt={milestone.image.alt[locale]} loading="lazy" />
              )}
            </div>
          </li>
        ))}
      </ol>
      <aside className="timeline-aside">
        <div>
          <p className="technical-label accent-text">{isEnglish ? '2022–2026 archive note' : '2022–2026 arşiv notu'}</p>
          <h4>{isEnglish ? 'Our FRC journey' : 'FRC yolculuğumuz'}</h4>
          <p>{isEnglish
            ? 'Team 8828 competed in the FIRST Robotics Competition in 2022, 2023, 2025, and 2026. The team won the Quality Award at the 2022 İzmir Regional.'
            : '8828 numaralı takımımız 2022, 2023, 2025 ve 2026 sezonlarında FIRST Robotics Competition’a katıldı. 2022 İzmir Regional’da Quality Award kazandı.'}</p>
        </div>
        <img src="/timeline/2022/8828 (1).webp" alt={isEnglish ? 'EAL Robotik team photo at the 2022 İzmir Regional' : 'EAL Robotik 2022 İzmir Regional takım fotoğrafı'} loading="lazy" />
      </aside>
    </div>
  )
}
