import { BnoProgramDefinition, BnoProgramId, BnoScorecardCategory } from './types';

export const BNO_PROGRAMS: Record<BnoProgramId, BnoProgramDefinition> = {
  'bno-lise': {
    id: 'bno-lise',
    code: 'BNO-LİSE',
    title: 'BNO KOÇLUK GELİŞİM | LİSE',
    shortTitle: 'BNO LİSE',
    subtitle: 'Üniversite ve Gelecek Hazırlık Programı',
    targetAudience: '9, 10, 11 ve 12. sınıf öğrencileri',
    targetGrades: ['9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf'],
    mainMessage: 'Kendini tanı. Hedefini belirle. Geleceğini inşa et.',
    purpose: 'Öğrencinin akademik gelişimini, çalışma düzenini, meslek ve bölüm keşfini ve üniversite hazırlığını tek bir gelişim planı içinde yönetir.',
    accentColor: 'text-cyan-500',
    accentBadge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    themeGradient: 'from-slate-900 via-slate-950 to-cyan-950',
    suggestedFee: '₺4.500 / Ay',
    top5Features: [
      'Kapsamlı Yetenek ve Karakter Analizi',
      'Kendini Tanıma ve Güçlü Yönler',
      'Meslek Keşfi',
      'Bölüm Araştırması',
      'Akademik Gelişim',
      'Haftalık Planlama',
      'Hızlı Okuma ve Anlama',
      'Dikkat ve Odaklanma',
      'Zaman Yönetimi',
      'Motivasyon ve Öz Disiplin',
      'Deneme Analizi',
      'Üniversite ve Gelecek Planlama'
    ],
    modules: [
      {
        number: 1,
        title: 'Başlangıç ve Öğrenci Analizi',
        description: 'Öğrencinin ve velinin mevcut durumunun bütünsel analizi',
        items: [
          'İlk öğrenci derinlemesine tanıma seansı',
          'Veli beklenti ve gözlem görüşmesi',
          'Akademik durum ve ders başarısı tespiti',
          'Çalışma alışkanlığı ve masa başı sürekliliği',
          'Zaman yönetimi ve erteleme eğilimleri',
          'Motivasyon ve öz disiplin değerlendirmesi',
          'Dikkat ve odaklanma analizi'
        ]
      },
      {
        number: 2,
        title: 'Kapsamlı Yetenek ve Karakter Analizi',
        description: 'Eğitsel farkındalık, mizaç ve potansiyel keşfi',
        items: [
          'Güçlü yönlerin tespiti',
          'İlgi alanları envanteri',
          'Yetenek ve yatkınlıklar',
          'Kişisel değerler haritası',
          'Karakter özellikleri ve çalışma stili',
          'Öğrenme tercihleri ve bilişsel kanallar',
          'Gelişime açık alanlar ve aksiyon planı'
        ]
      },
      {
        number: 3,
        title: 'Meslek ve Kariyer Keşfi (BNO Kariyer Entegrasyonu)',
        description: 'Lise programına tam entegre kariyer ve gelecek tasarımı modülü',
        items: [
          'Kendini tanıma ve öz farkındalık',
          'İlgi alanları ve tutkuların keşfi',
          'Güçlü yönler ve yetenek eşleşmesi',
          'Değerler ve yaşam vizyonu',
          'Yetenek ve karakter analizi',
          'Meslek alanlarının araştırılması',
          'Mesleklerin günlük yaşamını tanıma (rutinler ve çalışma ortamı)',
          'Meslek - güçlü yön uyumu',
          'Üniversite bölümleri araştırması ve müfredat incelemesi',
          'Bölüm - meslek bağlantısı',
          'Alternatif meslekler (B ve C planları)',
          'Kariyer karar matrisi'
        ]
      },
      {
        number: 4,
        title: 'Bölüm Keşfi ve Üniversite Araştırması',
        description: 'Üniversite lisans bölümleri ve kariyer eşleşmesi',
        items: [
          'Üniversite bölümlerinin araştırılması',
          'Bölüm müfredat ve içeriklerinin karşılaştırılması',
          'Meslek - bölüm bağlantısı',
          'Alternatif bölümler (Plan B & C)',
          'Ders içerikleri, akreditasyonlar ve fakülteler',
          'Kariyer ve mezuniyet çıktıları'
        ]
      },
      {
        number: 5,
        title: 'Akademik Gelişim & Haftalık Planlama',
        description: 'Ders başarısı, düzenli deneme ve net artışı stratejisi',
        items: [
          'Ders bazlı gerçekçi hedef belirleme',
          'Haftalık kişiselleştirilmiş çalışma planı',
          'Günlük görev ve soru çözüm takibi',
          'Deneme sınavı analizi',
          '4 Temel hata türü analizi (Bilgi, Dikkat, Süre, Okuma)',
          'Akademik performans takibi',
          'Dönem sonu kapsamlı değerlendirme'
        ]
      },
      {
        number: 6,
        title: 'Hızlı Okuma – Anlama – Odaklanma',
        description: 'Fixoku altyapısı ile okuma hızı, anlama ve sınavda süre kontrolü',
        items: [
          'Başlangıç okuma hızı ölçümü (Kelimeler/Dakika)',
          'Okuduğunu anlama oranı ölçümü',
          'Paragraf ve uzun metin çalışmaları',
          'Dikkat ve görsel odaklanma egzersizleri',
          'Sınavlarda süre ve panik yönetimi',
          'Düzenli okuma egzersizleri ve metin stratejisi',
          'Gelişim ölçümü ve periyodik karnelendirme'
        ]
      },
      {
        number: 7,
        title: 'Motivasyon, Öz Disiplin & Zaman Yönetimi',
        description: 'Sorumluluk, öz yönetim ve yüksek motivasyon',
        items: [
          'Öz disiplin geliştirme ve kendi isteğiyle masaya oturma',
          'Erteleme yönetimi (Procrastination engelleme)',
          'İçsel motivasyon kaynakları',
          'Zaman bloklama ve önceliklendirme',
          'Sorumluluk alma bilinci',
          'Özgüven ve duygusal direnç',
          'Sınav kaygısı farkındalığı ve nefes teknikleri'
        ]
      },
      {
        number: 8,
        title: 'Üniversite ve Gelecek Planlama (11 & 12. Sınıf)',
        description: 'TYT / AYT stratejisi, deneme takibi ve bilinçli tercih',
        items: [
          'Bölüm ve fakülte hedefi netleştirme',
          'Üniversite ve kampüs araştırması',
          'TYT / AYT çalışma stratejisi',
          'Deneme ve net artış grafiği takibi',
          'Üniversite tercihi farkındalığı',
          'Kariyer ve üniversite bağlantısı'
        ]
      }
    ],
    gradeRoadmap: [
      {
        grade: '9. Sınıf',
        title: 'Lise Uyumu & Temel Alışkanlıklar',
        focusItems: [
          'Ortaokuldan liseye geçiş uyumu',
          'Düzenli ders çalışma alışkanlığı kazanma',
          'Kendini tanıma ve mizaç farkındalığı',
          'İlk ilgi alanları ve kulüp deneyimleri'
        ]
      },
      {
        grade: '10. Sınıf',
        title: 'Yön Belirleme & Keşif',
        focusItems: [
          'Kariyer yönü ve alan seçimi hazırlığı',
          'Meslek keşfi ve profesyonellerle temas',
          'Bölüm farkındalığı ve fakülte incelemeleri',
          'Okuma hızı ve dikkat gelişim programı'
        ]
      },
      {
        grade: '11. Sınıf',
        title: 'Akademik Derinleşme & Sınav Stratejisi',
        focusItems: [
          'Alan derslerinde derinleşme',
          'TYT temelinin sağlamlaştırılması',
          'Üniversite ve sınav stratejisi belirleme',
          'Bölüm hedefini ilk 3 seviyesine daraltma'
        ]
      },
      {
        grade: '12. Sınıf',
        title: 'Tercih Hazırlığı & Zirve Performans',
        focusItems: [
          'Tercih ve yerleştirme hazırlığı',
          'AYT ve TYT deneme optimizasyonu',
          'Sınav stresi ve süre yönetimi',
          'Üniversiteye geçiş ve kariyer kararı'
        ]
      }
    ],
    studentGains: [
      'Hedef netliği ve gelecek vizyonu',
      'Doğru bölüm ve kariyer farkındalığı',
      'Etkili, sürdürülebilir çalışma düzeni',
      'Sınavlarda süre ve odak yönetimi',
      'Güçlü yönlerini ve öğrenme stilini tanıma',
      'Sorumluluk alma ve öz yönetim becerisi'
    ],
    meetingSystemSummary: 'Haftalık 45-50 dakika birebir seanslar, tamamlanan görevlerin takibi, yeni haftalık hedeflerin oluşturulması ve koçluk notları.',
    parentSupportSummary: 'Aylık periyodik veli değerlendirme görüşmesi, gelişim karnesi sunumu ve şeffaf süreç bilgilendirmesi.'
  },

  'bno-global': {
    id: 'bno-global',
    code: 'BNO-GLOBAL',
    title: 'BNO KOÇLUK GELİŞİM | GLOBAL',
    shortTitle: 'BNO GLOBAL',
    subtitle: 'Yurt Dışında Üniversiteye Hazırlık Programı',
    targetAudience: 'Yurt dışında lisans eğitimi hedefleyen lise öğrencileri',
    targetGrades: ['9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf'],
    mainMessage: 'Daha geniş bir dünya. Daha güçlü bir sen.',
    purpose: 'Öğrencinin meslek ve bölüm kararından başlayarak akademik profilini, İngilizcesini, aktivitelerini ve üniversite başvuru sürecini uzun vadeli olarak planlar.',
    accentColor: 'text-indigo-500',
    accentBadge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    themeGradient: 'from-slate-900 via-slate-950 to-indigo-950',
    suggestedFee: '₺6.500 / Ay',
    top5Features: [
      'Kapsamlı Yetenek ve Karakter Analizi',
      'Meslek Keşfi',
      'Bölüm Kararı',
      'Ülke Araştırması',
      'Üniversite Araştırması',
      'İngilizce Yol Haritası',
      'Profil Geliştirme',
      'Proje ve Aktivite Planlama',
      'CV Hazırlığı',
      'Personal Statement / Essay Süreci',
      'Başvuru Takvimi',
      'Üniversite Başvuruları',
      'Kabul ve Üniversite Kararı'
    ],
    modules: [
      {
        number: 1,
        title: 'BNO Temel Koçluk Modülü',
        description: 'Yurt dışı başarısının omurgası olan güçlü içsel temel',
        items: [
          'Kapsamlı yetenek ve karakter analizi',
          'Güçlü yönler ve değerler haritası',
          'Meslek keşfi ve dünya trendleri',
          'Bölüm kararı ve disiplinlerarası seçenekler',
          'Akademik gelişim (Lise GPA optimizasyonu)',
          'Zaman yönetimi ve ertelemeyi önleme',
          'İçsel motivasyon ve vizyon çalışması',
          'Hızlı okuma ve odaklanma antrenmanı',
          'Haftalık hedef takibi'
        ]
      },
      {
        number: 2,
        title: 'Meslek ve Bölüm Kararı',
        description: 'Uluslararası lisans programları ile doğru eşleşme',
        items: [
          'Meslek alanı küresel araştırması',
          'Yurtdışı lisans bölüm müfredat içerikleri',
          'Bölüm - meslek uyumu analizi',
          'Güçlü yön - bölüm uyumu',
          'Alternatif bölümler (Liberal Arts, Çift Ana Dal)',
          'Bölüm karar matrisi'
        ]
      },
      {
        number: 3,
        title: 'Ülke Keşfi',
        description: 'İngiltere, ABD, Kanada, Hollanda, İtalya, Avrupa ve dünya genelinde destinasyon karşılaştırması',
        items: [
          'Eğitim sistemi (3 yıl vs 4 yıl, kredilendirme)',
          'Bölüm olanakları ve program dili',
          'Şehir, kampüs ve yaşam tarzı',
          'Eğitim ücreti ve yaşam bütçesi',
          'Güvenlik ve vize koşulları',
          'Staj ve part-time çalışma hakları',
          'Mezuniyet sonrası çalışma ve oturum seçenekleri'
        ]
      },
      {
        number: 4,
        title: 'İngilizce Yol Haritası',
        description: 'Uluslararası sınav hazırlığı ve 4 dil becerisi',
        items: [
          'Mevcut İngilizce seviye tespiti (CEFR)',
          'Hedef seviye planlaması (B2/C1)',
          'IELTS / TOEFL / DET / Cambridge sınav ihtiyacı',
          'Hedef skor belirleme (Örn: IELTS 6.5 - 7.5)',
          'Deneme sınavı skor takibi',
          'Sınav takvimi ve başvuru tarihi planı',
          'Reading, Writing, Listening ve Speaking gelişimi'
        ]
      },
      {
        number: 5,
        title: 'Profil Geliştirme (Öz Hakiki Profil)',
        description: 'Rastgele sertifika toplamak değil; hedef bölümle ilişkili ve gerçek tutkuyu gösteren özgün hikaye',
        items: [
          'Sosyal sorumluluk ve toplumsal fayda projeleri',
          'Okul kulüpleri ve liderlik rolleri',
          'Akademik araştırma ve makale yazımı',
          'Uluslararası yarışmalar ve olimpiyatlar',
          'Sürdürülebilir gönüllülük çalışmaları',
          'Prestijli yaz okulu / Summer school seçimleri',
          'Akredite online sertifika kursları (Coursera, edX)',
          'Staj ve kurumsal gözlem deneyimleri',
          'Bölüme özel portfolyo ve kişisel bağımsız proje'
        ]
      },
      {
        number: 6,
        title: 'Üniversite Araştırması & Kısa Liste',
        description: 'Tüm kabul şartları ve son başvuru tarihleriyle tam şeffaf veri',
        items: [
          'Üniversite, ülke ve şehir veri tabanı',
          'Bölüm ve eğitim dili incelemesi',
          'Program süresi ve yıllık maliyet',
          'Burs imkanları ve finansal destekler',
          'Akademik giriş koşulları (GPA, lise tipi)',
          'Dil şartı ve alternatif kabul yolları',
          'Başvuru platformları (UCAS, Common App, Studielink vs.)',
          'Deadline ve erken başvuru (Early Decision/Action) takibi'
        ]
      },
      {
        number: 7,
        title: 'Başvuru Hazırlığı',
        description: 'Öğrencinin özgün yazarlığını koruyan, koçun yapı ve geribildirim sağladığı etik hazırlık',
        items: [
          'Akademik CV ve Aktivite Listesi hazırlığı',
          'Personal Statement (Kişisel Niyet Mektubu) stratejisi',
          'Üniversite ek essayleri (Supplemental essays)',
          'Öğretmen referans mektubu alma stratejisi',
          'Sanat/Tasarım için portfolyo danışmanlığı',
          'Belge kontrolü (Transkript, apostil, pasaport)',
          'Deadline ve son başvuru takvimi takibi'
        ]
      },
      {
        number: 8,
        title: 'Başvuru Takibi & Sonuçlar',
        description: 'Sürecin adım adım durum bazlı kontrolü',
        items: [
          'Hazırlanıyor durumu kontrolü',
          'Gönderildi ve portal onayları',
          'Ek belge taleplerine anında yanıt',
          'Komite inceleme süreci takibi',
          'Mülakat davetleri ve hazırlık simülasyonları',
          'Kabul, Şartlı Kabul, Waitlist ve Red yönetimi'
        ]
      },
      {
        number: 9,
        title: 'Kabul ve Karar Matrisi',
        description: 'Gelen kabuller arasında en bilinçli tercihi yapma',
        items: [
          'Bölüm kalitesi ve akreditasyon',
          'Akademik kadro ve araştırma olanakları',
          'Şehir yaşam maliyeti ve konaklama',
          'Kazanılan burs teklifleri karşılaştırması',
          'Kampüs kültürü ve mezun kariyer ağı',
          'Öğrencinin karakterine ve beklentisine en yüksek uyum'
        ]
      }
    ],
    gradeRoadmap: [
      {
        grade: '9. Sınıf',
        title: 'Kendini Tanıma & Global Farkındalık',
        focusItems: [
          'Karakter analizi ve güçlü yönlerin keşfi',
          'Küresel vizyon ve dünya farkındalığı',
          'İngilizce altyapısını sağlamlaştırma (Reading/Speaking)',
          'İlk meslek ve disiplin ilgilerinin gözlemlenmesi'
        ]
      },
      {
        grade: '10. Sınıf',
        title: 'Bölüm, Ülke Keşfi & Profil İnşası',
        focusItems: [
          'Bölüm ve ülke seçeneklerinin araştırılması',
          'Hedefe uygun aktivite ve proje planı çıkarma',
          'Sosyal sorumluluk veya kulüp liderliği başlatma',
          'Yaz okulu veya online ders planlaması'
        ]
      },
      {
        grade: '11. Sınıf',
        title: 'Sınavlar, Derinleşme & Üniversite Ön Listesi',
        focusItems: [
          'IELTS/TOEFL sınavına giriş ve skor alma',
          'Aktivite ve projelerde derinleşme (Kişisel proje tamamlama)',
          'Üniversite ön listesini hazırlama (Reach, Match, Safety)',
          'CV ve profil taslağının oluşturulması'
        ]
      },
      {
        grade: '12. Sınıf',
        title: 'Kesin Liste, Başvurular & Karar',
        focusItems: [
          'Kesin üniversite başvuru listesinin netleşmesi',
          'Personal Statement ve Essaylerin yazımı ve revizyonu',
          'Öğretmen referansları ve belgelerin yüklenmesi',
          'Kabul sonuçlarının değerlendirilmesi ve kesin kayıt'
        ]
      }
    ],
    studentGains: [
      'Yurt dışı hedefini netleştirme ve somutlaştırma',
      'Hedef bölümüyle uyumlu, sahici ve güçlü bir öğrenci profili',
      'Doğru ülke ve bütçeye en uygun destinasyon seçimi',
      'Karakterine ve yeteneğine en uygun üniversite/bölüm eşleşmesi',
      'Stresten uzak, planlı ve zamanında yürüyen başvuru süreci',
      'Küresel vizyon, bağımsız yaşam sorumluluğu ve öz yönetim'
    ],
    meetingSystemSummary: 'Haftalık veya iki haftada bir 50 dakikalık odaklı seanslar, belge denetimleri, essay geri bildirim toplantıları ve başvuru takvimi takibi.',
    parentSupportSummary: 'Dönemlik veli strateji toplantıları, maliyet ve burs planlama rehberliği, şeffaf süreç raporları.'
  },

  'bno-lgs': {
    id: 'bno-lgs',
    code: 'BNO-LGS',
    title: 'BNO KOÇLUK GELİŞİM | LGS',
    shortTitle: 'BNO LGS',
    subtitle: 'Ortaokul Akademik Gelişim ve LGS Hazırlık Programı',
    targetAudience: '6, 7 ve 8. sınıf öğrencileri',
    targetGrades: ['6. Sınıf', '7. Sınıf', '8. Sınıf'],
    mainMessage: 'Disiplinli çalışma. Doğru strateji. Büyük başarı.',
    purpose: 'Öğrencinin düzenli çalışma alışkanlığı, akademik performansı, dikkat ve odaklanma becerileri ve LGS sınav stratejisini birlikte geliştirir.',
    accentColor: 'text-amber-500',
    accentBadge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    themeGradient: 'from-slate-900 via-slate-950 to-amber-950',
    suggestedFee: '₺4.000 / Ay',
    top5Features: [
      'Öğrenci Tanıma ve Gelişim Analizi',
      'Akademik Takip',
      'Haftalık Ders Planı',
      'Konu Eksiklerinin Takibi',
      'Hızlı Okuma',
      'Okuduğunu Anlama',
      'Paragraf Çalışmaları',
      'Dikkat ve Odaklanma',
      'Deneme Sınavı Analizi',
      'Hata Analizi',
      'Net Takibi',
      'Zaman Yönetimi',
      'Motivasyon',
      'Öz Disiplin',
      'Veli Gelişim Raporu'
    ],
    modules: [
      {
        number: 1,
        title: 'Öğrenci Tanıma ve Gelişim Analizi',
        description: 'Ortaokul dinamiklerine özel potansiyel ve alışkanlık analizi',
        items: [
          'Çalışma alışkanlığı ve masa başı sürekliliği',
          'Dikkat ve konsantrasyon düzeyi',
          'İçsel ve dışsal motivasyon kaynakları',
          'Ödev ve sorumluluk bilinci',
          'Öz disiplin geliştirme alanları',
          'Güçlü dersler ve ilgi alanları',
          'Gelişime açık ders ve konu alanları'
        ]
      },
      {
        number: 2,
        title: 'LGS Akademik Takip',
        description: 'Ders bazında net artışı ve konu eksiği kapama',
        items: [
          'Türkçe, Matematik, Fen, İnkılap, Din, İngilizce durum tespiti',
          'Her ders için gerçekçi hedef net belirleme',
          'Haftalık konu eksikleri listeleme',
          'Haftalık soru çözüm hedefi ve gerçekleşen takip',
          'Haftalık ders performansı değerlendirmesi',
          'Dönem boyu akademik net gelişim grafiği'
        ]
      },
      {
        number: 3,
        title: 'Hızlı Okuma – Anlama – Paragraf',
        description: 'Yeni nesil uzun beceri temelli sorularda fark yaratma',
        items: [
          'Okuma hızı ölçümü ve artışı',
          'Okuduğunu tek seferde doğru anlama',
          'Uzun paragraf sorularını çözme taktikleri',
          'Yeni nesil uzun sorularda dikkat dağılmasını önleme',
          'Soru kökünü ve olumsuz ifadeleri doğru okuma',
          'Sınavda süre yetiştirme ve tempo kontrolü',
          'Görsel ve grafik okuma dikkati'
        ]
      },
      {
        number: 4,
        title: 'Deneme Sınavı Analizi',
        description: 'Hataların anatomisini çıkarma ve tekrarlamama',
        items: [
          'Bilgi eksikliği nedeniyle yapılan yanlışlar',
          'Dikkat hatası (İşlem, kaydırma, dikkatsizlik)',
          'Soruyu yanlış/eksik okuma',
          'Süre yetmediği için boş kalan/aceleye gelen sorular',
          'İşlem hatası ve işlem kalabalığı',
          'İki seçenek arasında kalma ve çeldirici analizi',
          'Sınav anı kaygısı ve panik kaynaklı hatalar',
          'Hata defteri tutma ve haftalık tekrar sistemi'
        ]
      },
      {
        number: 5,
        title: 'Haftalık Ders Planı',
        description: 'Hayatla uyumlu dengeli çalışma rutini',
        items: [
          'Okul saatleri ve etüt planı',
          'Konu tekrarı blokları',
          'Gereken soru çözüm hedefleri',
          'Haftalık deneme çözme zamanları',
          'Dinlenme ve serbest zaman',
          'Düzenli uyku ve beslenme rutini',
          'Telefon, tablet ve ekran kısıtlaması dengesi',
          'Sosyal ve sportif aktivite zamanı'
        ]
      },
      {
        number: 6,
        title: 'Zaman Yönetimi',
        description: 'Günlük ve haftalık hayatı planlama becerisi',
        items: [
          'Günlük öncelikli çalışma listesi',
          'Haftalık çalışma ajandası',
          'Öncelik belirleme (Zor dersi öne alma)',
          'Ders çalışmayı erteleme alışkanlığını kırma',
          'Pomodoro ve blok çalışma teknikleri'
        ]
      },
      {
        number: 7,
        title: 'Motivasyon ve Öz Disiplin',
        description: 'Süreçten zevk alma ve hedefe odaklanma',
        items: [
          'Kendi isteğiyle masaya oturma alışkanlığı',
          'Günlük görevleri ertelemeden tamamlama',
          'Planı zor günlerde dahi sürdürme direnci',
          'Hedef lise belirleme ve görselleştirme',
          'Başarı adımlarını kutlama ve özgüven'
        ]
      },
      {
        number: 8,
        title: 'Sınav Kaygısı ile Baş Etme',
        description: 'Zihinsel rahatlama ve deneme psikolojisi',
        items: [
          'Sınav öncesi akşam ve sabah rutini oluşturma',
          'Deneme sonrası soğukkanlı değerlendirme',
          'Kaygı belirtilerini tanıma ve nefes egzersizleri',
          'Kötü geçen bir denemeden sonra demoralize olmadan devam etme',
          'Gerçekçi ve pozitif hedef zihniyeti'
        ]
      },
      {
        number: 9,
        title: 'Veli Takibi ve İş Birliği',
        description: 'Öğrenci-veli-koç üçgeninde huzurlu ve sonuç odaklı iletişim',
        items: [
          'Aylık düzenli birebir veli görüşmesi',
          'Akademik durum ve net değişim tablosu',
          'Haftalık görev tamamlama istatistikleri',
          'Dikkat ve çalışma alışkanlığı gözlemleri',
          'Koçun pedagojik geri bildirimleri',
          'Gelecek ayın öncelikli hedefleri'
        ]
      }
    ],
    gradeRoadmap: [
      {
        grade: '6. Sınıf',
        title: 'Temel Beceriler & Çalışma Alışkanlığı',
        focusItems: [
          'Ortaokul temel ders temellerini güçlendirme',
          'Düzenli kitap okuma ve dikkat egzersizleri',
          'Günlük masa başı çalışma alışkanlığı kazanma',
          'Sorumluluk alma ve okul başarısını koruma'
        ]
      },
      {
        grade: '7. Sınıf',
        title: 'Konu Hakimiyeti & Deneme Pratiği',
        focusItems: [
          '7. sınıf müfredatını eksiksiz tamamlama',
          'İlk yeni nesil soru kalıplarına alışma',
          'Hafif tempo deneme sınavı pratiği',
          'Zaman yönetimi ve paragraf hızlandırma'
        ]
      },
      {
        grade: '8. Sınıf',
        title: 'Yoğun LGS Hazırlığı & Zirve Performans',
        focusItems: [
          'Haftalık düzenli deneme sınavları ve analizler',
          'Ders bazlı net artış stratejileri',
          'Hata türlerini sıfıra indirme çalışmaları',
          'Hedef lise tespiti ve tercih danışmanlığı'
        ]
      }
    ],
    studentGains: [
      'Kendi kendine yeten düzenli çalışma alışkanlığı',
      'Net artışı getiren analiz odaklı çalışma takibi',
      'Paragraf ve uzun sorularda süre kazanımı ve yüksek anlama',
      'Sorumluluk bilinci ve ödevlerini zamanında yapma',
      'LGS sürecine kaygısız, stratejik ve güvenli hazırlık'
    ],
    meetingSystemSummary: 'Haftalık 40-50 dakika birebir seans, haftalık soru ve konu hedeflerinin denetimi, yeni hafta planlaması.',
    parentSupportSummary: 'Her ay düzenli veli bilgilendirme seansı, PDF gelişim karnesi ve koç değerlendirme notları.'
  }
};

// ----------------------------------------------------
// BNO ORTAK GELİŞİM MODELİ (6 Aşamalı Model)
// ----------------------------------------------------
export interface BnoModelStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  color: string;
  iconName: string;
}

export const BNO_ORTAK_GELISIM_MODELI: BnoModelStep[] = [
  {
    step: 1,
    title: 'TANI',
    subtitle: 'Öğrencinin mevcut durumunu tanırız.',
    description: 'Akademik durum, çalışma alışkanlığı, zaman yönetimi, dikkat ve motivasyon düzeyini başlangıç analizleriyle tespit ederiz.',
    badge: '01. Adım',
    color: 'from-blue-600 to-cyan-600',
    iconName: 'Compass'
  },
  {
    step: 2,
    title: 'KEŞFET',
    subtitle: 'Güçlü yönlerini ve ilgi alanlarını belirleriz.',
    description: 'Yetenek ve karakter analizi, güçlü yönler, ilgi alanları, değerler ve gelişim ihtiyaçlarını derinlemesine ortaya çıkarırız.',
    badge: '02. Adım',
    color: 'from-cyan-600 to-teal-600',
    iconName: 'Sparkles'
  },
  {
    step: 3,
    title: 'HEDEFLE',
    subtitle: 'Akademik ve kişisel hedefleri oluştururuz.',
    description: 'Meslek, bölüm, üniversite ya da lise hedefini netleştirir; kısa ve uzun vadeli somut başarı rotası çizeriz.',
    badge: '03. Adım',
    color: 'from-teal-600 to-emerald-600',
    iconName: 'Target'
  },
  {
    step: 4,
    title: 'PLANLA',
    subtitle: 'Öğrenciye özel yol haritası hazırlarız.',
    description: 'Öğrencinin ritmine, okul temposuna ve eksiklerine göre haftalık ders, soru, okuma ve gelişim planı oluştururuz.',
    badge: '04. Adım',
    color: 'from-emerald-600 to-amber-600',
    iconName: 'Calendar'
  },
  {
    step: 5,
    title: 'UYGULA',
    subtitle: 'Görüşmeler ve takip sistemiyle ilerleriz.',
    description: 'Haftalık birebir görüşmeler, günlük görevler, deneme analizleri ve odaklanma çalışmalarıyla planı hayata geçiririz.',
    badge: '05. Adım',
    color: 'from-amber-600 to-orange-600',
    iconName: 'CheckCircle'
  },
  {
    step: 6,
    title: 'ÖLÇ',
    subtitle: 'Gelişimi düzenli değerlendirir, güncelleriz.',
    description: 'Öğrenci Gelişim Karnesi, net takipleri ve veli raporlarıyla gelişimi ölçer; stratejimizi sürekli güncel tutarız.',
    badge: '06. Adım',
    color: 'from-orange-600 to-purple-600',
    iconName: 'BarChart3'
  }
];

export const BNO_COMMON_TIMELINE_STEPS = BNO_ORTAK_GELISIM_MODELI;

// ----------------------------------------------------
// BNO'DA NELER ÜZERİNDE ÇALIŞIYORUZ? (16 Odak Alanı)
// ----------------------------------------------------
export interface BnoWorkArea {
  id: string;
  title: string;
  category: 'akademik' | 'kariyer' | 'kisisel' | 'sinav_global';
  icon: string;
  desc: string;
}

export const BNO_WORK_AREAS: BnoWorkArea[] = [
  { id: '1', title: 'Akademik Gelişim', category: 'akademik', icon: 'GraduationCap', desc: 'Ders başarısı, konu eksiği kapama ve düzenli ders çalışma temposu.' },
  { id: '2', title: 'Meslek Keşfi', category: 'kariyer', icon: 'Briefcase', desc: 'Geleceğin meslekleri, profesyonel çalışma rutinleri ve yetkinlik uyumu.' },
  { id: '3', title: 'Bölüm Seçimi', category: 'kariyer', icon: 'Compass', desc: 'Üniversite lisans bölümleri, müfredat incelemesi ve doğru alan eşleşmesi.' },
  { id: '4', title: 'Kariyer Planlama', category: 'kariyer', icon: 'TrendingUp', desc: 'Liseden üniversiteye, stajlardan mezuniyet vizyonuna kariyer matrisi.' },
  { id: '5', title: 'Yetenek ve Güçlü Yönler', category: 'kisisel', icon: 'Sparkles', desc: 'Bireysel potansiyeli, doğal yatkınlıkları ve baskın becerileri keşfetme.' },
  { id: '6', title: 'Karakter ve Öz Farkındalık', category: 'kisisel', icon: 'Heart', desc: 'Mizaç özellikleri, değerler ve öğrencinin kendi kimliğini tanıması.' },
  { id: '7', title: 'Hızlı Okuma', category: 'akademik', icon: 'Zap', desc: 'Göz kası antrenmanları ve kelime algılama hızını 2-3 katına çıkarma.' },
  { id: '8', title: 'Okuduğunu Anlama', category: 'akademik', icon: 'BookOpen', desc: 'Paragraf çözüm stratejileri, ana fikir yakalama ve derin anlama.' },
  { id: '9', title: 'Dikkat ve Odaklanma', category: 'kisisel', icon: 'Target', desc: 'Masa başında konsantrasyon süresini artırma ve dikkat hatalarını önleme.' },
  { id: '10', title: 'Zaman Yönetimi', category: 'kisisel', icon: 'Clock', desc: 'Zaman bloklama, erteleme alışkanlığını kırma ve dengeli yaşam ritmi.' },
  { id: '11', title: 'Motivasyon', category: 'kisisel', icon: 'Flame', desc: 'Dış baskılara bağımlı kalmadan içsel çalışma isteği ve azim inşa etme.' },
  { id: '12', title: 'Öz Disiplin', category: 'kisisel', icon: 'ShieldCheck', desc: 'Kendi kendine masaya oturma, sorumluluk alma ve sözünü tutma iradesi.' },
  { id: '13', title: 'Sınav Stratejisi', category: 'sinav_global', icon: 'Award', desc: 'Turlama tekniği, süre yönetimi ve 4 temel hata türü analizi.' },
  { id: '14', title: 'İngilizce Gelişim Planı', category: 'sinav_global', icon: 'Globe', desc: 'IELTS / TOEFL / DET hazırlık takvimi ve akademik İngilizce seviyesi.' },
  { id: '15', title: 'Yurt Dışı Üniversite Hazırlığı', category: 'sinav_global', icon: 'Plane', desc: 'Profil inşası, kişisel proje, CV, essay süreci ve başvuru takvimi.' },
  { id: '16', title: 'Üniversite Araştırması', category: 'kariyer', icon: 'Building2', desc: 'Yurt içi ve yurt dışı kampüsler, akreditasyonlar ve mezuniyet ağları.' }
];

// ----------------------------------------------------
// SIK SORULAN SORULAR (10 Soru)
// ----------------------------------------------------
export interface BnoFaqItem {
  id: number;
  question: string;
  answer: string;
}

export const BNO_FAQ_ITEMS: BnoFaqItem[] = [
  {
    id: 1,
    question: 'BNO Koçluk nedir?',
    answer: 'BNO Koçluk Programları; öğrencinin akademik gelişimini, çalışma alışkanlıklarını, güçlü yönlerini, meslek ve bölüm tercihlerini ve gelecek hedeflerini birlikte ele alan kişiye özel gelişim programlarıdır. Amacımız öğrenci adına karar vermek değil; öğrencinin kendini tanımasını, doğru hedefler oluşturmasını ve kendi gelişim sürecinin sorumluluğunu almasını desteklemektir.'
  },
  {
    id: 2,
    question: 'Program özel dersten farklı mı?',
    answer: 'Evet, tamamen farklıdır. Özel ders belirli bir dersin konu anlatımına odaklanırken, BNO Koçluk öğrencinin tüm derslerini nasıl çalışacağını, zamanını nasıl yöneteceğini, motivasyonunu, odaklanmasını ve kariyer hedeflerini sistematik olarak yönetir. Öğrenciye balık vermek yerine balık tutmayı öğretir.'
  },
  {
    id: 3,
    question: 'Koç öğrencinin ders programını mı yapıyor?',
    answer: 'Koç öğrenci adına tek taraflı bir liste dayatmaz; öğrencinin okul saatleri, deneme sonuçları, dinlenme ihtiyaçları ve yaşam temposunu dikkate alarak öğrenciyle birlikte sürdürülebilir, gerçekçi ve uygulanabilir bir haftalık plan oluşturur.'
  },
  {
    id: 4,
    question: 'Meslek seçimine nasıl yardımcı oluyorsunuz?',
    answer: 'BNO Lise programında yer alan Meslek ve Kariyer Keşfi modülü ile; karakter envanterleri, güçlü yön analizleri, mesleklerin günlük yaşam rutinleri, üniversite bölümleri araştırması ve alternatif kariyer matrisleriyle öğrencinin bilinçli ve sağlam bir gelecek tercihi yapmasını sağlıyoruz.'
  },
  {
    id: 5,
    question: 'Yetenek ve karakter analizi nedir?',
    answer: 'Klinik veya psikolojik tanı koymadan; eğitsel farkındalık, mizaç ve potansiyel keşfi odağında öğrencinin güçlü yönlerini, öğrenme tercihlerini, problem çözme biçimini ve içsel motivasyon kaynaklarını tespit eden bilimsel envanter çalışmasıdır.'
  },
  {
    id: 6,
    question: 'Hızlı okuma programı kimler için uygundur?',
    answer: 'Özellikle yeni nesil uzun paragraf ve mantık sorularında süre sıkıntısı yaşayan, okurken dikkatini toparlamakta zorlanan ve sınav yetiştirme kaygısı taşıyan tüm ortaokul ve lise öğrencileri için uygundur. Fixoku altyapısıyla desteklenir.'
  },
  {
    id: 7,
    question: 'LGS programında akademik takip nasıl yapılıyor?',
    answer: '6 temel ders için her hafta net hedefleri belirlenir, günlük soru ve konu takibi yapılır. Yapılan deneme sınavları 4 Temel Hata Türü (Bilgi, Dikkat, Süre, Okuma) üzerinden taranır ve telafi planı anında devreye alınır.'
  },
  {
    id: 8,
    question: 'Yurt dışı programına hangi sınıfta başlanmalı?',
    answer: 'Yurt dışı üniversite hazırlığı için en ideal başlangıç 9 veya 10. sınıftır. Bu sayede öğrencinin GPA ortalaması, İngilizce düzeyi (IELTS/TOEFL), ders dışı aktiviteleri, projeleri ve CV portfolyosu stressiz bir takvimle inşa edilir. 11 ve 12. sınıfta ise yoğunlaştırılmış başvuru ve essay danışmanlığı yürütülür.'
  },
  {
    id: 9,
    question: 'Veli süreç hakkında nasıl bilgi alıyor?',
    answer: 'Öğrencinin bireysel çalışma alanına ve özerkliğine saygı gösterirken, velimizi sürecin asla dışında bırakmıyoruz. Başlangıç veli görüşmesi, periyodik değerlendirme toplantıları ve 11 boyutlu Öğrenci Gelişim Karnesi içeren aylık resmi raporlarla tam şeffaflık sağlıyoruz.'
  },
  {
    id: 10,
    question: 'Program online yapılabilir mi?',
    answer: 'Evet. BNO Koçluk Programları interaktif ekran paylaşımları, dijital takip araçları, görüntülü birebir koçluk görüşmeleri ve esnek saat seçenekleriyle Türkiye\'nin ve dünyanın her yerindeki öğrencilerimiz için online olarak verimle yürütülmektedir.'
  }
];

// ----------------------------------------------------
// ÖĞRENCİ GELİŞİM KARNESİ (11 Boyut)
// ----------------------------------------------------
export const BNO_SCORECARD_CATEGORIES: BnoScorecardCategory[] = [
  { key: 'academicPerformance', title: 'Akademik Performans', description: 'Okul notları, ders başarısı ve sınav ortalaması' },
  { key: 'selfDiscipline', title: 'Öz Disiplin', description: 'Masaya kendi isteğiyle oturma ve planı sürdürme gücü' },
  { key: 'timeManagement', title: 'Zaman Yönetimi', description: 'Günlük ve haftalık zamanı dengeli ve verimli kullanma' },
  { key: 'motivation', title: 'Motivasyon', description: 'İçsel heves, zorluklara karşı direnç ve pes etmeme' },
  { key: 'focusAttention', title: 'Dikkat / Odaklanma', description: 'Ders ve test anında dikkat dağıtıcıları kontrol etme' },
  { key: 'targetClarity', title: 'Hedef Netliği', description: 'Kariyer, bölüm veya lise hedefine olan inanç ve netlik' },
  { key: 'responsibility', title: 'Sorumluluk', description: 'Ödev, proje ve koçluk görevlerini eksiksiz tamamlama' },
  { key: 'selfAwareness', title: 'Kendini Tanıma', description: 'Güçlü yönlerini ve geliştirilmesi gereken alanları bilme' },
  { key: 'careerMajorAwareness', title: 'Meslek / Bölüm Farkındalığı', description: 'Geleceğin kariyer ve üniversite imkanlarını kavrama' },
  { key: 'englishProgress', title: 'İngilizce Gelişimi', description: 'Dil seviyesi, kelime ve uluslararası sınav hazırbulunuşluğu' },
  { key: 'examManagement', title: 'Sınav Yönetimi', description: 'Süre kontrolü, turlama tekniği ve kaygı yönetimi' }
];

export const DEFAULT_SCORECARD_SCORES = {
  academicPerformance: { initial: 6, midterm: 7, final: 8 },
  selfDiscipline: { initial: 5, midterm: 7, final: 8 },
  timeManagement: { initial: 4, midterm: 6, final: 8 },
  motivation: { initial: 6, midterm: 7, final: 9 },
  focusAttention: { initial: 5, midterm: 6, final: 8 },
  targetClarity: { initial: 4, midterm: 7, final: 9 },
  responsibility: { initial: 6, midterm: 8, final: 9 },
  selfAwareness: { initial: 5, midterm: 7, final: 8 },
  careerMajorAwareness: { initial: 4, midterm: 7, final: 9 },
  englishProgress: { initial: 5, midterm: 6, final: 7 },
  examManagement: { initial: 5, midterm: 7, final: 8 }
};
