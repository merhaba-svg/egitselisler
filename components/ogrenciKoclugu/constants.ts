// ====================================================
// ÖĞRENCİ KOÇLUĞU SİSTEMİ - CONSTANTS & SEED DATA
// ====================================================

import { 
  TwelveWeekStep, 
  CoachingTimelineStep, 
  CoachingFormTool, 
  ExtendedCoachingStudent 
} from './types';

export const DEFAULT_12_WEEK_PROGRAM: TwelveWeekStep[] = [
  {
    week: 1,
    title: 'Tanışma ve Öğrenci Profili',
    goal: 'Öğrenciyi tanımak ve güven temelli koçluk ilişkisini kurmak.',
    topics: [
      'Öğrenci beklentileri ve vizyon',
      'Güçlü yönler ve yetenekler',
      'Zorlandığı alanlar ve engeller',
      'Okul hayatı ve sosyal dinamikler',
      'Mevcut ders çalışma alışkanlıkları'
    ],
    status: 'Tamamlandı',
    completedDate: '2026-08-25',
    studentNotes: 'İlk görüşmede hedef ve beklentilerimi net bir şekilde konuştuk.',
    coachNotes: 'Öğrenci açık fikirli, içgörüye sahip ve sorumluluk almaya istekli.'
  },
  {
    week: 2,
    title: 'Öz Disiplin ve Akademik Durum',
    goal: 'Mevcut ders ve odak durumunu somut verilerle analiz etmek.',
    topics: [
      'Çalışmaya başlama eşiği',
      'Plan uygulama ve devamlılık',
      'Dikkat dağıtıcıların analizi',
      'Sorumluluk alma bilinci',
      'Akademik başlangıç verileri ve notlar'
    ],
    status: 'Tamamlandı',
    completedDate: '2026-09-01',
    studentNotes: 'Masa başına geçmekte zorlandığımı ve telefonun dikkatimi böldüğünü fark ettim.',
    coachNotes: '5 Dakika kuralı ve telefon bildirimlerini sessize alma stratejisi başlatıldı.'
  },
  {
    week: 3,
    title: 'Güçlü Yönler',
    goal: 'Karakter ve bilişsel potansiyeli akademik başarıya kanalize etmek.',
    topics: [
      'Güçlü kişisel özellikler',
      'Geçmiş başarıların analizi',
      'Kritik becerilerin keşfi',
      'Güçlü yönleri akademik hayata taşıma stratejisi'
    ],
    status: 'Tamamlandı',
    completedDate: '2026-09-08',
    studentNotes: 'Analitik düşünme ve özet çıkarma becerimi fark ettim.',
    coachNotes: 'Görsel haritalandırma tekniğini çok hızlı kavradı.'
  },
  {
    week: 4,
    title: 'Kendini Tanıma ve Değerler',
    goal: 'Bireysel değerler ile akademik ve kişisel hedefleri uyumlamak.',
    topics: [
      'Temel yaşam değerleri',
      'Gerçek ilgi alanları',
      'Kişisel motivasyon kaynakları',
      'Enerji veren aktiviteler',
      'Gizli potansiyel alanları'
    ],
    status: 'Devam Ediyor',
    studentNotes: 'Merak ve adalet değerlerimin beni harekete geçirdiğini anladım.',
    coachNotes: 'Kariyer ve bölüm seçiminde temel değerler ekseni baz alınacak.'
  },
  {
    week: 5,
    title: 'Hedef Belirleme',
    goal: 'Yıllık ve aylık hedefleri ölçülebilir haftalık adımlara dönüştürmek.',
    topics: [
      'Yıllık vizyon hedefi',
      '3 aylık ara hedefler',
      'Aylık gelişim ve net hedefi',
      'Haftalık mikro hedefler',
      'Hedefin "Neden"i ve ilk adım kuralı'
    ],
    status: 'Bekliyor'
  },
  {
    week: 6,
    title: 'Zaman Yönetimi',
    goal: 'Haftalık 168 saati bilinçli yöneterek kişisel çalışma planını kurmak.',
    topics: [
      'Haftalık zaman analizi (168 saat)',
      'Okul ve kurs zamanı',
      'Uyku ve biyolojik ritim',
      'Ekran ve telefon süreleri',
      'Sosyal hayat ve dinlenme',
      'Haftalık kişisel çalışma planı tasarımı'
    ],
    status: 'Bekliyor'
  },
  {
    week: 7,
    title: 'Erteleme ve Harekete Geçme',
    goal: 'Erteleme döngüsünü kırarak başlama alışkanlığı geliştirmek.',
    topics: [
      'Ertelemenin psikolojik kökenleri',
      '5 dakika başlangıç kuralı',
      'Büyük görevleri küçük mikro adımlara bölme',
      'Harekete geçme ve akışa girme ritüelleri'
    ],
    status: 'Bekliyor'
  },
  {
    week: 8,
    title: 'Motivasyon',
    goal: 'Dışsal onaydan içsel motivasyon ve tatmin mekanizmasına geçmek.',
    topics: [
      'Öğrenciyi motive eden iç faktörler',
      'İç motivasyon vs dış baskı',
      'Başarı ve yetkinlik hissi',
      'İlerlemeyi görünür kılma ve takip'
    ],
    status: 'Bekliyor'
  },
  {
    week: 9,
    title: 'Özgüven ve Öz Farkındalık',
    goal: 'İçsel diyaloğu güçlendirmek ve öz şefkatli farkındalık kazanmak.',
    topics: [
      'Güçlü yönlerin pekiştirilmesi',
      'Kazanılan başarılar arşivi',
      'Olumlu ve yapıcı iç konuşma',
      'Öğrencinin kendi kendini objektif değerlendirmesi'
    ],
    status: 'Bekliyor'
  },
  {
    week: 10,
    title: 'Sınav Yönetimi',
    goal: 'Sınav anı kaygısını, süreyi ve dikkat stratejilerini yönetmek.',
    topics: [
      'Sınav kaygısı ve bedensel tepkiler',
      'Soru başına süre yönetimi (Turlama taktiği)',
      'Odaklanma ve dikkat korunumu',
      'Deneme analizi ve 8 hata türü tespiti'
    ],
    status: 'Bekliyor'
  },
  {
    week: 11,
    title: 'Kendi Sistemini Kurma',
    goal: 'Öğrencinin dış rehbere ihtiyaç duymadan kendi sürecini yönetmesi.',
    topics: [
      'Öğrenci kendi haftalık planını oluşturur',
      'Kendi hedeflerini yazar ve takip eder',
      'Kendi görev ve ödevlerini belirler',
      'Kendi haftalık performansını değerlendirir'
    ],
    status: 'Bekliyor'
  },
  {
    week: 12,
    title: 'Değerlendirme ve Yeni Yol Haritası',
    goal: 'Gelişimi başlangıçla kıyaslamak ve sonraki dönem rotasını çizmek.',
    topics: [
      'Başlangıç değerlendirmesini tekrar uygulama',
      'Başlangıç ve bitiş skorlarını karşılaştırma',
      'Kapsamlı Gelişim Raporu oluşturma',
      'Gelecek dönem yeni yol haritası ve mezuniyet'
    ],
    status: 'Bekliyor'
  }
];

export const DEFAULT_TWELVE_WEEK_PROGRAM = DEFAULT_12_WEEK_PROGRAM;

export const DEFAULT_TIMELINE_STEPS: CoachingTimelineStep[] = [
  { stepIndex: 1, title: 'Yeni Kayıt', description: 'Öğrenci ve veli ilk kayıt bilgileri alındı.', isCompleted: true, isActive: false, completedDate: '2026-08-20' },
  { stepIndex: 2, title: 'Veli Ön Görüşmesi', description: 'Veli beklentileri ve 7 kritik soru analiz edildi.', isCompleted: true, isActive: false, completedDate: '2026-08-22' },
  { stepIndex: 3, title: 'Öğrenci Tanışma Görüşmesi', description: 'Öğrenciyle güven bağı ve beklenti oturumu yapıldı.', isCompleted: true, isActive: false, completedDate: '2026-08-25' },
  { stepIndex: 4, title: 'Başlangıç Değerlendirmesi', description: 'Öğrenci 12 soruluk test ve koç 12 yetkinlik puanlaması tamamlandı.', isCompleted: true, isActive: false, completedDate: '2026-08-26' },
  { stepIndex: 5, title: 'Öncelikli Gelişim Alanı Belirleme', description: 'Hedef ve gelişim odak alanı netleştirildi.', isCompleted: true, isActive: false, completedDate: '2026-08-28' },
  { stepIndex: 6, title: 'Koçluk Planının Oluşturulması', description: '12 haftalık program kişiselleştirildi.', isCompleted: true, isActive: false, completedDate: '2026-08-30' },
  { stepIndex: 7, title: 'Haftalık Koçluk Görüşmeleri', description: 'Düzenli birebir görüşmeler yürütülüyor.', isCompleted: false, isActive: true },
  { stepIndex: 8, title: 'Haftalık Hedef & Görev Takibi', description: 'Görev ve plan uygulama oranları izleniyor.', isCompleted: false, isActive: false },
  { stepIndex: 9, title: 'Akademik Takip', description: 'Ders ve deneme sınavı sonuçları analiz ediliyor.', isCompleted: false, isActive: false },
  { stepIndex: 10, title: 'Aylık Veli Geri Bildirimi', description: 'Aylık Veli Gelişim Raporu düzenli sunuluyor.', isCompleted: false, isActive: false },
  { stepIndex: 11, title: 'Ara Değerlendirme', description: '6. hafta ara kontrolü ve rota revizyonu.', isCompleted: false, isActive: false },
  { stepIndex: 12, title: 'Final & Yeni Dönem Planı', description: 'Son değerlendirme ve yeni dönem yol haritası.', isCompleted: false, isActive: false },
];

export const DEFAULT_COACHING_FORMS: CoachingFormTool[] = [
  {
    id: 'form-1',
    formName: 'Kişisel Değerler ve İlgi Alanları Haritası',
    description: 'Öğrencinin karar alırken arkasında durduğu temel değerleri ve içsel motivasyonunu keşfetme çalışma formu.',
    category: 'Değerler',
    downloadFileName: 'Degerler_ve_Ilgi_Haritasi_EgitselIsler.pdf',
    fileFormat: 'PDF',
    studentsUsedCount: 24,
    lastUsedDate: '2026-09-10',
    templateQuestions: ['Seni en çok heyecanlandıran anlar neler?', 'Hangi durumlarda zamanın nasıl geçtiğini unutursun?', 'Senin için vazgeçilmez 5 değer nedir?']
  },
  {
    id: 'form-2',
    formName: '168 Saat Zaman Analizi & Haftalık Matris',
    description: 'Bir haftalık 168 saatin okul, uyku, telefon, ders ve sosyalleşme dağılımını gösteren zaman yönetimi aracı.',
    category: 'Zaman Yönetimi',
    downloadFileName: '168_Saat_Zaman_Analizi_Sablonu.pdf',
    fileFormat: 'ŞABLON',
    studentsUsedCount: 38,
    lastUsedDate: '2026-09-12',
    templateQuestions: ['Haftalık kaç saat uyuyorsun?', 'Günde ortalama ekran süren ne kadar?', 'Verimli ders çalışma blokların hangileri?']
  },
  {
    id: 'form-3',
    formName: 'Erteleme Kırıcı: 5 Dakika Başlangıç Protokolü',
    description: 'Dersin başına oturmakta zorlanan öğrencilere başlama ivmesi kazandıran mikroadım egzersiz tablosu.',
    category: 'Erteleme',
    downloadFileName: '5_Dakika_Baslangic_Protokolu.pdf',
    fileFormat: 'FORM',
    studentsUsedCount: 19,
    lastUsedDate: '2026-09-11'
  },
  {
    id: 'form-4',
    formName: 'Deneme Sınavı 8 Hata Türü Analiz Çizelgesi',
    description: 'Denemelerde yanlış yapılan soruları Bilgi, Dikkat, Süre, Kaygı ve İşlem hatası olarak kategorize eden analiz tablosu.',
    category: 'Sınav',
    downloadFileName: '8_Hata_Turu_Deneme_Analizi.pdf',
    fileFormat: 'PDF',
    studentsUsedCount: 42,
    lastUsedDate: '2026-09-13'
  },
  {
    id: 'form-5',
    formName: 'Akademik Güçlü Yönler ve SWOT Çizelgesi',
    description: 'Öğrencinin güçlü derslerini, fırsatlarını ve tehdit oluşturan alışkanlıklarını haritalandıran koçluk aracı.',
    category: 'Güçlü Yönler',
    downloadFileName: 'Ogrenci_SWOT_ve_Guclu_Yonler.docx',
    fileFormat: 'DOCX',
    studentsUsedCount: 29,
    lastUsedDate: '2026-09-08'
  },
  {
    id: 'form-6',
    formName: 'Kişisel Sorumluluk ve Öz Disiplin Takip Çetelesi',
    description: 'Öğrencinin her gün kendi belirlediği 3 ana rutini yerine getirip getirmediğini işaretlediği öz takip kartı.',
    category: 'Kendini Tanıma',
    downloadFileName: 'Oz_Disiplin_ve_Rutin_Cetelem.pdf',
    fileFormat: 'ŞABLON',
    studentsUsedCount: 31,
    lastUsedDate: '2026-09-12'
  },
  {
    id: 'form-7',
    formName: 'Akıllı Hedef (SMART) Belirleme Formu',
    description: 'Hedefleri soyut temennilerden çıkarıp Ölçülebilir, Ulaşılabilir, İlgili ve Zaman Sınırlı hale getiren çalışma kağıdı.',
    category: 'Hedef',
    downloadFileName: 'SMART_Hedef_Belirleme_Rehberi.pdf',
    fileFormat: 'FORM',
    studentsUsedCount: 35,
    lastUsedDate: '2026-09-09'
  },
  {
    id: 'form-8',
    formName: 'Sınav Kaygısı ve İç Diyalog Düzenleme Formu',
    description: 'Olumsuz inançları ("Yapamayacağım", "Süre yetmeyecek") tespit edip güçlendirici gerçekçi inançlara dönüştürme aracı.',
    category: 'Özgüven',
    downloadFileName: 'Sinav_Kaygisi_ve_Yeniden_Cerceveleme.pdf',
    fileFormat: 'PDF',
    studentsUsedCount: 16,
    lastUsedDate: '2026-09-07'
  },
  {
    id: 'form-9',
    formName: 'Ders Konu Eksikleri ve Kapanış Takip Tablosu',
    description: 'Matematik, Fen, Türkçe gibi derslerde eksik kalan konuları ve çözüm aşamalarını adım adım gösteren takip tablosu.',
    category: 'Akademik Takip',
    downloadFileName: 'Konu_Eksigi_ve_Kapanis_Tablosu.docx',
    fileFormat: 'DOCX',
    studentsUsedCount: 27,
    lastUsedDate: '2026-09-13'
  },
  {
    id: 'form-10',
    formName: 'Kariyer ve Meslek Keşif Matrisi',
    description: 'YÖK Atlas, ilgi alanları ve mizaç analizi ile meslekleri eşleştiren derinlemesine araştırma formu.',
    category: 'Kariyer',
    downloadFileName: 'Kariyer_ve_Meslek_Kesif_Matrisi.pdf',
    fileFormat: 'PDF',
    studentsUsedCount: 22,
    lastUsedDate: '2026-09-05'
  }
];

export const INITIAL_SEED_STUDENTS: ExtendedCoachingStudent[] = [];

// LocalStorage helpers for durable synchronization
const STORAGE_KEY = 'yuka_crm_students';

export function getStoredStudents(): ExtendedCoachingStudent[] {
  try {
    // User requested: "AKTİF KOÇLUK ALAN ÖĞRENCİ LİSTESİNİ SİL. TÜM BİLGİLERİ KALDIR"
    if (!localStorage.getItem('bno_coaching_students_wiped_v2')) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      localStorage.setItem('bno_coaching_students_wiped_v2', 'true');
      return [];
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [];
    }
    // Filter out old seed/demo students if present ('std-101', 'std-102', Defne Yılmaz, etc.)
    const filtered = parsed.filter((item: any) => {
      if (!item || !item.id) return false;
      if (item.id === 'std-101' || item.id === 'std-102' || item.id === 'std-103' || item.id === 'std-104') return false;
      if (item.studentName === 'Defne Yılmaz' || item.studentName === 'Mert Kaya' || item.studentName === 'Zeynep Aydın' || item.studentName === 'Can Demir') return false;
      return true;
    });

    if (filtered.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }

    if (filtered.length === 0) {
      return [];
    }
    // Merge or ensure required coaching fields exist
    return filtered.map((item: any) => {
      // Ensure key arrays exist
      return {
        ...item,
        id: item.id || `std-${Math.random().toString(36).substr(2, 6)}`,
        studentName: item.studentName || item.name || 'İsimsiz Öğrenci',
        studentGrade: item.studentGrade || '8. Sınıf',
        studentSchool: item.studentSchool || '',
        studentPhone: item.studentPhone || '',
        studentEmail: item.studentEmail || '',
        parentName: item.parentName || '',
        parentPhone: item.parentPhone || '',
        programStatus: item.programStatus || item.status || 'Aktif',
        interestedProgram: item.interestedProgram || 'Öğrenci Koçluğu',
        developmentScores: item.developmentScores || [],
        twelveWeekProgram: item.twelveWeekProgram || DEFAULT_12_WEEK_PROGRAM,
        timelineSteps: item.timelineSteps || DEFAULT_TIMELINE_STEPS,
        detailedSessions: item.detailedSessions || [],
        detailedGoals: item.detailedGoals || [],
        detailedTasks: item.detailedTasks || [],
        weeklyPlanSlots: item.weeklyPlanSlots || [],
        academicRecords: item.academicRecords || [],
        detailedExams: item.detailedExams || [],
        potentialDiscoveries: item.potentialDiscoveries || [],
        parentMeetings: item.parentMeetings || [],
        parentReports: item.parentReports || [],
        documents: item.documents || [],
        privateCoachNotes: item.privateCoachNotes || [],
        createdAt: item.createdAt || new Date().toISOString(),
        updatedAt: item.updatedAt || new Date().toISOString()
      };
    });
  } catch (err) {
    console.error('Error reading students from localStorage:', err);
    return INITIAL_SEED_STUDENTS;
  }
}

export function saveStoredStudents(students: ExtendedCoachingStudent[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    window.dispatchEvent(new Event('storage'));
  } catch (err) {
    console.error('Error writing students to localStorage:', err);
  }
}

export function clearAllStoredStudents(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    // Clean student-specific storage keys
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (
        key.startsWith('bno_workspace_data_') ||
        key.startsWith('abroad_bundle_') ||
        key.startsWith('basari_goals_') ||
        key.startsWith('basari_weekly_')
      )) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(k => localStorage.removeItem(k));
    window.dispatchEvent(new Event('storage'));
  } catch (err) {
    console.error('Error clearing stored students:', err);
  }
}

export function deleteStoredStudent(studentId: string): ExtendedCoachingStudent[] {
  try {
    const current = getStoredStudents();
    const updated = current.filter(s => s.id !== studentId);
    saveStoredStudents(updated);
    try {
      localStorage.removeItem(`bno_workspace_data_${studentId}`);
      localStorage.removeItem(`abroad_bundle_${studentId}`);
    } catch {}
    window.dispatchEvent(new Event('storage'));
    return updated;
  } catch (err) {
    console.error('Error deleting student:', err);
    return [];
  }
}

// Auto-wipe flag to delete all existing active coaching students and their records
const WIPE_COACHING_STUDENTS_KEY = 'yuka_active_coaching_cleared_prompt_v2';
export function runInitialCoachingStudentsCleanup(): void {
  try {
    if (typeof window !== 'undefined' && localStorage.getItem(WIPE_COACHING_STUDENTS_KEY) !== 'true') {
      clearAllStoredStudents();
      localStorage.setItem('basari_akademisi_applications', JSON.stringify([]));
      localStorage.setItem('bno_enrollments', JSON.stringify([]));
      localStorage.setItem('bno_coaching_sessions', JSON.stringify([]));
      localStorage.setItem('bno_progress_reports', JSON.stringify([]));
      localStorage.setItem('bno_applications', JSON.stringify([]));
      localStorage.setItem(WIPE_COACHING_STUDENTS_KEY, 'true');
    }
  } catch (e) {
    console.warn('Initial student cleanup error:', e);
  }
}

if (typeof window !== 'undefined') {
  runInitialCoachingStudentsCleanup();
}

