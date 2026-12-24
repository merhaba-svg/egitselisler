import React, { useState } from 'react';
import { 
  Palette, Brain, HeartPulse, Cpu, TrendingUp, Scale, 
  Megaphone, GraduationCap, ArrowRight, X, Sparkles, Check, 
  ExternalLink, Compass, BookOpen, Globe, Lightbulb
} from 'lucide-react';
import AcademixLogo from '../AcademixLogo';

export interface CareerField {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badgeBg: string;
  professions: string[];
  dailyWork: string;
  keySkills: string[];
  universityDepartments: string[];
  educationPaths: {
    turkey: string;
    abroad: string;
  };
  todayActionSteps: string[];
  reflectionAspects: {
    id: string;
    label: string;
    feedback: string;
  }[];
}

const CAREER_FIELDS: CareerField[] = [
  {
    id: 'tasarim-sanat-mimarlik',
    title: 'Tasarım, Sanat ve Mimarlık',
    subtitle: 'Mekânları, dijital dünyaları ve görsel kültürü estetikle şekillendiren disiplinler',
    icon: Palette,
    accentColor: 'text-pink-600',
    badgeBg: 'bg-pink-50 text-pink-700 border-pink-200',
    professions: [
      'Mimar', 'İç Mimar', 'UI / UX Tasarımcısı', 'Endüstriyel Tasarımcı', 
      'Oyun Tasarımcısı (Game Designer)', 'Görsel İletişim Uzmanı', 'Animatör & Karakter Tasarımcısı'
    ],
    dailyWork: 'Yeni bir proje için konsept fikirler geliştirmek, eskizler ve 3D dijital modellemeler yapmak, kullanıcı deneyimi testleri uygulamak, malzeme ve şantiye/üretim detaylarını denetlemek, yaratıcı tasarım ekipleriyle beyin fırtınası yürütmek.',
    keySkills: [
      'Görsel-mekânsal düşünme yeteneği',
      'Yaratıcı problem çözme ve estetik duyarlılık',
      '3D modelleme ve dijital tasarım araçlarına yatkınlık',
      'Detaylara dikkat ve malzeme/renk dengesi',
      'Eleştiriye ve geri bildirime açık tasarım felsefesi'
    ],
    universityDepartments: [
      'Mimarlık', 'İç Mimarlık ve Çevre Tasarımı', 'Görsel İletişim Tasarımı', 
      'Endüstriyel Tasarım', 'Çizgi Film ve Animasyon', 'Dijital Oyun Tasarımı'
    ],
    educationPaths: {
      turkey: 'Türkiye’de Mimarlık için YKS Sayısal (MF), İç Mimarlık ve Tasarım alanları için Eşit Ağırlık veya özel yetenek sınavları gereklidir.',
      abroad: 'Yurtdışında (İtalya Politecnico di Milano, İngiltere UAL/Bath, Hollanda TU Delft, ABD RISD) portfolyo, tasarım projesi ve dil skoru esastır. Academix iş birliğiyle kabul süreçleri planlanır.'
    },
    todayActionSteps: [
      'Yanında daima bir çizim ve eskiz defteri taşı; ilgini çeken mekânları veya nesneleri çiz.',
      'Figma, Canva veya SketchUp gibi ücretsiz yazılımları kurcalayarak küçük arayüzler tasarla.',
      'Şehrindeki mimari yapıları, müzeleri ve çağdaş sanat sergilerini fotoğraflayarak arşivle.',
      'Kişisel bir tasarım portfolyosu dosyası oluşturmaya bugünden başla.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Estetik ve görsel tasarım oluşturma', feedback: 'Görsel sanatlar, UI/UX veya grafik tasarım disiplinleri senin için çok motive edici olabilir.' },
      { id: '2', label: 'İnsanların yaşayacağı mekânları kurgulama', feedback: 'Mimarlık ve iç mimarlık gibi mekânsal planlama alanları odak noktan olabilir.' },
      { id: '3', label: 'Kullanıcı sorunlarını yaratıcı yolla çözme', feedback: 'Endüstriyel tasarım veya dijital ürün yönetimi sana güçlü bir zemin sunar.' }
    ]
  },
  {
    id: 'psikoloji-insan-bilimleri',
    title: 'Psikoloji ve İnsan Bilimleri',
    subtitle: 'Zihnin işleyişini, insan davranışlarını ve sosyal dinamikleri anlama bilimi',
    icon: Brain,
    accentColor: 'text-purple-600',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
    professions: [
      'Klinik Psikolog', 'Gelişim Psikoloğu', 'Nöropsikolog', 'İnsan Kaynakları Uzmanı',
      'Kullanıcı Davranışı Araştırmacısı', 'Eğitim & Rehberlik Danışmanı', 'Sosyal Girişimci'
    ],
    dailyWork: 'Bireysel veya grup danışmanlık görüşmeleri yürütmek, davranışsal ve bilişsel testler uygulamak, veri ve gözlem raporları hazırlamak, etik ilkelere dayalı vaka analizleri yapmak ve bilimsel literatürü düzenli takip etmek.',
    keySkills: [
      'Yüksek empati ve derin aktif dinleme kabiliyeti',
      'Analitik gözlem ve objektif değerlendirme',
      'Etik ilkelere bağlılık ve gizlilik hassasiyeti',
      'Duygusal dayanıklılık ve stres yönetimi',
      'Bilimsel araştırma yöntemleri ve istatistiksel okuryazarlık'
    ],
    universityDepartments: [
      'Psikoloji', 'Rehberlik ve Psikolojik Danışmanlık (PDR)', 'Sosyoloji', 
      'Felsefe', 'Bilişsel Bilimler (Cognitive Science)'
    ],
    educationPaths: {
      turkey: 'Türkiye’de YKS Eşit Ağırlık (TM) puan türüyle lisans eğitimi alınır; klinik psikologluk için lisans üstü uzmanlık zorunludur.',
      abroad: 'Yurtdışında BPS (İngiltere) veya APA (ABD) akreditasyonuna sahip lisans ve master rotaları tercih edilir. Academix danışmanlığı ile doğru ülke ve program seçilir.'
    },
    todayActionSteps: [
      'Popüler bilim psikoloji ve bilişsel bilimler kitapları oku (ör. Daniel Kahneman, Irvin Yalom).',
      'Okulunda akran danışmanlığı, rehberlik kulübü veya sosyal projelerde aktif rol al.',
      'İnsanların karar alma mekanizmalarını ve grup dinamiklerini gözlemleyip notlar al.',
      'Temel düzeyde istatistik ve veri okuryazarlığı becerilerini geliştir.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Bireylere psikolojik destek sunma', feedback: 'Klinik psikoloji ve danışmanlık alanları senin temel yönelimin olabilir.' },
      { id: '2', label: 'Beyin, nörobilim ve bilişsel süreçleri araştırma', feedback: 'Nöropsikoloji ve bilişsel bilimler araştırmacılığı sana hitap ediyor.' },
      { id: '3', label: 'Toplumsal ve örgütsel davranışları analiz etme', feedback: 'Endüstri-örgüt psikolojisi veya insan kaynakları liderliği öne çıkıyor.' }
    ]
  },
  {
    id: 'saglik-yasam-bilimleri',
    title: 'Sağlık ve Yaşam Bilimleri',
    subtitle: 'Canlıların biyolojik mekanizmalarını çözerek hayat kurtaran ve sağlığı koruyan alanlar',
    icon: HeartPulse,
    accentColor: 'text-rose-600',
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
    professions: [
      'Tıp Doktoru / Cerrah', 'Moleküler Biyolog ve Genetikçi', 'Biyomedikal Mühendisi',
      'Diş Hekimi', 'Eczacı / Farmakolog', 'Biyoteknoloji Uzmanı', 'Fizyoterapist'
    ],
    dailyWork: 'Hasta muayenesi, klinik tanı ve tedavi protokolleri uygulama, biyolojik laboratuvarlarda DNA/RNA sekanslama ve hücre kültürü deneyleri yürütme, tıbbi teknoloji geliştirme ve sürekli bilimsel tıp kongrelerini takip etme.',
    keySkills: [
      'Yüksek sorumluluk bilinci ve insani duyarlılık',
      'Üstün analitik muhakeme ve problem çözme hızı',
      'Baskı ve kriz anlarında soğukkanlı kalabilme',
      'Hassas el-göz koordinasyonu ve motor beceriler',
      'Yaşam boyu öğrenme ve literatür takip disiplini'
    ],
    universityDepartments: [
      'Tıp', 'Moleküler Biyoloji ve Genetik', 'Diş Hekimliği', 
      'Eczacılık', 'Biyomühendislik', 'Beslenme ve Diyetetik', 'Fizyoterapi ve Rehabilitasyon'
    ],
    educationPaths: {
      turkey: 'Türkiye’de YKS Sayısal (MF) puan türüyle en üst başarı diliminden kabul alınır; Tıp Fakültesi 6 yıldır.',
      abroad: 'İtalya’da İngilizce Tıp (IMAT sınavı ile), Macaristan, Almanya veya İngiltere/İrlanda (UCAT/BMAT sınavlarıyla) tıp ve genetik programları. AP Biyoloji/Kimya avantaj sağlar; Academix ile süreç yürütülür.'
    },
    todayActionSteps: [
      'Okul laboratuvarında biyoloji ve kimya deneylerine merakla ve aktif biçimde katıl.',
      'Bilim dergileri (Nature, TÜBİTAK Bilim ve Teknik) ve popüler tıp yayınlarını oku.',
      'Kızılay, sağlık gönüllüleri veya ilk yardım sertifika eğitimlerine katıl.',
      'Biyoloji ve kimya derslerinde AP / IB düzeyinde derinleşme sağla.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Hastalarla birebir ilgilenme ve tedavi etme', feedback: 'Tıp, diş hekimliği veya klinik sağlık disiplinleri seni temsil ediyor.' },
      { id: '2', label: 'Hücre, gen ve moleküler düzeyde deneyler yapma', feedback: 'Moleküler biyoloji ve genetik veya farmakoloji araştırmacılığı sana çok uygun.' },
      { id: '3', label: 'Tıbbi cihazlar ve sağlık teknolojileri geliştirme', feedback: 'Biyomedikal mühendisliği veya sağlık yapay zekası senin tutkun olabilir.' }
    ]
  },
  {
    id: 'muhendislik-teknoloji',
    title: 'Mühendislik ve Teknoloji',
    subtitle: 'Matematik ve bilimi insanlığın sorunlarını çözen yenilikçi sistemlere dönüştürme sanatı',
    icon: Cpu,
    accentColor: 'text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    professions: [
      'Yazılım & Bilgisayar Mühendisi', 'Yapay Zekâ & Veri Bilimci', 'Siber Güvenlik Uzmanı',
      'Havacılık ve Uzay Mühendisi', 'Makine / Mekatronik Mühendisi', 'Endüstri Mühendisi', 'Robotik Kodlama Mühendisi'
    ],
    dailyWork: 'Algoritmalar ve yazılım mimarileri kurmak, mekanik ve elektronik simülasyonlar hazırlamak, sistem optimizasyonu yapmak, veri setlerini modellemek ve çok disiplinli mühendislik takımlarıyla sprint projeleri geliştirmek.',
    keySkills: [
      'Matematiksel mantık ve algoritmik düşünme becerisi',
      'Karmaşık sistemleri analiz edebilme ve hata ayıklama azmi',
      'Teknolojiye ve dijital araçlara yüksek adaptasyon',
      'Takım çalışması ve proje yönetimi kabiliyeti',
      'İngilizce teknik dokümantasyon okuma ve yazma yeterliliği'
    ],
    universityDepartments: [
      'Bilgisayar Mühendisliği', 'Yazılım Mühendisliği', 'Yapay Zekâ Mühendisliği',
      'Elektrik-Elektronik Mühendisliği', 'Makine Mühendisliği', 'Endüstri Mühendisliği', 'Havacılık ve Uzay'
    ],
    educationPaths: {
      turkey: 'Türkiye’de YKS Sayısal puanıyla tercih edilir; teknik üniversiteler (İTÜ, ODTÜ, Boğaziçi, Yıldız vb.) öne çıkar.',
      abroad: 'Almanya (TU9 üniversiteleri), Hollanda (TU Delft), ABD/Kanada STEM okulları. SAT Math, AP Calculus ve AP Physics dersleri ile Academix aracılığıyla başvuru yapılır.'
    },
    todayActionSteps: [
      'Python veya JavaScript gibi temel bir programlama dili öğrenmeye bugünden başla.',
      'GitHub hesabı açarak küçük kodlama denemelerini ve mini projelerini arşivle.',
      'Teknofest, FIRST Robotics veya okul robotik/kodlama kulüplerinde görev al.',
      'Matematik ve fizik kavramlarının gerçek hayattaki mühendislik uygulamalarını araştır.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Kod yazarak dijital ürün ve yapay zekâ üretme', feedback: 'Bilgisayar veya yapay zekâ mühendisliği senin doğal rotan olabilir.' },
      { id: '2', label: 'Makineler, araçlar ve donanımlar tasarlama', feedback: 'Makine, havacılık veya mekatronik mühendisliği sana hitap ediyor.' },
      { id: '3', label: 'Süreçleri verimli hale getirme ve yönetim analitiği', feedback: 'Endüstri mühendisliği veya yönetim bilişim sistemleri (YBS) sana uygun.' }
    ]
  },
  {
    id: 'isletme-ekonomi-girisimcilik',
    title: 'İşletme, Ekonomi ve Girişimcilik',
    subtitle: 'Küresel pazarları, finansal dinamikleri ve yenilikçi iş modellerini yöneten liderlik alanları',
    icon: TrendingUp,
    accentColor: 'text-amber-600',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
    professions: [
      'Startup Kurucusu (Girişimci)', 'Yönetim Danışmanı', 'Finansal Analist / Portföy Yöneticisi',
      'Ürün Yöneticisi (Product Manager)', 'Pazarlama Stratejisti', 'Uluslararası Ticaret Yöneticisi'
    ],
    dailyWork: 'Pazar araştırmaları ve finansal fizibilite modelleri kurmak, yatırımcı sunumları hazırlamak, ekiplere stratejik hedefler koymak, veri odaklı büyüme metriklerini analiz etmek ve küresel ekonomik trendleri izlemek.',
    keySkills: [
      'Stratejik vizyon ve inisiyatif alma cesareti',
      'Finansal okuryazarlık ve sayısal analiz gücü',
      'Etkili ikna, müzakere ve liderlik yeteneği',
      'Risk değerlendirme ve krizleri fırsata çevirme becerisi',
      'Kültürlerarası iletişim ve küresel iş dünyası farkındalığı'
    ],
    universityDepartments: [
      'İşletme (Business Administration)', 'Ekonomi / İktisat', 'Finans ve Bankacılık',
      'Yönetim Bilişim Sistemleri (YBS)', 'Uluslararası Ticaret ve Lojistik'
    ],
    educationPaths: {
      turkey: 'Türkiye’de YKS Eşit Ağırlık (TM) puanıyla seçkin vakıf ve devlet üniversitelerinin İngilizce programları öne çıkar.',
      abroad: 'İtalya Bocconi, Hollanda Erasmus Rotterdam, İngiltere LSE/Warwick gibi dünyanın lider işletme/ekonomi okulları. AP Economics, SAT ve Academix portfolyo rehberliği uygulanır.'
    },
    todayActionSteps: [
      'Bir şirketin iş modelini (Business Model Canvas) inceleyerek nasıl gelir ürettiğini analiz et.',
      'Ekonomi haberlerini ve başarılı girişimcilerin kuruculuk serüvenlerini düzenli oku.',
      'Okul etkinliklerinde bütçe yönetimi, sponsorluk veya organizasyon liderliği üstlen.',
      'Kişisel bütçeni ve zamanını bir yönetici gibi planlama alışkanlığı kazan.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Kendi şirketini veya startup fikrini kurma', feedback: 'Girişimcilik ve yenilikçi iş geliştirme tam sana göre.' },
      { id: '2', label: 'Finansal piyasaları ve verileri analiz etme', feedback: 'Finans, yatırım analistliği veya ekonomi araştırmacılığı öne çıkıyor.' },
      { id: '3', label: 'Ekipleri yönetme ve küresel stratejiler geliştirme', feedback: 'İşletme yönetimi veya yönetim danışmanlığı senin rotan olabilir.' }
    ]
  },
  {
    id: 'hukuk-sosyal-bilimler',
    title: 'Hukuk ve Sosyal Bilimler',
    subtitle: 'Adaleti, toplumsal düzeni, uluslararası ilişkileri ve insan haklarını savunan disiplinler',
    icon: Scale,
    accentColor: 'text-indigo-600',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    professions: [
      'Avukat (Dava / Şirketler Hukuku)', 'Hakim & Savcı', 'Diplomat / Dışişleri Uzmanı',
      'Uluslararası Hukuk Danışmanı', 'İnsan Hakları Araştırmacısı', 'Arabulucu & Hakem'
    ],
    dailyWork: 'Hukuki mevzuat, içtihat ve dava dosyalarını titizlikle incelemek, savunma ve sözleşme metinleri kaleme almak, müzakere ve duruşmalara katılmak, uluslararası antlaşma ve protokolleri analiz etmek.',
    keySkills: [
      'Derin eleştirel düşünme ve analitik muhakeme',
      'Sağlam mantıksal argüman kurma ve çürütme yeteneği',
      'Üstün Türkçe ve yabancı dil retorik becerisi',
      'Etik ilkeler, adalet duygusu ve tarafsızlık',
      'Karmaşık hukuki metinleri hızlı ve doğru okuyup anlama'
    ],
    universityDepartments: [
      'Hukuk Fakültesi (LLB)', 'Uluslararası İlişkiler', 'Siyaset Bilimi ve Kamu Yönetimi',
      'Sosyoloji', 'İnsan Hakları Hukuku (Lisansüstü)'
    ],
    educationPaths: {
      turkey: 'Türkiye’de YKS Eşit Ağırlık (TM) puan türünde ilk sıralardan tercih edilir; 4 yıllık lisans sonrası 1 yıl yasal avukatlık stajı tamamlanır.',
      abroad: 'İngiltere’de LLB (Common Law) veya Avrupa’da Uluslararası Hukuk programları. Academix iş birliğiyle yurt dışı baro denklikleri ve kabul süreçleri planlanır.'
    },
    todayActionSteps: [
      'Model United Nations (MUN) konferanslarına veya okul münazara kulübüne katıl.',
      'Yargıtay veya AİHM emsal kararlarını inceleyip iki tarafın argümanlarını karşılaştır.',
      'Tarih, felsefe ve anayasa hukuku üzerine temel klasik metinleri oku.',
      'Karmaşık bir güncel uyuşmazlık hakkında her iki tarafın da haklı yönlerini yazılı özetle.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Duruşmada hak savunma ve adalet arama', feedback: 'Dava avukatlığı veya ceza hukuku senin cesur karakterinle örtüşebilir.' },
      { id: '2', label: 'Uluslararası barış, diplomasi ve müzakere yürütme', feedback: 'Uluslararası ilişkiler veya diplomatik kariyer rotan olabilir.' },
      { id: '3', label: 'Şirketlerin sözleşmelerini ve yatırımlarını koruma', feedback: 'Şirketler ve bilişim hukuku danışmanlığı sana çok uygun.' }
    ]
  },
  {
    id: 'iletisim-medya',
    title: 'İletişim ve Medya',
    subtitle: 'Hikayeleri, fikirleri ve markaları dijital çağın araçlarıyla milyonlara ulaştıran alanlar',
    icon: Megaphone,
    accentColor: 'text-brand-orange',
    badgeBg: 'bg-orange-50 text-brand-orange border-orange-200',
    professions: [
      'Yeni Medya Yayıncısı & İçerik Stratejisti', 'Dijital Pazarlama & Sosyal Medya Lideri',
      'Halkla İlişkiler (PR) Direktörü', 'Reklam Metin Yazarı (Copywriter)', 'Gazeteci / Haber Editörü', 'Podcast & Video Prodüktörü'
    ],
    dailyWork: 'Yaratıcı içerik senaryoları yazmak, video ve ses kayıtlarını prodükte etmek, kriz anlarında marka iletişimini yönetmek, sosyal medya analitiğini izlemek ve basın bültenleri oluşturmak.',
    keySkills: [
      'Güçlü hikaye anlatıcılığı (storytelling) ve yaratıcı ifade',
      'Dijital trendleri ve sosyal medya algoritmalarını sezme hızı',
      'Görsel, yazılı ve işitsel estetik duyarlılık',
      'Hızlı refleksler ve kriz iletişimi yönetimi',
      'Geniş empati ve kitle psikolojisini anlama yetisi'
    ],
    universityDepartments: [
      'Yeni Medya ve İletişim', 'Halkla İlişkiler ve Tanıtım', 'Radyo, Televizyon ve Sinema',
      'Reklamcılık', 'Görsel İletişim', 'Gazetecilik'
    ],
    educationPaths: {
      turkey: 'Türkiye’de YKS Sözel (TS) veya Eşit Ağırlık puan türüyle tercih edilir.',
      abroad: 'Hollanda (University of Amsterdam - dünyada 1. sırada), İngiltere ve ABD’de medya ve iletişim lisans programları; Academix rehberliğiyle başvuru yapılır.'
    },
    todayActionSteps: [
      'İlgilendiğin bir konuda blog veya bülten yazmaya başla.',
      'CapCut, Premiere veya Canva ile kısa eğitici videolar kurgula.',
      'Bir sosyal sorumluluk projesinin iletişim kampanyasını kurgula.',
      'Sosyal medyada beğendiğin içerik üreticilerinin hangi anlatım tekniklerini kullandığını analiz et.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Etkileyici videolar ve dijital yayınlar üretme', feedback: 'Yeni medya ve dijital içerik prodüksiyonu tam senin enerjin.' },
      { id: '2', label: 'Büyük markaların itibarını ve krizlerini yönetme', feedback: 'Halkla ilişkiler (PR) veya marka iletişimi direktörlüğü sana uygun.' },
      { id: '3', label: 'Yaratıcı sloganlar ve ikna edici metinler yazma', feedback: 'Reklam metin yazarlığı ve içerik stratejisi senin yeteneğinle parlar.' }
    ]
  },
  {
    id: 'egitim-akademik-kariyer',
    title: 'Eğitim ve Akademik Kariyer',
    subtitle: 'Bilgiyi üreten, gelecek nesillere aktaran ve öğrenme süreçlerini tasarlayan alanlar',
    icon: GraduationCap,
    accentColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    professions: [
      'Akademisyen / Profesör', 'Eğitim Teknoloğu', 'Alan Öğretmeni (Matematik, Fen, Dil vb.)',
      'Öğretim Tasarımcısı (Instructional Designer)', 'Müfredat Geliştirme Uzmanı', 'Eğitim Yöneticisi'
    ],
    dailyWork: 'Bilimsel araştırma makaleleri yazmak, öğrencilere mentörlük yapmak, ders ve atölye içerikleri kurgulamak, yeni nesil eğitim teknolojilerini derslere entegre etmek ve akademik sempozyumlara katılmak.',
    keySkills: [
      'Karmaşık konuları yalın ve ilham verici biçimde aktarma dehası',
      'Pedagojik sabır, kapsayıcılık ve derin empati',
      'Bitmeyen bilimsel merak ve araştırma tutkusu',
      'Eğitim teknolojilerine ve yenilikçi metotlara açıklık',
      'Mentörlük ve bireylerin potansiyelini açığa çıkarma isteği'
    ],
    universityDepartments: [
      'Eğitim Fakülteleri (İlköğretim / Ortaöğretim Öğretmenlikleri)', 
      'Temel Bilimler (Matematik, Fizik, Biyoloji, Kimya, Tarih, Edebiyat)', 
      'Eğitim Bilimleri ve Eğitimin Felsefesi'
    ],
    educationPaths: {
      turkey: 'Türkiye’de ilgili puan türüyle lisans eğitimi, ardından pedagojik formasyon veya ALES / YDS sınavlarıyla lisansüstü akademik kariyer basamakları izlenir.',
      abroad: 'Yurtdışında master ve doktora (PhD) programları, araştırma asistanlıkları ve burslu akademik programlar; Academix ile süreç planlanır.'
    },
    todayActionSteps: [
      'İyi bildiğin bir konuyu bir arkadaşına veya kardeşine anlatarak öğretme pratiği yap.',
      'Alanında yayınlanmış popüler akademik makaleleri özetleme çalışması yap.',
      'Okulunda akran destek programlarına veya gönüllü ders çalıştırma kulüplerine katıl.',
      'Yenilikçi eğitim platformlarının (Khan Academy, Coursera) ders kurgularını incele.'
    ],
    reflectionAspects: [
      { id: '1', label: 'Üniversitede bilimsel araştırma ve makale üretme', feedback: 'Akademisyenlik ve araştırma enstitüleri senin entelektüel derinliğinle örtüşür.' },
      { id: '2', label: 'Gençlerle birebir iletişim kurup onlara ilham verme', feedback: 'Öğretmenlik, koçluk veya pedagojik rehberlik senin alanın olabilir.' },
      { id: '3', label: 'Eğitimi dijital teknolojilerle dönüştürme', feedback: 'Eğitim teknolojileri ve öğretim tasarımı (EdTech) geleceğin için harika bir fırsat.' }
    ]
  }
];

interface CareerDiscoveryCenterProps {
  onOpenConsultation?: (careerName?: string) => void;
}

export const CareerDiscoveryCenter: React.FC<CareerDiscoveryCenterProps> = ({ onOpenConsultation }) => {
  const [selectedField, setSelectedField] = useState<CareerField | null>(null);
  const [selectedReflection, setSelectedReflection] = useState<string | null>(null);

  const handleOpenDetail = (field: CareerField) => {
    setSelectedField(field);
    setSelectedReflection(null);
  };

  const handleCloseDetail = () => {
    setSelectedField(null);
    setSelectedReflection(null);
  };

  return (
    <section id="kariyer-kesif-merkezi" className="py-20 md:py-24 bg-white border-b border-slate-100 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Bölüm Başlığı */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-brand-purple text-xs font-black uppercase tracking-wider border border-purple-200">
            <Compass className="w-3.5 h-3.5 text-brand-orange" />
            <span>BNO Kariyer Keşif Merkezi</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Meslekleri Keşfet, Kendini Tanı, <br />
            <span className="text-brand-purple underline decoration-purple-300">Geleceğini Planla</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Meslek seçimi yalnızca bir üniversite bölümü belirlemek değildir. İlgi alanlarını, yeteneklerini, değerlerini ve çalışma biçimini tanıyarak sana uygun olabilecek farklı kariyer yollarını keşfet.
          </p>
        </div>

        {/* Meslek Alanları Kartları Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAREER_FIELDS.map((field) => {
            const IconComponent = field.icon;
            return (
              <div
                key={field.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-brand-purple/40 transition-all duration-300 flex flex-col justify-between group text-left relative"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 group-hover:bg-purple-100 flex items-center justify-center transition-colors">
                      <IconComponent className={`w-6 h-6 ${field.accentColor}`} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-50 text-slate-500 border border-slate-200">
                      8 Alan
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-brand-purple transition-colors leading-snug">
                      {field.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1.5 leading-relaxed line-clamp-2">
                      {field.subtitle}
                    </p>
                  </div>

                  {/* Öne Çıkan Meslek Başlıkları */}
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
                      Örnek Meslekler:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {field.professions.slice(0, 3).map((prof, idx) => (
                        <span key={idx} className="text-[11px] font-semibold text-slate-700 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                          {prof}
                        </span>
                      ))}
                      {field.professions.length > 3 && (
                        <span className="text-[10px] font-bold text-brand-purple bg-purple-50 px-1.5 py-0.5 rounded-md">
                          +{field.professions.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-4">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(field)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-brand-purple hover:text-white text-slate-800 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200 hover:border-brand-purple group-hover:shadow-xs"
                  >
                    <span>Detaylı Keşfet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bilgilendirme Notu & İş Birliği Şeridi */}
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5 text-brand-orange" />
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                BNO Pedagojik İlkesi
              </h4>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                Meslek kartları öğrenciye kesin bir meslek dayatmaz. Amaç farklı seçenekleri tanıtmak ve öğrencinin kendini çok boyutlu değerlendirmesini sağlamaktır.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 text-xs font-bold text-slate-700">
            <span className="text-slate-400 font-normal">Yurt dışı eğitim rotaları:</span>
            <div className="h-6 flex items-center">
              <AcademixLogo size="sm" showSubtitle={false} />
            </div>
          </div>
        </div>

      </div>

      {/* --- DETAY MODALI / DRAWER --- */}
      {selectedField && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden text-left animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-purple-900 text-white p-6 sm:p-8 relative shrink-0">
              <button
                type="button"
                onClick={handleCloseDetail}
                className="absolute right-5 top-5 p-2 text-slate-300 hover:text-white rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer"
                title="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-0.5 rounded-full bg-white/10 text-brand-orange text-[10px] font-black uppercase tracking-wider border border-white/10">
                  Meslek Keşif Alanı
                </span>
                <span className="text-xs text-purple-200 font-medium">BNO Rehberliği</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {selectedField.title}
              </h3>
              <p className="text-xs sm:text-sm text-purple-200 font-medium mt-1 max-w-xl">
                {selectedField.subtitle}
              </p>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
              
              {/* 1. Bu Alanda Hangi Meslekler Var? */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-purple-100 text-brand-purple flex items-center justify-center text-xs font-black">1</span>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Bu Alanda Hangi Meslekler Var?</h4>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {selectedField.professions.map((prof, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 text-xs font-bold text-slate-800 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-purple shrink-0"></div>
                      <span>{prof}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Günlük Çalışma Hayatı & Rutin */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-purple-100 text-brand-purple flex items-center justify-center text-xs font-black">2</span>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Bu Mesleklerde Günlük Çalışma Hayatı Nasıl?</h4>
                </div>
                <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 text-xs text-slate-700 leading-relaxed font-medium">
                  {selectedField.dailyWork}
                </div>
              </div>

              {/* 3. Hangi Beceriler Önemlidir? */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-purple-100 text-brand-purple flex items-center justify-center text-xs font-black">3</span>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Hangi Beceriler ve Nitelikler Önemlidir?</h4>
                </div>
                <div className="space-y-2">
                  {selectedField.keySkills.map((skill, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Üniversite Bölümleri */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-purple-100 text-brand-purple flex items-center justify-center text-xs font-black">4</span>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Hangi Üniversite Bölümleriyle İlişkilidir?</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedField.universityDepartments.map((dept, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">
                      {dept}
                    </span>
                  ))}
                </div>
              </div>

              {/* 5. Türkiye ve Yurtdışındaki Eğitim Yolları */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-purple-100 text-brand-purple flex items-center justify-center text-xs font-black">5</span>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Türkiye ve Yurt Dışındaki Eğitim Yolları</h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <strong className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                      <span>Türkiye (YKS / Lisans)</span>
                    </strong>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {selectedField.educationPaths.turkey}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-black text-indigo-950 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Yurt Dışı Üniversiteler</span>
                      </strong>
                      <div className="h-4 flex items-center">
                        <AcademixLogo size="sm" showSubtitle={false} />
                      </div>
                    </div>
                    <p className="text-xs text-indigo-900/90 font-medium leading-relaxed">
                      {selectedField.educationPaths.abroad}
                    </p>
                  </div>
                </div>
              </div>

              {/* 6. Öğrenci Bu Alanı Keşfetmek İçin Bugün Neler Yapabilir? */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-purple-100 text-brand-purple flex items-center justify-center text-xs font-black">6</span>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Öğrenci Bu Alanı Keşfetmek İçin Bugün Neler Yapabilir?</h4>
                </div>
                <div className="space-y-2">
                  {selectedField.todayActionSteps.map((step, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-amber-50/60 border border-amber-200/80 text-xs text-slate-800 font-medium flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-950 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. ÖZ DEĞERLENDİRME SORUSU */}
              <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 text-white space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange block">
                    Kişisel Değerlendirme
                  </span>
                  <h4 className="text-base sm:text-lg font-black text-white">
                    "Bu mesleğin hangi yönü sana daha yakın geliyor?"
                  </h4>
                  <p className="text-xs text-slate-300 font-medium">
                    Sana en çok hitap eden çalışma odağını seçerek içsel motivasyonunu değerlendir:
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {selectedField.reflectionAspects.map((aspect) => (
                    <button
                      key={aspect.id}
                      type="button"
                      onClick={() => setSelectedReflection(aspect.id)}
                      className={`p-3.5 rounded-2xl text-left text-xs font-bold transition-all flex items-start justify-between cursor-pointer border ${
                        selectedReflection === aspect.id
                          ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                          : 'bg-white/10 hover:bg-white/15 text-slate-200 border-white/10'
                      }`}
                    >
                      <span>{aspect.label}</span>
                      {selectedReflection === aspect.id && (
                        <Check className="w-4 h-4 text-brand-orange shrink-0 ml-2" />
                      )}
                    </button>
                  ))}
                </div>

                {selectedReflection && (
                  <div className="p-4 rounded-2xl bg-white/15 border border-white/20 text-xs text-purple-100 font-medium animate-in fade-in duration-200">
                    <strong className="text-brand-orange block mb-1">BNO Danışman Notu:</strong>
                    {selectedField.reflectionAspects.find(a => a.id === selectedReflection)?.feedback}
                  </div>
                )}
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 p-4 sm:p-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-slate-500 font-medium text-center sm:text-left">
                BNO Kariyer Gelişim Programı • Birebir Yol Haritası
              </span>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCloseDetail}
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer transition"
                >
                  Kapat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleCloseDetail();
                    if (onOpenConsultation) {
                      onOpenConsultation(selectedField.title);
                    } else {
                       const el = document.getElementById('bno-icerikler-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-brand-purple hover:bg-purple-800 text-white text-xs font-black uppercase tracking-wider cursor-pointer shadow-md transition flex items-center justify-center gap-1.5"
                >
                  <span>Bu Alan İçin Hazırlık Planı Oluştur</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default CareerDiscoveryCenter;
