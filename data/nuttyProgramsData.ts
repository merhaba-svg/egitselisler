export interface SteamExperiment {
  title: string;
  description: string;
  field: 'Kimya' | 'Fizik' | 'Astronomi' | 'Biyoloji' | 'Mühendislik' | 'Çevre';
}

export interface NuttySteamProgram {
  id: string;
  title: string;
  shortTitle: string;
  slogan: string;
  description: string;
  programHighlights: string[];
  tags: string[];
  suitableVenues: string[];
  ctaButtonText: string;
  ageGroup: string;
  duration: string;
  capacity: string;
  experiments: SteamExperiment[];
  learningOutcomes: string[];
  includedServices: string[];
  image: string;
  accentColor: string;
  badgeBg: string;
}

export const NUTTY_STEAM_PROGRAMS: NuttySteamProgram[] = [
  {
    id: 'bilim-gosterisi',
    title: 'NUTTY SCIENTISTS BİLİM GÖSTERİSİ',
    shortTitle: 'Bilim Gösterisi',
    slogan: 'Sahnede Bilim, Gerçek Deneyim!',
    description: 'Nutty Scientists Bilim Gösterisi, bilimin şaşırtıcı dünyasını sahne performansı ve uygulamalı deneylerle buluşturan interaktif bir etkinliktir. Profesyonel eğitmenlerin gerçekleştirdiği gösteriler sırasında çocuklar yalnızca seyirci olarak kalmaz; deneylerin ve bilimsel keşiflerin bir parçası olur.',
    programHighlights: [
      'Profesyonel 2 eğitmen',
      'Her gösteri yaklaşık 45 dakika',
      '6–7 farklı deney',
      'İnteraktif gösteri',
      'Farklı yaş gruplarına uygun',
      'Okullar ve geniş katılımlı etkinlikler için uygun'
    ],
    tags: ['İnteraktif', 'Uygulamalı', 'Eğitici', 'Eğlenceli'],
    suitableVenues: ['Okullar', 'Kolejler', 'AVM\'ler', 'Festivaller', 'Belediyeler', 'Özel Organizasyonlar'],
    ctaButtonText: 'Bilim Gösterisi Hakkında Bilgi Al',
    ageGroup: '4 – 14 Yaş',
    duration: 'Yaklaşık 45 Dakika',
    capacity: '100 – 600+ Katılımcı',
    experiments: [
      {
        title: 'Sıvı Azot (-196°C) ve Sis Fırtınası',
        description: 'Maddenin halleri, anlık donma ve sıcak su ile buluştuğunda oluşan devasa sis bulutunun incelenmesi.',
        field: 'Fizik'
      },
      {
        title: 'Dev Köpük Kuleleri (Fil Diş Macunu)',
        description: 'Oksijen çıkışıyla oluşan rengarenk devasa köpük sütunları ve ekzotermik reaksiyon keşfi.',
        field: 'Kimya'
      },
      {
        title: 'Bernoulli İlkesi ve Havada Asılı Toplar',
        description: 'Dinamik hava akımı ve basınç farkı ile topların havada yerçekimine meydan okuyuşu.',
        field: 'Fizik'
      },
      {
        title: 'Görünmez Ses Dalgaları ve Basınç Topu',
        description: 'Hava girdapları ile hedefleri deviren basınç halkaları deneyi.',
        field: 'Fizik'
      },
      {
        title: 'Kimyasal Renk Değişimleri & İndikatörler',
        description: 'Asit-baz reaksiyonları ile sıvıların saniyeler içinde renk değiştirmesi.',
        field: 'Kimya'
      },
      {
        title: 'Yanmayan Para & Isı İletimi',
        description: 'Özel solüsyonlarla kaplanan maddenin alev almasına rağmen zarar görmemesi prensibi.',
        field: 'Fizik'
      }
    ],
    learningOutcomes: [
      'Maddenin hallerini ve kimyasal reaksiyonları somut olarak anlama',
      'Hava basıncı, akışkanlar mekaniği ve yerçekimi kuvvetlerini keşfetme',
      'Bilimsel merak duygusunu ve sorgulayıcı bakış açısını geliştirme'
    ],
    includedServices: [
      '2 Profesyonel Nutty Scientists Eğitmeni',
      'Tüm güvenli kimyasal malzeme ve ekipmanlar',
      'Öğrencilerin sahneye katılım organizasyonu',
      'Mekan ve sahneye özel ses ve teknik uyarlama'
    ],
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80',
    accentColor: 'text-brand-purple',
    badgeBg: 'bg-purple-100 text-brand-purple border-purple-200'
  },
  {
    id: 'bilim-tiyatrosu',
    title: 'İNTERAKTİF BİLİM TİYATROSU',
    shortTitle: 'Bilim Tiyatrosu',
    slogan: 'Bilim Sahne\'de Canlanıyor!',
    description: 'Bilim Tiyatrosu, bilimsel deneylerle tiyatro ve hikâye anlatımını bir araya getiren farklı bir öğrenme deneyimidir. Çocuklar bilimsel konuları yalnızca dinlemek yerine sahne performansı, karakterler ve interaktif deneylerle keşfeder.',
    programHighlights: [
      'Eğitici, etkileyici ve eğlenceli kurgu',
      'MEB müfredatıyla uyumlu',
      'Okul öncesinden ortaokula uygun içerikler',
      'Profesyonel oyuncu ve eğitmen ekibi',
      'Tam teknik altyapı ve sahne dekoru',
      'Güvenli ve interaktif deneyler'
    ],
    tags: ['Tiyatro & Drama', 'MEB Müfredat Uyumlu', 'İnteraktif', 'Hikaye Anlatımı'],
    suitableVenues: ['Okullar', 'Kolejler', 'Tiyatro Salonları', 'Kültür Merkezleri', 'Belediye Sahneleri'],
    ctaButtonText: 'Bilim Tiyatrosunu Keşfet',
    ageGroup: '4 – 13 Yaş',
    duration: '45 – 50 Dakika',
    capacity: '150 – 500+ Katılımcı',
    experiments: [
      {
        title: 'Kayıp Enerji Kristali ve Elektrik',
        description: 'Plazma küresi ve statik elektrikle canlanan tiyatral bilim sahnesi.',
        field: 'Fizik'
      },
      {
        title: 'Van de Graaff ile Saç Dikme Deneyi',
        description: 'Elektrostatik yüklerin saç telleri üzerindeki eğlenceli ve şaşırtıcı etkisi.',
        field: 'Fizik'
      },
      {
        title: 'Gizemli Yoğunluk Kulesi',
        description: 'Farklı sıvıların yoğunluk katmanları oluşturarak hikayedeki bilmecenin çözülmesi.',
        field: 'Kimya'
      },
      {
        title: 'Doğa Dostu İcatlar ve Geri Dönüşüm',
        description: 'Çevre bilinci ve yenilenebilir enerji prensiplerinin hikayeleştirilmesi.',
        field: 'Çevre'
      }
    ],
    learningOutcomes: [
      'Sanat ve bilimin birleşimiyle çok yönlü düşünme',
      'Empati, dikkat ve tiyatral odaklanma becerileri',
      'Çevre bilinci ve sürdürülebilirlik ilkelerini içselleştirme'
    ],
    includedServices: [
      'Profesyonel oyuncu ve bilim anlatıcıları ekibi',
      'Tiyatro kostümleri, tematik dekor ve ses efektleri',
      'İnteraktif sahne deney malzemeleri',
      'Yaş grubuna uygun senaryo adaptasyonu'
    ],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80',
    accentColor: 'text-brand-orange',
    badgeBg: 'bg-orange-100 text-brand-orange border-orange-200'
  },
  {
    id: 'bilim-senligi',
    title: 'NUTTY SCIENTISTS BİLİM ŞENLİĞİ',
    shortTitle: 'Bilim Şenliği',
    slogan: 'Keşfet. Dene. Öğren.',
    description: 'Bilim Şenliği, çocukların farklı bilim istasyonlarını ziyaret ederek birbirinden farklı deneyleri uygulamalı biçimde keşfettiği geniş kapsamlı bir bilim etkinliğidir. Her istasyonda yeni bir bilimsel keşif bulunur. Çocuklar deneyleri izlemekle kalmaz, doğrudan uygulamalara katılır.',
    programHighlights: [
      '4–10 interaktif bilim istasyonu',
      'Profesyonel eğitmen ekibi',
      'Her istasyonda farklı bilim deneyleri',
      'Çocukların aktif katılımı',
      'Büyük gruplara uygun organizasyon yapısı',
      'Kurulum ve söküm profesyonel ekip tarafından yapılır'
    ],
    tags: ['Geniş Katılımlı', 'İstasyon Modeli', 'Uygulamalı Atölye', 'Tüm Gün / Yarım Gün'],
    suitableVenues: ['Okullar', 'Belediyeler', 'Festivaller', 'AVM\'ler', 'Çocuk Etkinlikleri', 'Kurumsal Organizasyonlar'],
    ctaButtonText: 'Bilim Şenliği Planla',
    ageGroup: '4 – 14 Yaş',
    duration: '2 Saat – Tüm Gün (Esnek Akış)',
    capacity: '200 – 2000+ Öğrenci / Çocuk',
    experiments: [
      {
        title: 'Slimelab: Çılgın Polimer Laboratuvarı',
        description: 'Çocukların kendi elleriyle güvenli ve renkli polimer/slime ürettiği istasyon.',
        field: 'Kimya'
      },
      {
        title: 'Roket Fırlatma & Aerodinamik',
        description: 'Hava ve su basıncıyla metrelerce yükselen roketlerin fırlatılması.',
        field: 'Fizik'
      },
      {
        title: 'Volkanik Patlamalar ve Jeoloji',
        description: 'Lav akıntıları, asit-baz köpürmeleri ve Dünya\'nın katmanları.',
        field: 'Kimya'
      },
      {
        title: 'Plazma ve Görünmez Elektrik',
        description: 'İletkenlik, yalıtkanlık ve elektrik akımının lambaları kablosuz yakması.',
        field: 'Fizik'
      },
      {
        title: 'Fosil Kazı & Arkeoloji Havuzu',
        description: 'Jeolojik katmanlardan fosil çıkarma ve inceleme deneyimi.',
        field: 'Biyoloji'
      },
      {
        title: 'Dev Sabun Köpüğü Dünyası',
        description: 'Yüzey gerilimi, ışığın kırılması ve çocukların içine girebildiği dev köpükler.',
        field: 'Fizik'
      }
    ],
    learningOutcomes: [
      'Kendi deneyini bizzat yaparak üretken özgüven kazanma',
      'Farklı bilim dallarını rotasyon halinde keşfetme',
      'Grup çalışması, iş birliği ve bilimsel iletişim becerileri'
    ],
    includedServices: [
      'Her istasyona özel uzman bilim eğitmenleri',
      'Tüm deney masaları, koruyucu örtüler ve malzemeler',
      'Eve götürülebilir bireysel deney ürünleri (Örn: Slime)',
      'Eğitsel İşler Akademisi & Nutty Scientists Şenlik Katılım Belgeleri'
    ],
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
    accentColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-700 border-emerald-200'
  },
  {
    id: 'planetaryum',
    title: 'NUTTY SCIENTISTS PLANETARYUM',
    shortTitle: 'Planetaryum (Uzay Çadırı)',
    slogan: 'Bilimi Keşfet, Evreni Deneyimle!',
    description: 'Nutty Scientists Planetaryum ile öğrenciler taşınabilir kubbe içerisinde 360 derece görüntü deneyimiyle uzay ve evreni keşfeder. Okul veya etkinlik alanında kurulabilen planetaryum sistemi öğrencileri farklı bir öğrenme ortamının içine taşır.',
    programHighlights: [
      'Full HD / 4K projeksiyon seçenekleri',
      '360° Dome kubbe deneyimi',
      'Hızlı ve pratik yerinde kurulum',
      'Kolay taşınabilir sistem (3.2m tavan)',
      'Uzman teknik destek ve astronot anlatımı',
      'Eğitim desteği ve MEB uyumlu seanslar',
      'Zengin konsept film kütüphanesi',
      'Okullar ve büyük organizasyonlar için uygun'
    ],
    tags: ['360° Dome', 'Uzay & Astronomi', '4K Projeksiyon', 'Mobil Kurulum'],
    suitableVenues: ['Okul Spor Salonları', 'Konferans Salonu Sahneleri', 'Kültür Merkezleri', 'AVM Fuaye Alanları', 'Belediye Tesisleri'],
    ctaButtonText: 'Planetaryum Hakkında Bilgi Al',
    ageGroup: '4 – 15 Yaş',
    duration: '25 – 35 Dakika (Seans Başı)',
    capacity: 'Seans Başına 30 – 45 Öğrenci (Günde 300-600 öğrenci)',
    experiments: [
      {
        title: 'Güneş Sistemi & Gezegenler Turu',
        description: 'Merkür\'den Neptün\'e gezegenlerin yüzeyleri, atmosferleri ve sıcaklıkları.',
        field: 'Astronomi'
      },
      {
        title: 'Takımyıldızlar ve Gökyüzü Navigasyonu',
        description: 'Kutup yıldızı, burç takımyıldızları ve antik gökbilimcilerin yöntemleri.',
        field: 'Astronomi'
      },
      {
        title: 'Karadelikler ve Uzayın Derinlikleri',
        description: 'Işığın bile kaçamadığı dev kütleçekim alanları ve galaksi merkezleri.',
        field: 'Astronomi'
      },
      {
        title: 'Astronot Olmak & Uzay İstasyonunda Yaşam',
        description: 'Yerçekimsiz ortamda astronotların günlük yaşamı ve uzay yürüyüşü.',
        field: 'Astronomi'
      }
    ],
    learningOutcomes: [
      'Uzay, gezegenler ve evrenin boyutları hakkında 3 boyutlu algı',
      'Astronomi ve gökbilime karşı derin merak ve vizyon',
      'Fen bilimleri uzay ünitelerinin kalıcı ve görsel olarak öğrenilmesi'
    ],
    includedServices: [
      'Taşınabilir dijital şişme planetaryum kubbesi',
      'Full HD / 4K 360° projeksiyon ve surround ses sistemi',
      'Uzman astronot/gökbilim anlatıcısı eğitmen',
      'Yaş grubuna özel lisanslı uzay ve bilim belgeselleri'
    ],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
    accentColor: 'text-indigo-600',
    badgeBg: 'bg-indigo-100 text-indigo-700 border-indigo-200'
  },
  {
    id: 'bilim-dogum-gunu',
    title: 'BİLİM DOĞUM GÜNÜ',
    shortTitle: 'Bilim Doğum Günü',
    slogan: 'Sahnede Bilim, Gerçek Eğlence!',
    description: 'Bilim Doğum Günü, klasik doğum günü organizasyonlarını çocukların aktif olarak bilim yaptığı eğlenceli ve eğitici bir deneyime dönüştürür. Profesyonel eğitmenler eşliğinde çocuklar eğlenceli ve güvenli bilim deneylerine katılır.',
    programHighlights: [
      'Profesyonel Nutty Scientists eğitmenleri',
      'Yaklaşık 50 dakika interaktif etkinlik',
      '7–8 eğlenceli ve güvenli bilim deneyi',
      'Çocukların aktif katılımı',
      'Doğum günü sahibine bilim temalı sürpriz',
      'Eğitici ve unutulmaz eğlenceli içerik'
    ],
    tags: ['Özel Kutlama', 'Kişiye Özel', 'Unutulmaz Eğlence', 'Tüm Malzemeler Dahil'],
    suitableVenues: ['Ev / Bahçe', 'Site Sosyal Tesisleri', 'Parti Evleri', 'Kafeler', 'Okul Kutlama Alanları'],
    ctaButtonText: 'Bilim Doğum Günü Hakkında Bilgi Al',
    ageGroup: '4 – 12 Yaş',
    duration: '50 – 60 Dakika',
    capacity: '10 – 30 Çocuk',
    experiments: [
      {
        title: 'Doğum Günü Çocuğuna Özel Profesör Önlüğü & Asistanlık',
        description: 'Günün kahramanı tüm büyük deneylerde baş asistan olarak sahne alır.',
        field: 'Fizik'
      },
      {
        title: 'Slimelab: Her Çocuğa Kendi Slime\'ını Yapma',
        description: 'Her misafir çocuk kendi rengini seçerek polimer yapar ve evine götürür.',
        field: 'Kimya'
      },
      {
        title: 'Gökkuşağı Alevleri ve Büyülü Köpükler',
        description: 'Mineral tuzları ile renk değiştiren alevler ve devasa parti köpükleri.',
        field: 'Kimya'
      },
      {
        title: 'Şaşırtıcı Ses Efektleri ve Çılgın Bilim Şakaları',
        description: 'Rezonans ve hava akımı ile eğlenceli bilimsel ses deneyleri.',
        field: 'Fizik'
      }
    ],
    learningOutcomes: [
      'Klasik kutlamaları üretken ve ilham verici bir anıya dönüştürme',
      'Arkadaşlarıyla birlikte deney yaparak sosyalleşme',
      'Günün kahramanına unutulmaz bir özgüven deneyimi sağlama'
    ],
    includedServices: [
      'Nutty Scientists Eğitmeni ve asistanı',
      'Tüm güvenli kimyasal deney kitleri ve masa örtüleri',
      'Her çocuğa hediye Slimelab polimeri',
      'Doğum günü çocuğuna Nutty Scientists Bilim Diploması'
    ],
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
    accentColor: 'text-pink-600',
    badgeBg: 'bg-pink-100 text-pink-700 border-pink-200'
  }
];
