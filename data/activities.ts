const technologyEvent = { tr: 'TEKNOFEST İnsanlık Yararına Teknolojiler', en: 'TEKNOFEST Technology for Humanity' }
const droneEvent = { tr: 'TEKNOFEST Liseler Arası İHA', en: 'TEKNOFEST High School UAV Competition' }

export const competitionHighlights = [
  { year: '2020', team: 'VITECH', result: { tr: 'Türkiye 13.sü', en: '13th in Türkiye' }, event: technologyEvent },
  { year: '2021', team: 'VITECH', result: { tr: 'Türkiye 18.si', en: '18th in Türkiye' }, event: technologyEvent },
  { year: '2021', team: 'EAL.ino', result: { tr: 'Türkiye 21.si', en: '21st in Türkiye' }, event: technologyEvent },
  { year: '2021', team: 'Gökdoğan', result: 'Finalist', event: droneEvent },
  { year: '2022', team: 'Gökdoğan', result: { tr: 'Türkiye 10.su', en: '10th in Türkiye' }, event: droneEvent },
  { year: '2023', team: 'Gökdoğan', result: { tr: 'Performans Ödülü', en: 'Performance Award' }, event: droneEvent }
]

const report = { tr: 'Proje raporu', en: 'Project report' }
const projectStudy = { tr: 'Proje çalışması', en: 'Project study' }
const studentDraft = { tr: 'Öğrenci proje taslağı · 2024', en: 'Student project draft · 2024' }
const preliminaryDraft = { tr: '2025 ön değerlendirme taslağı', en: '2025 preliminary assessment draft' }

// Proje raporları ve taslakları, tamamlanmış ürün veya yarışma sonucu olarak sunulmaz.
export const projects = [
  {
    name: 'Gökdoğan',
    category: { tr: 'İnsansız hava araçları', en: 'Unmanned aerial vehicles' },
    description: {
      tr: 'Liseler Arası İHA yarışmalarındaki deneyimimizden beslenen, yangınların havadan gözlemlenmesi ve müdahalesi için hazırlanan araç tasarımı.',
      en: 'An aerial vehicle design for fire monitoring and response, drawing on our experience in high school UAV competitions.',
    },
  },
  {
    name: { tr: 'RoboLig robotu', en: 'RoboLig robot' },
    category: { tr: '2026 tasarım çalışması', en: '2026 design study' },
    description: {
      tr: 'TEKNOFEST RoboLig görevleri için çok yönlü şasi, nesne taşıma ve yükseltme mekanizması üzerine hazırlanan mobil robot taslağı.',
      en: 'A mobile robot concept with an omnidirectional chassis and a mechanism for carrying and lifting objects in TEKNOFEST RoboLig tasks.',
    },
  },
  {
    name: 'FiziVite',
    category: 'EAL.ino · 2021',
    description: {
      tr: 'Fiziksel hareketi oyunlaştırmayı ve uygun durumlarda fizik tedavi sürecine destek olmayı amaçlayan platform tasarımı.',
      en: 'A platform concept that turns physical movement into a game and aims to support physical therapy where appropriate.',
    },
  },
  {
    name: { tr: 'Görme Engelliler için Akıllı Kit', en: 'Smart Kit for People with Visual Impairments' },
    category: 'VITECH · 2021',
    description: {
      tr: 'Görme engelli bireyleri çevredeki engellere karşı sesli ve titreşimli uyarılarla desteklemeyi hedefleyen sensörlü kit.',
      en: 'A sensor kit designed to alert people with visual impairments to nearby obstacles through sound and vibration.',
    },
  },
  {
    name: 'TOYGAR',
    category: 'Gökdoğan · 2023',
    description: {
      tr: 'Gözlem, takip ve kontrol amacıyla dikey iniş ve kalkış yapabilen bir insansız hava aracı geliştirme çalışması.',
      en: 'A study on developing a UAV capable of vertical takeoff and landing for observation, tracking, and monitoring.',
    },
  },
  {
    name: { tr: 'Akıllı Kavşak', en: 'Smart Intersection' },
    category: report,
    description: {
      tr: 'Trafik yoğunluğuna göre ışıkları düzenleyerek bekleme sürelerini azaltmayı hedefleyen sensör tabanlı kavşak fikri.',
      en: 'A sensor-based intersection concept that aims to reduce wait times by adjusting signals to traffic density.',
    },
  },
  {
    name: { tr: 'Kaçak Yok', en: 'Gas Leak Alert' },
    category: report,
    description: {
      tr: 'Doğal gaz kaçağını algılayıp ilgili kişilere konumla birlikte haber vermeyi amaçlayan güvenlik sistemi fikri.',
      en: 'A safety system concept that aims to detect natural gas leaks and send alerts with their location.',
    },
  },
  {
    name: 'FIREWALL',
    category: report,
    description: {
      tr: 'Bebeklerde ateş veya ağlama gibi durumları aileye bildirmeyi amaçlayan giyilebilir sistem fikri.',
      en: 'A wearable system concept that aims to notify families when an infant has a fever or is crying.',
    },
  },
  {
    name: 'HELTECH',
    category: report,
    description: {
      tr: 'İş kazalarında darbeyi ve sağlık verilerini izleyerek ilgili birimlere bilgi ulaştırmayı amaçlayan akıllı baret ve bileklik fikri.',
      en: 'A smart hard hat and wristband concept that aims to track impacts and health data during workplace accidents and notify the relevant teams.',
    },
  },
  {
    name: { tr: 'Akıllı Saksı', en: 'Smart Planter' },
    category: projectStudy,
    description: {
      tr: 'Bitkilerin bulunduğu ortamın sıcaklık, nem ve ışık değerlerini sensörlerle takip etmeye yönelik çalışma.',
      en: 'A study on using sensors to monitor the temperature, humidity, and light around plants.',
    },
  },
  {
    name: 'BebekDuyu',
    category: projectStudy,
    description: {
      tr: 'Bebeğin ateşini ve ağlama sesini izleyerek ebeveynleri bilgilendirmeyi amaçlayan sensör projesi.',
      en: 'A sensor project that aims to keep parents informed by monitoring a baby’s temperature and crying.',
    },
  },
  {
    name: { tr: 'Güvenli Nefes', en: 'Safe Breathing' },
    category: projectStudy,
    description: {
      tr: 'Araç içindeki sıcaklık ve hava koşullarını izleyerek tehlikeli durumlarda uyarı vermeyi amaçlayan sistem fikri.',
      en: 'A system concept that aims to warn of hazardous conditions by monitoring the temperature and air inside a vehicle.',
    },
  },
  {
    name: { tr: 'Değişken Pervaneli İHA', en: 'Variable-Propeller UAV' },
    category: studentDraft,
    description: {
      tr: 'Değişken pervane kullanımıyla insansız hava araçlarının iniş ve kalkış mesafesini kısaltmayı araştıran tasarım fikri.',
      en: 'A design concept exploring whether an adjustable propeller can shorten a UAV’s takeoff and landing distances.',
    },
  },
  {
    name: { tr: 'Sel Uyarı Sistemi', en: 'Flood Warning System' },
    category: studentDraft,
    description: {
      tr: 'Su seviyesini sensörlerle takip ederek sel riski konusunda çevredeki insanları uyarmayı amaçlayan uygulama fikri.',
      en: 'An application concept that uses water-level sensors to warn nearby people of flood risk.',
    },
  },
  {
    name: { tr: 'Termal Kameralı Drone', en: 'Thermal Imaging Drone' },
    category: studentDraft,
    description: {
      tr: 'Afetlerde arama çalışmalarına havadan termal görüntüleme ile destek olmayı amaçlayan drone fikri.',
      en: 'A drone concept that uses aerial thermal imaging to support search operations during disasters.',
    },
  },
  {
    name: 'SmartPark',
    category: preliminaryDraft,
    description: {
      tr: 'Park alanlarının doluluğunu sensör veya görüntü işleme ile takip etmeyi ve sürücüleri yönlendirmeyi amaçlayan fikir.',
      en: 'A concept for monitoring parking availability through sensors or image processing and guiding drivers to open spaces.',
    },
  },
  {
    name: 'SafePlug',
    category: preliminaryDraft,
    description: {
      tr: 'Aşırı ısınma veya elektrik dalgalanmasını algılayarak akımı kesmeyi amaçlayan akıllı priz fikri.',
      en: 'A smart outlet concept designed to cut power when it detects overheating or electrical fluctuations.',
    },
  },
  {
    name: 'EcoWarm',
    category: preliminaryDraft,
    description: {
      tr: 'Su ısınırken harcanan suyu yönlendirerek tasarruf sağlamayı amaçlayan sistem fikri.',
      en: 'A system concept aimed at saving water by redirecting the flow that would otherwise go to waste while the water warms up.',
    },
  },
  {
    name: 'AutoScale',
    category: preliminaryDraft,
    description: {
      tr: 'Tartıdaki meyve ve sebzeleri görüntü işleme ile tanımayı amaçlayan otomatik etiketleme fikri.',
      en: 'An automatic labeling concept that uses image processing to recognize fruits and vegetables on a scale.',
    },
  },
  {
    name: { tr: 'Su Yakıtlı Deniz Taşıtı', en: 'Water-Fueled Marine Vehicle' },
    category: preliminaryDraft,
    description: {
      tr: 'Deniz taşımacılığında hidrojen ve güneş enerjisinin kullanımını araştıran bir taşıt konsepti.',
      en: 'A marine vehicle concept exploring the use of hydrogen and solar energy in maritime transport.',
    },
  }
]
