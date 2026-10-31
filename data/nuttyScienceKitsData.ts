export interface ScienceKitCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badgeColor: string;
  borderColor: string;
  bgGrad: string;
  sampleActivities: string[];
}

export interface ScienceKitGalleryItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  sampleExperiments: string[];
  themeColor: string;
}

export interface KitBenefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
}

export interface KitStep {
  stepNumber: string;
  title: string;
  description: string;
  accentColor: string;
}

export interface KitAudience {
  id: string;
  title: string;
  description: string;
  iconName: string;
  bgColor: string;
}

export const SCIENCE_KIT_CATEGORIES: ScienceKitCategory[] = [
  {
    id: 'elektrik-enerji',
    title: 'ELEKTRİK & ENERJİ',
    description: 'Çocuklar basit elektrik devreleri, motorlar, enerji dönüşümü ve hareket prensiplerini uygulamalı olarak keşfeder.',
    iconName: 'Zap',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    borderColor: 'border-amber-200 hover:border-amber-400',
    bgGrad: 'from-amber-500 to-orange-600',
    sampleActivities: [
      'Elektrik devreleri',
      'Motor sistemleri',
      'Rüzgâr enerjisi',
      'Elektrikle çalışan basit modeller'
    ]
  },
  {
    id: 'mekanik-hareket',
    title: 'MEKANİK & HAREKET',
    description: 'Dişli sistemleri, çarklar, denge ve hareket mekanizmaları üzerinden temel fizik prensipleri deneyimlenir.',
    iconName: 'Cog',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    borderColor: 'border-blue-200 hover:border-blue-400',
    bgGrad: 'from-blue-600 to-indigo-700',
    sampleActivities: [
      'Dişliler',
      'İç içe çalışan çarklar',
      'Denge çarkları',
      'Basit makineler',
      'Hareket mekanizmaları'
    ]
  },
  {
    id: 'isik-optik',
    title: 'IŞIK & OPTİK',
    description: 'Işığın davranışı ve farklı yüzeylerle etkileşimi uygulamalı deneylerle keşfedilir.',
    iconName: 'SunMedium',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    borderColor: 'border-purple-200 hover:border-purple-400',
    bgGrad: 'from-purple-600 to-pink-600',
    sampleActivities: [
      'Prizma',
      'Işık kaynakları',
      'Işığın yön değiştirmesi',
      'Görsel deneyler'
    ]
  },
  {
    id: 'doga-yasam',
    title: 'DOĞA & YAŞAM',
    description: 'Bitkiler, toprak, çevre ve doğal süreçlerle ilgili uygulamalı keşifler yapılır.',
    iconName: 'Leaf',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderColor: 'border-emerald-200 hover:border-emerald-400',
    bgGrad: 'from-emerald-600 to-teal-700',
    sampleActivities: [
      'Bitkiler nasıl büyür?',
      'Toprağın altında neler var?',
      'Tohum ve bitki gelişimi',
      'Doğa gözlemleri'
    ]
  },
  {
    id: 'insan-vucudu',
    title: 'İNSAN VÜCUDU',
    description: 'Çocuklar insan vücudundaki temel sistemleri modeller ve eğlenceli deneyler aracılığıyla keşfeder.',
    iconName: 'Activity',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    borderColor: 'border-rose-200 hover:border-rose-400',
    bgGrad: 'from-rose-500 to-red-600',
    sampleActivities: [
      'Sindirim sistemi',
      'Diş yapısı',
      'Damarlar',
      'İnsan vücudu modelleri'
    ]
  },
  {
    id: 'kimya-madde',
    title: 'KİMYA & MADDE',
    description: 'Farklı maddelerin özellikleri ve birbirleriyle etkileşimleri güvenli uygulamalarla deneyimlenir.',
    iconName: 'FlaskConical',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    borderColor: 'border-cyan-200 hover:border-cyan-400',
    bgGrad: 'from-cyan-600 to-blue-600',
    sampleActivities: [
      'Renk değişimleri',
      'Sabun deneyleri',
      'Basit kimyasal reaksiyonlar',
      'Maddenin özellikleri'
    ]
  },
  {
    id: 'hava-basinc',
    title: 'HAVA & BASINÇ',
    description: 'Hava basıncı ve hareketin etkileri eğlenceli deneylerle keşfedilir.',
    iconName: 'Wind',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    borderColor: 'border-indigo-200 hover:border-indigo-400',
    bgGrad: 'from-indigo-600 to-purple-700',
    sampleActivities: [
      'Balon deneyleri',
      'Hava basıncı',
      'Hareket',
      'Uçuş prensipleri'
    ]
  }
];

export const KIT_BENEFITS: KitBenefit[] = [
  {
    id: 'merak-etme',
    title: 'MERAK ETME',
    description: '“Neden?” ve “Nasıl?” sorularını sormayı teşvik eder.',
    iconName: 'HelpCircle',
    color: 'text-amber-500 bg-amber-50 border-amber-200'
  },
  {
    id: 'problem-cozme',
    title: 'PROBLEM ÇÖZME',
    description: 'Bir deney çalışmadığında farklı çözüm yolları geliştirmeyi destekler.',
    iconName: 'Target',
    color: 'text-brand-orange bg-orange-50 border-orange-200'
  },
  {
    id: 'uretme',
    title: 'ÜRETME',
    description: 'Çocuk hazır bir sonucu izlemek yerine kendi modelini oluşturur.',
    iconName: 'Hammer',
    color: 'text-brand-purple bg-purple-50 border-purple-200'
  },
  {
    id: 'gozlem',
    title: 'GÖZLEM',
    description: 'Deneylerin sonucunu takip etmeyi ve değişimleri fark etmeyi destekler.',
    iconName: 'Eye',
    color: 'text-blue-500 bg-blue-50 border-blue-200'
  },
  {
    id: 'neden-sonuc',
    title: 'NEDEN–SONUÇ İLİŞKİSİ',
    description: 'Yapılan işlemler ile ortaya çıkan sonuçlar arasındaki bağlantıyı anlamayı sağlar.',
    iconName: 'GitFork',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
  },
  {
    id: 'bilimsel-dusunme',
    title: 'BİLİMSEL DÜŞÜNME',
    description: 'Tahmin etme, deneme, gözlemleme ve sonuç çıkarma becerilerini destekler.',
    iconName: 'Brain',
    color: 'text-pink-600 bg-pink-50 border-pink-200'
  }
];

export const KIT_STEPS: KitStep[] = [
  {
    stepNumber: '1',
    title: 'SETİNİ AÇ',
    description: 'Deney için gerekli materyalleri keşfet.',
    accentColor: 'bg-purple-600 text-white'
  },
  {
    stepNumber: '2',
    title: 'MODELİNİ KUR',
    description: 'Parçaları birleştir ve uygulamayı hazırla.',
    accentColor: 'bg-brand-orange text-white'
  },
  {
    stepNumber: '3',
    title: 'DENE',
    description: 'Deneyi gerçekleştir ve sonucu gözlemle.',
    accentColor: 'bg-emerald-600 text-white'
  },
  {
    stepNumber: '4',
    title: 'KEŞFET',
    description: '“Neden böyle oldu?” sorusunun cevabını araştır.',
    accentColor: 'bg-blue-600 text-white'
  }
];

export const KIT_AUDIENCES: KitAudience[] = [
  {
    id: 'evde-bilim',
    title: 'EVDE BİLİM',
    description: 'Çocukların evde aileleriyle birlikte uygulayabileceği deneyler.',
    iconName: 'Home',
    bgColor: 'bg-purple-50 text-brand-purple border-purple-200'
  },
  {
    id: 'okullar',
    title: 'OKULLAR',
    description: 'Fen bilimleri ve STEAM çalışmalarını uygulamalı hale getirmek isteyen kurumlar.',
    iconName: 'School',
    bgColor: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'bilim-kulupleri',
    title: 'BİLİM KULÜPLERİ',
    description: 'Düzenli bilim ve keşif programları için.',
    iconName: 'Users',
    bgColor: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    id: 'workshoplar',
    title: 'WORKSHOPLAR',
    description: 'Eğitsel İşler Akademisi bilim atölyelerinde kullanılabilecek materyaller.',
    iconName: 'Sparkles',
    bgColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'ozel-etkinlikler',
    title: 'ÖZEL ETKİNLİKLER',
    description: 'Bilim günleri, kamplar ve çocuk etkinliklerinde uygulanabilecek çalışmalar.',
    iconName: 'PartyPopper',
    bgColor: 'bg-rose-50 text-rose-700 border-rose-200'
  }
];

export const SCIENCE_KIT_GALLERY: ScienceKitGalleryItem[] = [
  {
    id: 'fizik-enerji',
    badge: 'Nutty Scientists Bilim Seti',
    title: 'Fizik, Enerji ve Günlük Bilim',
    subtitle: 'Fizik & Enerji Keşif Kiti',
    description: 'Elektrik, hareket, ışık, mekanik ve günlük yaşam bilimini farklı deneylerle keşfet.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    sampleExperiments: [
      'Yıldırım Geçirir',
      'Rüzgârgülü & Motor Seti',
      'Pil Yuvaları',
      'İç İçe Çarklar',
      'Denge Çarkları',
      'Prizma',
      'Yapboz Parçaları',
      'Renkleri Öğrenelim',
      'Toprağın Altında Neler Var?',
      'Dişlerimiz Neden Çürür?',
      'Tarım Perliti',
      'Liflerin Gücü',
      'Vitaminli Sabun'
    ],
    themeColor: 'border-amber-200 text-amber-700 bg-amber-50'
  },
  {
    id: 'yasam-bilimleri',
    badge: 'Nutty Scientists Bilim Seti',
    title: 'İnsan, Doğa ve Yaşam',
    subtitle: 'Biyoloji & Yaşam Bilimleri Kiti',
    description: 'İnsan vücudundan ekosisteme kadar yaşamın nasıl çalıştığını uygulayarak keşfet.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80',
    sampleExperiments: [
      'Besin Zinciri Oyunu (Besin Piramidi)',
      'Sindirim Sistemi (İnsan Anatomisi)',
      'Damarlar Görev Başında',
      'Balon Balığı Deneyi',
      'Dişli Sistemi Çarkı',
      'Prizma ve Işık',
      'Tekerlek ve Mil Sistemi',
      'Hava Basıncı Modülü',
      'Balon ve Lastikler',
      'Periyodik Tablo Çalışması'
    ],
    themeColor: 'border-emerald-200 text-emerald-700 bg-emerald-50'
  },
  {
    id: 'makineler-doga',
    badge: 'Nutty Scientists Bilim Seti',
    title: 'Hareket, Mekanik ve Doğa',
    subtitle: 'Mekanik & Çevre Kiti',
    description: 'Hareketin, enerjinin ve doğadaki sistemlerin nasıl çalıştığını deneyimle.',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80',
    sampleExperiments: [
      'Da Vinci Gövdesi',
      'Süper Uçak ve Motor',
      'Hareketli Asansör',
      'Fırlada (Fırıldak)',
      'Montajlı Horoz',
      'Dondurmaz Ses Düğmeleri',
      'Bitkiler Nasıl Büyür?',
      'Pamuk Toprakta Bitki Büyütme',
      'Tohum ve Çimlendirme Kiti'
    ],
    themeColor: 'border-blue-200 text-blue-700 bg-blue-50'
  },
  {
    id: 'coklu-deney-seti',
    badge: 'Nutty Scientists Bilim Seti',
    title: 'Çoklu Bilim Deney Seti',
    subtitle: '10\'dan Fazla Uygulamalı Deney',
    description: 'Fizikten kimyaya, elektrikten doğaya farklı bilim alanlarını tek set içerisinde keşfet.',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=1000&q=80',
    sampleExperiments: [
      'Dünya Çatısı & Güneş',
      'Yüzen Cisimler',
      'Rüzgârla Hareket',
      'Işık Kaynakları',
      'Manyetizma',
      'Piknikçi Sanat',
      'Ses Nasıl Oluşur?',
      'Elektrik Devresi & Pervane',
      'Bir Balon Ne Açar?',
      'Düşer mi? Neden Düşer?',
      'Limon Özü Deneyi',
      'Vitaminli Sanat',
      'Kendi Küçük Ormanım'
    ],
    themeColor: 'border-purple-200 text-brand-purple bg-purple-50'
  }
];

export const WORKSHOP_LIST = [
  { title: 'Elektrik ve Enerji Atölyesi', icon: 'Zap' },
  { title: 'Küçük Mucitler Atölyesi', icon: 'Lightbulb' },
  { title: 'İnsan Vücudunu Keşfediyorum', icon: 'Activity' },
  { title: 'Doğanın Bilimi', icon: 'Leaf' },
  { title: 'Işık ve Renk Atölyesi', icon: 'SunMedium' },
  { title: 'Mekanik ve Hareket', icon: 'Cog' },
  { title: 'Eğlenceli Kimya', icon: 'FlaskConical' },
  { title: 'Bilim Dedektifleri', icon: 'Compass' }
];
