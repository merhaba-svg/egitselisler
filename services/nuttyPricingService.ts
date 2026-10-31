import { 
  NuttyProgram, 
  NuttyProposal, 
  PricingSettings,
  NuttyProposalStatus,
  NuttyProgramId
} from '../types/nuttyPricingTypes';
import { LeadCrmService } from './leadCrmService';

const STORAGE_PROGRAMS_KEY = 'eia_nutty_programs_data_v1';
const STORAGE_PROPOSALS_KEY = 'eia_nutty_proposals_v1';
const STORAGE_SETTINGS_KEY = 'eia_nutty_settings_v1';

export const DEFAULT_NUTTY_PROGRAMS: NuttyProgram[] = [
  {
    id: 'bilim-dogum-gunu',
    name: 'Bilim Doğum Günü',
    shortTitle: 'Bilim Doğum Günü',
    subtitle: 'Sahnede Bilim, Gerçek Eğlence!',
    slogan: 'Sahnede Bilim, Gerçek Eğlence!',
    startingPrice: 21000,
    durationInfo: '50 dakika',
    capacityInfo: '0–35 çocuk',
    description: 'Doğum günü sahibinin ve tüm misafir çocukların sahneye dahil olduğu, 7-8 adet interaktif ve güvenli deneyle unutulmaz bir kutlama!',
    iconName: 'Cake',
    gradient: 'from-amber-500 to-rose-500',
    accentColor: 'rose',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800',
    includes: [
      '2 profesyonel Nutty Scientists eğitmeni',
      '50 dakika interaktif bilim doğum günü etkinliği',
      '7–8 eğlenceli ve güvenli bilim deneyi',
      'Doğum günü sahibine Nutty Scientists bilim seti hediyesi',
      'Çocukların aktif katılımıyla bilim deneyleri',
      'Tüm katılımcılar için uygulamalı ve eğitici etkinlik'
    ],
    features: [
      'Sahnede 2 profesyonel eğitmen eşliği',
      'Tamamen güvenli, lekesiz özel reaktifler',
      'Doğum günü çocuğuna özel deney liderliği',
      'Tüm çocuklara interaktif dokunarak öğrenme',
      'Mekana özel hızlı kurulum ve temizlik'
    ],
    targetTags: ['Doğum Günü', 'Site Etkinliği', 'Kids Club', 'Otel', 'Festival'],
    packages: [
      {
        id: 'bdg-1',
        name: 'Mini Grup',
        capacityOrShows: '0–14 çocuk',
        duration: '50 dk',
        nuttyCost: 17500,
        profitMarginPercent: 20,
        salesPrice: 21000,
        details: '14 çocuğa kadar butik doğum günü kutlamaları için ideal.'
      },
      {
        id: 'bdg-2',
        name: 'Standart Grup',
        capacityOrShows: '15–24 çocuk',
        duration: '50 dk',
        nuttyCost: 22500,
        profitMarginPercent: 20,
        salesPrice: 27000,
        badge: 'En Çok Tercih Edilen',
        details: 'Sınıf veya kalabalık arkadaş grubu doğum günleri için mükemmel paket.'
      },
      {
        id: 'bdg-3',
        name: 'Geniş Katılım',
        capacityOrShows: '25–35 çocuk',
        duration: '50 dk',
        nuttyCost: 27500,
        profitMarginPercent: 20,
        salesPrice: 33000,
        details: 'Büyük kutlamalar, siteler ve çoklu sınıf etkinlikleri için.'
      }
    ]
  },
  {
    id: 'bilim-gosterisi',
    name: 'Bilim Gösterisi',
    shortTitle: 'Bilim Gösterisi',
    subtitle: 'Sahnede Bilim, Gerçek Deneyim',
    slogan: 'Sahnede Bilim, Gerçek Deneyim',
    startingPrice: 27000,
    durationInfo: 'Her gösteri ~45 dakika',
    capacityInfo: 'Tüm okul veya salon katılımı',
    description: 'Büyük sahnelerde, okul konferans salonlarında ve AVM meydanlarında izleyicileri büyüleyen, görsel efektlerle dolu dev bilim şovu.',
    iconName: 'Sparkles',
    gradient: 'from-purple-600 to-indigo-600',
    accentColor: 'purple',
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800',
    includes: [
      'Profesyonel 2 eğitmen',
      'Her gösteri yaklaşık 45 dakika',
      '6–7 farklı etkileyici sahne deneyi',
      'İnteraktif seyirci katılımlı gösteri kurgusu',
      'Okullar, AVM\'ler, festivaller ve kurumsal etkinlikler için uygun',
      'Farklı yaş grupları için modüler içerik'
    ],
    features: [
      'Sıvı azot, sis bulutu, dev köpük kuleleri ve ses dalgaları',
      'Öğrencilerin sahneye davet edildiği dinamik format',
      'MEB kazanımlarıyla uyumlu bilimsel açıklamalar',
      'Geniş seyirci kitlelerine hitap eden yüksek ses ve sahne hakimiyeti'
    ],
    targetTags: ['Özel Okul', 'Kolej', 'Anaokulu', 'AVM', 'Festival', 'Kurumsal Etkinlik', 'Belediye'],
    packages: [
      {
        id: 'bg-1',
        name: 'Tek Gösteri',
        capacityOrShows: '1 Gösteri',
        duration: '45 dk',
        nuttyCost: 22500,
        profitMarginPercent: 20,
        salesPrice: 27000,
        details: 'Tek bir öğrenci grubu veya ana etkinlik için standart seans.'
      },
      {
        id: 'bg-2',
        name: 'Çift Gösteri',
        capacityOrShows: '2 Gösteri',
        duration: '2 x 45 dk',
        nuttyCost: 40000,
        profitMarginPercent: 20,
        salesPrice: 48000,
        badge: 'Tavsiye Edilen',
        details: 'İlkokul ve Ortaokul kademelerine ayrı ayrı seanslar için ideal.'
      },
      {
        id: 'bg-3',
        name: 'Üç Gösteri',
        capacityOrShows: '3 Gösteri',
        duration: '3 x 45 dk',
        nuttyCost: 55000,
        profitMarginPercent: 20,
        salesPrice: 66000,
        details: 'Geniş kademeli kampüsler veya yoğun AVM seansları.'
      },
      {
        id: 'bg-4',
        name: 'Tam Gün Paketi',
        capacityOrShows: 'Maks. 4 Gösteri',
        duration: 'Tam Gün (4 Seans)',
        nuttyCost: 65000,
        profitMarginPercent: 20,
        salesPrice: 78000,
        badge: 'Maksimum Avantaj',
        details: 'Tam gün boyunca maksimum 4 farklı gösteri seansı uygulanır.'
      }
    ]
  },
  {
    id: 'bilim-tiyatrosu',
    name: 'İnteraktif Bilim Tiyatrosu',
    shortTitle: 'Bilim Tiyatrosu',
    subtitle: 'Sahnede Bilim, Gerçek Deneyim',
    slogan: 'Tiyatro Sanatı ile Bilimsel Keşif Bir Arada!',
    startingPrice: 48000,
    durationInfo: '50–60 dakika',
    capacityInfo: 'Tiyatro salonu tam kapasitesi',
    description: 'Dramatik kurgu, kostümlü karakterler ve senaryo örgüsü içine yedirilmiş büyüleyici bilim deneyleriyle çocukların hayal gücünü harekete geçiren tiyatro oyunu.',
    iconName: 'Drama',
    gradient: 'from-emerald-500 to-teal-700',
    accentColor: 'emerald',
    image: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&q=80&w=800',
    includes: [
      'Eğitici, etkileyici ve son derece eğlenceli tiyatral kurgu',
      'MEB müfredatıyla ve fen bilimleri kazanımlarıyla uyumlu',
      'Okul öncesinden ortaokula kadar uygulanabilir özel senaryolar',
      'Profesyonel oyuncu/eğitmen ekibi ve teknik altyapı',
      'Güvenli, sahnede canlı interaktif deneyler ve dekor'
    ],
    features: [
      'Hikaye temelli eğlenceli bilimsel macera',
      'Dekor, kostüm, profesyonel ses ve ışık uyumu',
      'Çocukların hikayenin gidişatına yön verdiği interaktif sahneler',
      'Merak, çevre bilinci ve bilim sevgisi aşılayan kurgu'
    ],
    targetTags: ['Özel Okul', 'Kolej', 'Anaokulu', 'Belediye', 'AVM', 'Festival', 'Kurumsal Etkinlik'],
    packages: [
      {
        id: 'bt-1',
        name: 'Tek Gösteri',
        capacityOrShows: '1 Gösteri',
        duration: '50-60 dk',
        nuttyCost: 40000,
        profitMarginPercent: 20,
        salesPrice: 48000,
        details: 'Tek seanslık tiyatro gösterimi.'
      },
      {
        id: 'bt-2',
        name: 'Çift Gösteri',
        capacityOrShows: '2 Gösteri',
        duration: '2 Seans',
        nuttyCost: 70000,
        profitMarginPercent: 20,
        salesPrice: 84000,
        badge: 'Avantajlı',
        details: 'Sabah ve öğleden sonra iki ayrı kademe/salon seansı.'
      },
      {
        id: 'bt-3',
        name: 'Tam Gün Paketi',
        capacityOrShows: '3 Gösteri',
        duration: '3 Seans (Tam Gün)',
        nuttyCost: 90000,
        profitMarginPercent: 20,
        salesPrice: 108000,
        badge: 'Tam Gün',
        details: 'Tüm gün boyunca 3 seanslık kapsamlı tiyatro organizasyonu.'
      }
    ]
  },
  {
    id: 'bilim-senligi',
    name: 'Bilim Şenliği',
    shortTitle: 'Bilim Şenliği',
    subtitle: 'Keşfet. Dene. Öğren.',
    slogan: 'Keşfet. Dene. Öğren.',
    startingPrice: 60000,
    durationInfo: '3 – 6 saat',
    capacityInfo: '500 katılımcıya kadar',
    description: 'Okullar, belediyeler, festivaller, AVM\'ler ve geniş katılımlı organizasyonlar için farklı bilim istasyonlarından oluşan interaktif etkinlik modeli.',
    iconName: 'Tent',
    gradient: 'from-amber-600 to-orange-600',
    accentColor: 'amber',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800',
    includes: [
      '4–10 interaktif bağımsız tematik bilim istasyonu',
      '3–6 kişilik profesyonel eğitmen ekibi',
      'Her istasyonda birebir uygulamalı bilim deneyleri',
      'Çocukların ve velilerin aktif katılımı',
      'Kurulum ve söküm Nutty Scientists ekibi tarafından eksiksiz yapılır',
      '500 katılımcıya kadar yüksek kapasite yönetimi'
    ],
    features: [
      'İstasyon rotasyon sistemiyle sıra beklemeden kesintisiz deneyim',
      'Slime yapımı, volkanik patlamalar, elektrik devreleri, hava roketi istasyonları',
      'Her çocuğun kendi ürettiği bilimsel objeyi (slime vb.) eve götürebilmesi',
      'Açık alan ve kapalı alan uyumlu çadır ve masa standı konsepti'
    ],
    targetTags: ['Özel Okul', 'Kolej', 'Belediye', 'Festival', 'AVM', 'Yaz Okulu', 'Kurumsal Etkinlik'],
    packages: [
      {
        id: 'bs-1',
        name: 'Mini Bilim Şenliği',
        capacityOrShows: '4 İstasyon',
        duration: '3 saat',
        nuttyCost: 50000,
        profitMarginPercent: 20,
        salesPrice: 60000,
        details: '4 farklı istasyon, 3 saat kesintisiz atölye döngüsü.'
      },
      {
        id: 'bs-2',
        name: 'Standart Bilim Şenliği',
        capacityOrShows: '6 İstasyon',
        duration: '3 saat',
        nuttyCost: 70000,
        profitMarginPercent: 20,
        salesPrice: 84000,
        badge: 'En Popüler',
        details: '6 farklı istasyon, zenginleştirilmiş içerik, 3 saat.'
      },
      {
        id: 'bs-3',
        name: 'Premium Bilim Şenliği',
        capacityOrShows: '8 İstasyon',
        duration: '3 saat',
        nuttyCost: 90000,
        profitMarginPercent: 20,
        salesPrice: 108000,
        details: '8 istasyon, geniş eğitmen kadrosu, yüksek katılımcı kapasitesi.'
      },
      {
        id: 'bs-4',
        name: 'Mega Bilim Şenliği',
        capacityOrShows: '10 İstasyon',
        duration: '6 saat',
        nuttyCost: 120000,
        profitMarginPercent: 20,
        salesPrice: 144000,
        badge: 'Festival & Belediye',
        details: '10 dev istasyon, 6 saat tam gün festival & şenlik formatı.'
      }
    ]
  },
  {
    id: 'planetaryum',
    name: 'Planetaryum',
    shortTitle: 'Planetaryum Sistemleri',
    subtitle: 'Bilimi Keşfet, Evreni Deneyimle!',
    slogan: 'Bilimi Keşfet, Evreni Deneyimle!',
    startingPrice: 24000,
    durationInfo: 'Bir seans 25 dakika',
    capacityInfo: '1 – 350 öğrenci',
    description: 'Taşınabilir 360° kubbe çadır içinde, uzayın derinliklerini, gezegenleri ve bilimsel olguları 4K/Full HD sinematik görsellerle yaşatan uzay çadırı.',
    iconName: 'Compass',
    gradient: 'from-blue-600 to-cyan-600',
    accentColor: 'cyan',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    includes: [
      'Full HD / 4K yüksek çözünürlüklü projeksiyon sistemi',
      '360° kubbe (Dome) sinematik uzay deneyimi',
      'Hızlı kurulum ve kolay taşınabilir mobil çadır sistemi',
      'Uzman teknik operatör ve eğitim desteği',
      'Zengin konsept film kütüphanesi (Yaş grubuna özel filmler)',
      'Okullar, belediyeler, AVM\'ler ve festivaller için tam uyumlu'
    ],
    features: [
      'Bir seans yaklaşık 25 dakika sürer',
      'Karanlık kubbe içinde astronot bakış açısıyla uzay yolculuğu',
      'Güneş sistemi, karadelikler, dinozorlar çağı ve su altı belgesel seçenekleri',
      'Okul bahçesine veya kapalı spor salonuna 30 dakikada kurulum'
    ],
    targetTags: ['Özel Okul', 'Kolej', 'Anaokulu', 'Belediye', 'AVM', 'Festival', 'Yaz Okulu'],
    packages: [
      {
        id: 'pl-1',
        name: 'Mini Gün',
        capacityOrShows: '1–150 öğrenci',
        duration: 'Maks. 5 Seans (25\'er dk)',
        nuttyCost: 20000,
        profitMarginPercent: 20,
        salesPrice: 24000,
        details: '150 öğrenciye kadar, maksimum 5 seans seyr.'
      },
      {
        id: 'pl-2',
        name: 'Standart Gün',
        capacityOrShows: '151–240 öğrenci',
        duration: 'Maks. 8 Seans (25\'er dk)',
        nuttyCost: 25000,
        profitMarginPercent: 20,
        salesPrice: 30000,
        badge: 'Okullar İçin İdeal',
        details: '240 öğrenciye kadar, maksimum 8 seans.'
      },
      {
        id: 'pl-3',
        name: 'Yoğun Gün',
        capacityOrShows: '241–300 öğrenci',
        duration: 'Maks. 10 Seans (25\'er dk)',
        nuttyCost: 27000,
        profitMarginPercent: 20,
        salesPrice: 32400,
        details: '300 öğrenciye kadar, maksimum 10 seans.'
      },
      {
        id: 'pl-4',
        name: 'Tam Kapasite',
        capacityOrShows: '301–350 öğrenci',
        duration: 'Maks. 12 Seans (25\'er dk)',
        nuttyCost: 29000,
        profitMarginPercent: 20,
        salesPrice: 34800,
        badge: 'Geniş Kampüs',
        details: '350 öğrenciye kadar, maksimum 12 seans tam kapasite.'
      }
    ]
  }
];

export const DEFAULT_SETTINGS: PricingSettings = {
  defaultProfitMargin: 20,
  defaultKdvRate: 20,
  companyTitle: 'Eğitsel İşler Akademisi',
  companySubtitle: 'Nutty Scientists Yetkili Program & Etkinlik Çözüm Ortağı',
  companyPhone: '0530 000 00 00',
  companyEmail: 'info@egitselislerakademisi.com',
  companyWeb: 'www.egitselislerakademisi.com',
  bankInfo: 'Garanti BBVA - TR00 0000 0000 0000 0000 0000 00 (Eğitsel İşler Ltd. Şti.)',
  termsConditions: [
    'Fiyatlarımıza %20 KDV dahil değildir.',
    'Etkinlik tarihi kesin rezervasyonu, teklif onaylanması ve %50 ön ödeme sonrası gerçekleşir.',
    'Etkinlik alanında elektrik, masa ve temiz çalışma ortamı kurum/müşteri tarafından sağlanmalıdır.',
    'Şehir dışı etkinliklerde ulaşım, konaklama ve nakliye bedelleri ayrıca fiyatlandırılır.',
    'Teklifimiz hazırlandığı tarihten itibaren 15 gün süreyle geçerlidir.'
  ]
};

const SAMPLE_PROPOSALS: NuttyProposal[] = [
  {
    id: 'prop-101',
    proposalNumber: 'EIA-NS-2026-001',
    createdAt: '2026-08-20',
    clientName: 'TED Koleji İlkokul Müdürlüğü',
    contactPerson: 'Zeynep Aktaş (Müdür Yrd.)',
    phone: '0532 111 22 33',
    email: 'zeynep.aktas@tedkoleji.k12.tr',
    eventDate: '2026-09-18',
    eventLocation: 'TED Koleji Ana Konferans Salonu, İstanbul',
    targetTag: 'Özel Okul',
    programId: 'bilim-gosterisi',
    programName: 'Bilim Gösterisi',
    packageId: 'bg-2',
    packageName: 'Çift Gösteri (2 Gösteri)',
    participantCount: '320 Öğrenci',
    nuttyCost: 40000,
    standardSalesPrice: 48000,
    discountPercent: 5,
    discountAmount: 2400,
    discountedPrice: 45600,
    kdvPercent: 20,
    kdvAmount: 9120,
    transportExpenseFee: 0,
    grandTotal: 54720,
    internalExpenses: {
      transport: 1200,
      operation: 500,
      venue: 0,
      other: 0
    },
    netProfit: 3900,
    notes: 'İlkokul 1-2 ve 3-4 kademeleri için 2 ayrı gösteri yapılacak.',
    status: 'Teklif Gönderildi',
    leadId: 'lead-101'
  },
  {
    id: 'prop-102',
    proposalNumber: 'EIA-NS-2026-002',
    createdAt: '2026-08-22',
    clientName: 'Kadıköy Belediyesi Kültür Md.',
    contactPerson: 'Ahmet Yılmaz (Kültür Koordinatörü)',
    phone: '0533 444 55 66',
    email: 'kultur@kadikoy.bel.tr',
    eventDate: '2026-09-26',
    eventLocation: 'Kalamış Parkı Etkinlik Alanı',
    targetTag: 'Belediye',
    programId: 'bilim-senligi',
    programName: 'Bilim Şenliği',
    packageId: 'bs-4',
    packageName: 'Mega Bilim Şenliği (10 İstasyon, 6 saat)',
    participantCount: '1500+ Çocuk ve Veli',
    nuttyCost: 120000,
    standardSalesPrice: 144000,
    discountPercent: 0,
    discountAmount: 0,
    discountedPrice: 144000,
    kdvPercent: 20,
    kdvAmount: 28800,
    transportExpenseFee: 4000,
    grandTotal: 176800,
    internalExpenses: {
      transport: 2500,
      operation: 2000,
      venue: 0,
      other: 1000
    },
    netProfit: 22500,
    notes: 'Belediye Çocuk Şenliği kapsamında 10 istasyonlu açık hava festivali.',
    status: 'Onaylandı',
    leadId: 'lead-102'
  },
  {
    id: 'prop-103',
    proposalNumber: 'EIA-NS-2026-003',
    createdAt: '2026-08-25',
    clientName: 'Merve Hanım (Veli)',
    contactPerson: 'Merve Demirtaş',
    phone: '0544 777 88 99',
    email: 'mervedemirtas@gmail.com',
    eventDate: '2026-09-05',
    eventLocation: 'Acarkent Villa Bahçesi, Beykoz',
    targetTag: 'Doğum Günü',
    programId: 'bilim-dogum-gunu',
    programName: 'Bilim Doğum Günü',
    packageId: 'bdg-2',
    packageName: 'Standart Grup (15–24 çocuk)',
    participantCount: '20 Çocuk',
    nuttyCost: 22500,
    standardSalesPrice: 27000,
    discountPercent: 0,
    discountAmount: 0,
    discountedPrice: 27000,
    kdvPercent: 20,
    kdvAmount: 5400,
    transportExpenseFee: 1500,
    grandTotal: 33900,
    internalExpenses: {
      transport: 800,
      operation: 300,
      venue: 0,
      other: 0
    },
    netProfit: 4900,
    notes: '8 yaş doğum günü partisi. Bilim seti hediye edilecek.',
    status: 'Görüşülecek',
    leadId: 'lead-103'
  }
];

export class NuttyPricingService {
  // Programs
  static getPrograms(): NuttyProgram[] {
    try {
      const data = localStorage.getItem(STORAGE_PROGRAMS_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to load Nutty programs from storage', e);
    }
    this.savePrograms(DEFAULT_NUTTY_PROGRAMS);
    return DEFAULT_NUTTY_PROGRAMS;
  }

  static savePrograms(programs: NuttyProgram[]): void {
    try {
      localStorage.setItem(STORAGE_PROGRAMS_KEY, JSON.stringify(programs));
    } catch (e) {
      console.error('Failed to save Nutty programs to storage', e);
    }
  }

  static resetProgramsToDefault(): NuttyProgram[] {
    this.savePrograms(DEFAULT_NUTTY_PROGRAMS);
    return DEFAULT_NUTTY_PROGRAMS;
  }

  static getProgramById(id: string): NuttyProgram | undefined {
    const programs = this.getPrograms();
    return programs.find(p => p.id === id);
  }

  static updatePackagePricing(
    programId: string, 
    packageId: string, 
    updates: Partial<{
      nuttyCost: number;
      profitMarginPercent: number;
      salesPrice: number;
      extraOperationExpense: number;
      transportExpense: number;
      venueExpense: number;
      otherExpense: number;
    }>
  ): NuttyProgram[] {
    const programs = this.getPrograms();
    const prog = programs.find(p => p.id === programId);
    if (!prog) return programs;

    const pkg = prog.packages.find(pk => pk.id === packageId);
    if (!pkg) return programs;

    if (updates.nuttyCost !== undefined) pkg.nuttyCost = updates.nuttyCost;
    if (updates.profitMarginPercent !== undefined) pkg.profitMarginPercent = updates.profitMarginPercent;
    
    // Recalculate sales price: nuttyCost * (1 + profitMarginPercent / 100)
    if (updates.salesPrice !== undefined) {
      pkg.salesPrice = updates.salesPrice;
      // recalculate profit margin if sales price was explicitly manually set
      if (pkg.nuttyCost > 0) {
        pkg.profitMarginPercent = Number((((pkg.salesPrice - pkg.nuttyCost) / pkg.nuttyCost) * 100).toFixed(2));
      }
    } else {
      pkg.salesPrice = Math.round(pkg.nuttyCost * (1 + (pkg.profitMarginPercent || 20) / 100));
    }

    if (updates.extraOperationExpense !== undefined) pkg.extraOperationExpense = updates.extraOperationExpense;
    if (updates.transportExpense !== undefined) pkg.transportExpense = updates.transportExpense;
    if (updates.venueExpense !== undefined) pkg.venueExpense = updates.venueExpense;
    if (updates.otherExpense !== undefined) pkg.otherExpense = updates.otherExpense;

    // Update program starting price
    const minPrice = Math.min(...prog.packages.map(p => p.salesPrice));
    prog.startingPrice = minPrice;

    this.savePrograms(programs);
    return programs;
  }

  // Proposals
  static getProposals(): NuttyProposal[] {
    try {
      const data = localStorage.getItem(STORAGE_PROPOSALS_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to load Nutty proposals from storage', e);
    }
    this.saveProposals(SAMPLE_PROPOSALS);
    return SAMPLE_PROPOSALS;
  }

  static saveProposals(proposals: NuttyProposal[]): void {
    try {
      localStorage.setItem(STORAGE_PROPOSALS_KEY, JSON.stringify(proposals));
    } catch (e) {
      console.error('Failed to save Nutty proposals', e);
    }
  }

  static createProposal(proposalData: Omit<NuttyProposal, 'id' | 'proposalNumber' | 'createdAt'>): NuttyProposal {
    const proposals = this.getProposals();
    const year = new Date().getFullYear();
    const count = proposals.length + 1;
    const proposalNumber = `EIA-NS-${year}-${String(count).padStart(3, '0')}`;
    const now = new Date().toISOString().split('T')[0];

    const newProposal: NuttyProposal = {
      ...proposalData,
      id: `prop-${Date.now()}`,
      proposalNumber,
      createdAt: now,
    };

    // Auto-sync with EIA Lead CRM
    try {
      this.syncProposalWithCRM(newProposal);
    } catch (err) {
      console.warn('CRM sync warning:', err);
    }

    proposals.unshift(newProposal);
    this.saveProposals(proposals);
    return newProposal;
  }

  static updateProposalStatus(id: string, newStatus: NuttyProposalStatus): NuttyProposal | null {
    const proposals = this.getProposals();
    const item = proposals.find(p => p.id === id);
    if (!item) return null;

    item.status = newStatus;
    this.saveProposals(proposals);

    // Sync status change to CRM if leadId exists
    if (item.leadId) {
      try {
        const lead = LeadCrmService.getLeadById(item.leadId);
        if (lead) {
          // Map proposal status to appropriate Lead status
          let mappedStatus = lead.leadStatus;
          if (newStatus === 'Yeni Talep') mappedStatus = 'Yeni Aday';
          else if (newStatus === 'Görüşülecek') mappedStatus = 'İlk Görüşme Yapıldı';
          else if (newStatus === 'Bilgi Verildi') mappedStatus = 'Bilgi Verildi';
          else if (newStatus === 'Teklif Hazırlandı' || newStatus === 'Teklif Gönderildi') mappedStatus = 'Teklif Verildi';
          else if (newStatus === 'Pazarlık') mappedStatus = 'Karar Bekleniyor';
          else if (newStatus === 'Onaylandı' || newStatus === 'Etkinlik Planlandı') mappedStatus = 'Kayıt Aşamasında';
          else if (newStatus === 'Etkinlik Gerçekleşti') mappedStatus = 'Kayıt Oldu';
          else if (newStatus === 'İptal' || newStatus === 'Olumsuz') mappedStatus = 'Kayıt Olmadı';

          LeadCrmService.updateLead(lead.id, { leadStatus: mappedStatus });
        }
      } catch (e) {
        console.error('CRM sync error:', e);
      }
    }

    return item;
  }

  static deleteProposal(id: string): void {
    const proposals = this.getProposals().filter(p => p.id !== id);
    this.saveProposals(proposals);
  }

  // CRM Sync helper
  static syncProposalWithCRM(proposal: NuttyProposal): string {
    const names = proposal.contactPerson.trim().split(' ');
    const firstName = names[0] || proposal.clientName;
    const lastName = names.slice(1).join(' ') || '(Kurumsal / Etkinlik)';

    // Check if lead already exists by phone
    const existing = LeadCrmService.checkDuplicatePhone(proposal.phone);

    let mappedLeadStatus: any = 'Teklif Verildi';
    if (proposal.status === 'Yeni Talep') mappedLeadStatus = 'Yeni Aday';
    else if (proposal.status === 'Görüşülecek') mappedLeadStatus = 'İlk Görüşme Yapıldı';
    else if (proposal.status === 'Onaylandı') mappedLeadStatus = 'Kayıt Aşamasında';
    else if (proposal.status === 'Etkinlik Gerçekleşti') mappedLeadStatus = 'Kayıt Oldu';

    const noteText = `[Nutty Scientists Teklifi #${proposal.proposalNumber}]\nProgram: ${proposal.programName} - ${proposal.packageName}\nEtkinlik Tarihi: ${proposal.eventDate}\nEtkinlik Yeri: ${proposal.eventLocation}\nKatılımcı: ${proposal.participantCount || '-'}\nTutar: ${proposal.discountedPrice.toLocaleString('tr-TR')} TL + KDV (Genel Toplam: ${proposal.grandTotal.toLocaleString('tr-TR')} TL)\nNotlar: ${proposal.notes || 'Yok'}`;

    if (existing) {
      proposal.leadId = existing.id;
      LeadCrmService.addNote(existing.id, {
        noteType: 'Fiyat Notu',
        content: noteText,
        isImportant: true
      });
      LeadCrmService.updateLead(existing.id, {
        leadStatus: mappedLeadStatus,
        lastCallNote: `Nutty Scientists Teklifi (#${proposal.proposalNumber}) sunuldu.`,
        interestedPrograms: [(proposal.programName as any) || 'Bilim Gösterisi']
      });
      return existing.id;
    } else {
      const newLead = LeadCrmService.createLead({
        studentFirstName: firstName,
        studentLastName: lastName,
        classLevel: 'Diğer',
        parentName: proposal.clientName,
        parentRelation: 'Diğer',
        parentPhone: proposal.phone,
        parentEmail: proposal.email,
        preferredContactChannel: 'Telefon',
        interestedPrograms: [(proposal.programName as any) || 'Bilim Gösterisi'],
        studentNeeds: [],
        leadSource: 'Web Sitesi',
        initialContactDate: proposal.createdAt || new Date().toISOString().split('T')[0],
        initialContactTime: '12:00',
        initialContactChannel: 'Telefon',
        initialContactInitiator: 'Aday Aradı',
        leadStatus: mappedLeadStatus,
        leadTemperature: 'Sıcak',
        city: proposal.eventLocation.includes('İstanbul') ? 'İstanbul' : 'Diğer',
        school: proposal.clientName,
        lastCallNote: `Nutty Scientists Teklifi (#${proposal.proposalNumber}) oluşturuldu.`
      });
      LeadCrmService.addNote(newLead.id, {
        noteType: 'Fiyat Notu',
        content: noteText,
        isImportant: true
      });
      proposal.leadId = newLead.id;
      return newLead.id;
    }
  }

  // Settings
  static getSettings(): PricingSettings {
    try {
      const data = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error('Failed to load settings', e);
    }
    this.saveSettings(DEFAULT_SETTINGS);
    return DEFAULT_SETTINGS;
  }

  static saveSettings(settings: PricingSettings): void {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  }

  // Formatter helpers
  static formatTL(amount: number): string {
    return amount.toLocaleString('tr-TR', { maximumFractionDigits: 0 }) + ' TL';
  }

  static formatTLWithKdv(amount: number): string {
    return this.formatTL(amount) + ' + KDV';
  }
}
