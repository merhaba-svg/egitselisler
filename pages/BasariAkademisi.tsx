import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, X, Sparkles, CheckCircle2, Target, Brain, Clock, ArrowRight, BookOpen, 
  Heart, Smile, Instagram, Award, FileText, LayoutDashboard, User, Users, 
  Phone, Mail, Calendar, ChevronRight, Download, TrendingUp, Lock, RefreshCw, Eye, ExternalLink, Trash2,
  ChevronDown, ChevronUp
} from 'lucide-react';

// Static Data
const PROGRAMS = [
  {
    id: 'start',
    title: 'Başarı Akademisi START',
    audience: '5, 6, 7 ve 8. sınıf öğrencileri',
    skills: [
      'Okuma alışkanlığı edinme',
      'Dikkat geliştirme ve odaklanma hızı',
      'Hızlı okuma ve göz kası temelleri',
      'Günlük ders çalışma düzeni',
      'LGS\'ye hazırlık farkındalığı'
    ],
    color: 'border-yellow-200 bg-yellow-50/50 hover:bg-yellow-50 text-yellow-800'
  },
  {
    id: 'plus',
    title: 'Başarı Akademisi PLUS',
    audience: '9, 10, 11 ve 12. sınıf öğrencileri',
    skills: [
      'TYT ve AYT için paragraf hızı saniyelerle yarış',
      'Sınavda zaman ve stres yönetimi',
      'Etkili deneme analizi yapma',
      'Dikkat hatalarını %80 oranında azaltma',
      'Hedef belirleme ve içsel motivasyon'
    ],
    color: 'border-purple-200 bg-purple-50/50 hover:bg-purple-50 text-brand-purple'
  },
  {
    id: 'career',
    title: 'Başarı Akademisi KARİYER',
    audience: 'Lise öğrencileri',
    skills: [
      'Meslek seçimi & bölümler rehberliği',
      'Üniversite hedefi netleştirme',
      'YUKA Denge ve Kimlik Modeli™',
      'Kişisel SWOT analizi geliştirme',
      'Kariyer projeksiyonu & gelecek tasarımı'
    ],
    color: 'border-orange-200 bg-orange-50/50 hover:bg-orange-50 text-brand-orange'
  },
  {
    id: 'global',
    title: 'Başarı Akademisi GLOBAL',
    audience: 'Yurt dışı eğitim düşünen öğrenciler',
    skills: [
      'Yurt dışı üniversite planlama ve kabul',
      'Bölüm & alan eşleştirmeleri',
      'Ülke, yaşam koşulları ve okul araştırması',
      'Başvuru süreci, portfolyo ve niyet mektubu',
      'Vize ve profesyonel danışmanlık yönlendirmeleri'
    ],
    color: 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-800'
  }
];

interface HizliOkumaProgramContent {
  title: string;
  badge: string;
  desc: string;
  features: string[];
  targetAudience: { text: string; icon: string }[];
  plan: { week: string; title: string; detail: string }[];
}

const HIZLI_OKUMA_PROGRAMS: Record<'students-junior' | 'students-senior' | 'adults', HizliOkumaProgramContent> = {
  'students-junior': {
    title: '8-14 Yaş: Okuma Kültürü ve Temel Odak',
    badge: 'İlkokul & Ortaokul',
    desc: 'Okuma alışkanlığı kazanma, göz kaslarını geliştirme ve okul başarısı için temel odaklanma becerileri.',
    features: [
      'Okuma alışkanlığı kazanımı',
      'Göz kası ve koordinasyon eğitimi',
      'Okuduğunu %100 anlama',
      'Okul derslerinde dikkat artışı'
    ],
    targetAudience: [
      { text: 'Okurken çabuk sıkılan çocuklar', icon: '😴' },
      { text: 'Okuduğunu anlamakta zorlananlar', icon: '❓' },
      { text: 'Dikkati çok kolay dağılan öğrenciler', icon: '🦋' },
      { text: 'Kitap okuma alışkanlığı olmayanlar', icon: '📚' },
      { text: 'Kelime kelime okuyan yavaş okurlar', icon: '🐢' }
    ],
    plan: [
      { week: 'Hafta 1', title: 'Kitap Dostluğu', detail: 'Okuma sevgisi aşılayan egzersizler ve hız ölçümü.' },
      { week: 'Hafta 2', title: 'Göz Kasları', detail: 'Satır takibi ve blok okuma temelleri.' },
      { week: 'Hafta 3', title: 'Odaklanma Oyunları', detail: 'Dikkat dağıtıcıları kontrol etme ve derinleşme.' },
      { week: 'Hafta 4', title: 'Hızlı ve Mutlu Okuma', detail: 'Anlama kalitesiyle okuma hızını sabitleme.' }
    ]
  },
  'students-senior': {
    title: '14-18 Yaş: Sınav Odaklı Hızlı Okuma',
    badge: 'Lise & Sınav Hazırlık',
    desc: 'LGS, YKS ve diğer sınavlarda zaman kazanma, uzun paragrafları tek nefeste anlama ve sınav stresi yönetimi.',
    features: [
      'Paragraf sorularında 2x hız',
      'Sınav süresini %30 verimli kullanma',
      'Uzun metinlerde odak korunumu',
      'Karmaşık veri işleme hızı'
    ],
    targetAudience: [
      { text: 'LGS / YKS hazırlık öğrencileri', icon: '🎓' },
      { text: 'Paragraf sorularında zaman kaybedenler', icon: '⏱️' },
      { text: 'Uzun metinlerde odağı dağılanlar', icon: '🧠' },
      { text: 'Sınavda yetiştirme kaygısı yaşayanlar', icon: '😰' },
      { text: 'Okuma hızını akademik başarıya taşımak isteyenler', icon: '🚀' }
    ],
    plan: [
      { week: 'Hafta 1', title: 'Sınav Analizi', detail: 'Okuma hızı ve soru çözüm süresi ölçümü.' },
      { week: 'Hafta 2', title: 'Blok Okuma Teknikleri', detail: 'Cümleleri tek seferde fotoğraflama.' },
      { week: 'Hafta 3', title: 'Alt Ses Kesme', detail: 'İç okumayı bitirip anlamaya odaklanma.' },
      { week: 'Hafta 4', title: 'Zaman Yönetimi', detail: 'Süre baskısı altında maksimum anlama.' }
    ]
  },
  'adults': {
    title: 'Yetişkinler İçin: Stratejik Okuma',
    badge: 'Profesyonel Yaşam',
    desc: 'İş hayatında raporları, e-postaları ve kitapları daha hızlı tüketme. Bilgi çağında geri kalmadan verimli öğrenme.',
    features: [
      'E-posta ve rapor tarama hızı',
      'Ayda minimum 4 kitap bitirme',
      'Zihinsel çeviklik ve esneklik',
      'Dijital yorgunluk yönetimi'
    ],
    targetAudience: [
      { text: 'Yoğun evrak/rapor okuyan yöneticiler', icon: '💼' },
      { text: 'Sürekli öğrenmek zorunda olan profesyoneller', icon: '📈' },
      { text: 'Kitap biriktiren ama okuyamayanlar', icon: '📚' },
      { text: 'Dikkatini işine vermekte zorlananlar', icon: '🎯' },
      { text: 'Beyin sağlığını korumak isteyenler', icon: '🧘' }
    ],
    plan: [
      { week: 'Hafta 1', title: 'Zihinsel Filtreleme', detail: 'Gereksiz bilgiyi eleyip öze odaklanma.' },
      { week: 'Hafta 2', title: 'Tarama (Scanning)', detail: 'Büyük metinlerde anahtar bilgiyi bulma.' },
      { week: 'Hafta 3', title: 'Göz Çapı Genişletme', detail: 'Görüş açısını profesyonel düzeye taşıma.' },
      { week: 'Hafta 4', title: 'Sınırsız Öğrenme', detail: 'Hızlı okuma becerisini kalıcı alışkanlığa dönüştürme.' }
    ]
  }
};

const HIZLI_OKUMA_FAQ: { q: string; a: string }[] = [
  {
    q: 'Programın her yaş grubunda etkisi aynı mı?',
    a: 'Her yaş grubunun ihtiyacı farklıdır. 8-14 yaşta alışkanlık, 14-18 yaşta sınav başarısı, yetişkinlerde ise bilgi yönetimi ön plandadır. Metodoloji aynı kalsa da uygulanan egzersizler ve metin yapıları seçilen gruba göre tamamen değişir.'
  },
  {
    q: 'Hız artarken anlama düşer mi?',
    a: 'Kesinlikle hayır. Programımızın adı "Anlayarak Hızlı Okuma"dır. Temel amacımız sadece göz hızını artırmak değil, beynin görsel veriyi işleme hızını yükselterek anlama kalitesini de aynı oranda iyileştirmektir.'
  },
  {
    q: 'Evde ne kadar çalışma gerekir?',
    a: 'Haftalık seanslarımızın dışında, gelişimin kalıcı olması için günlük 15-20 dakikalık kısa egzersizler öneriyoruz. This rutin, "odak kaslarının" güçlenmesi için kritik öneme sahiptir.'
  },
  {
    q: 'Veli sürece dahil olur mu?',
    a: 'Evet, velilerimiz sürecin en önemli destekçileridir. Her hafta sonunda velilerimize özel bilgilendirme notları iletilir ve çocuğun gelişimi hakkında düzenli geri bildirim verilir.'
  }
];

const TEST_QUESTIONS = [
  "Bir sayfayı okurken sık sık başa dönüyor musun?",
  "Okurken dikkatin kolay dağılıyor mu?",
  "Paragraf sorularında süre problemi yaşıyor musun?",
  "Okuduğunu anlamak için aynı cümleyi birkaç kez okuyor musun?",
  "Kitap okumakta zorlanıyor musun?",
  "Denemelerde zamanı yetiştiremiyor musun?",
  "Telefon veya sosyal medya ders çalışmanı bölüyor mu?",
  "Okurken gözlerin satırdan satıra kayıyor mu?",
  "Sınavda bildiğin soruları dikkat hatasıyla yanlış yapıyor musun?",
  "Daha hızlı ve anlayarak okumak ister misin?"
];

const INSTAGRAM_POSTS = [
  {
    cat: 'Dikkat Testleri',
    title: 'Görsel Odak Postu',
    desc: 'Karmaşık bir desen içerisine gizlenmiş gizli kelimeyi bulmaları istenir. Caption: "Yorumlara yazın, ilk 10 kişiye sürpriz tüyo!"'
  },
  {
    cat: 'Hızlı Okuma İpuçları',
    title: 'Alt Sesi Kapatma Yöntemi',
    desc: 'Okurken kelimeleri içinden seslendirmeyi engelleme formülü. 3 saniyelik dokun ve durdur Reels videosu.'
  },
  {
    cat: 'Sınavda Zaman Yönetimi',
    title: 'Turlama Tekniği Nedir?',
    desc: 'Bilinmeyen sorularda süre kaybetmeden 2. tura geçiş stratejisi. Kaydırmalı (Carousel) bilgi kartı.'
  },
  {
    cat: 'Paragraf Stratejileri',
    title: 'Paragrafta Önce Soru Kökü!',
    desc: 'Önce soruyu, sonra şıkları, en son paragrafı okumanın beyne kazandırdığı 15 saniyelik zaman avantajı.'
  },
  {
    cat: 'Motivasyon İçerikleri',
    title: 'Ders Başında Odaklanamayanlara',
    desc: '5 saniye kuralı ile harekete geçme postu. "Başlamak yapmanın %50\'sidir." mesaj kartı.'
  },
  {
    cat: 'Veli Bilgilendirme Postları',
    title: 'Sınav Hazırlıkta Ev Atmosferi',
    desc: 'Kaygı bulaşıcıdır. Çocuğuna baskı yapmadan destek olmanın 3 altın kuralı.'
  },
  {
    cat: 'Reels Fikirleri',
    title: 'Kitap Okuma Hızı Yarışması',
    desc: 'Ekranda hızlıca geçen kelimeleri takip eden ve okuma hızını ölçen 30 saniyelik şablon müzikli video.'
  }
];

// Helper to save inside localStorage
const getLocalApps = () => {
  const data = localStorage.getItem('basari_akademisi_applications');
  if (data) {
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        // Filter out legacy mock/demo students
        return parsed.filter((a: any) => 
          !['app-1', 'app-2', 'app-3'].includes(a?.id) &&
          !['Ahmet Yılmaz', 'Elif Demir', 'Zeynep Kaya'].includes(a?.studentName)
        );
      }
      return [];
    } catch {
      return [];
    }
  }
  return [];
};

// Main Component
const BasariAkademisi: React.FC<{ initialTab?: 'home' | 'portal' }> = ({ initialTab = 'home' }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'hizliokuma' | 'test' | 'portal' | 'instagram' | 'fixoku' | 'admin'>(initialTab);
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Hizli Okuma specific sub-states
  const [activeFaqHizliOkuma, setActiveFaqHizliOkuma] = useState<number | null>(null);
  const [activeSubTabHizliOkuma, setActiveSubTabHizliOkuma] = useState<'students-junior' | 'students-senior' | 'adults'>('students-junior');
  
  // Test Form States
  const [formData, setFormData] = useState({
    fullName: '',
    grade: '8. Sınıf',
    school: '',
    phone: '',
    email: '',
    parentName: '',
    parentPhone: '',
    exam: 'LGS',
    difficulty: 'Süre yetiştirme'
  });
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [testResult, setTestResult] = useState<any | null>(null);

  // CRM / Admin states
  const [applications, setApplications] = useState<any[]>([]);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState('');
  const [editStatus, setEditStatus] = useState('Yeni Başvuru');

  // Student portal login / session states
  const [portalSession, setPortalSession] = useState<any | null>(null);
  const [studentTab, setStudentTab] = useState<'profile' | 'test_res' | 'exercises' | 'tasks' | 'goals' | 'progress'>('profile');
  const [loginName, setLoginName] = useState('');

  // Schulte Game States
  const [schulteNumbers, setSchulteNumbers] = useState<number[]>([]);
  const [schulteNext, setSchulteNext] = useState<number>(1);
  const [schulteActive, setSchulteActive] = useState<boolean>(false);
  const [schulteTimer, setSchulteTimer] = useState<number>(0);
  const [schulteBest, setSchulteBest] = useState<number | null>(null);

  // Speed Ticker States
  const [tickerWords, setTickerWords] = useState<string[]>([
    "Başarı", "Akademisi", "ile", "Hızlı", "Okuma", "ve", "Odaklanma", 
    "egzersizleri", "yaparak", "okuma", "hızınızı", "iki", "katına", 
    "çıkarabilirsiniz.", "Zaman", "yönetimi", "ve", "süper", "odaklanma", 
    "becerileri", "size", "sınavlarda", "büyük", "fark", "yaratacaktır.", 
    "Hatalarınızı", "azaltın,", "hedeflerinize", "sağlam", "adımlarla", "ulaşın!"
  ]);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [tickerWpm, setTickerWpm] = useState(250);
  const [tickerActive, setTickerActive] = useState(false);

  // Student Weekly Trackers inside Portal
  const [weeklyAnswers, setWeeklyAnswers] = useState({
    readingDays: '3',
    readingMinutes: '20',
    timeProblem: 'Evet',
    distractionProblem: 'Bazen',
    phoneProblem: 'Hayır',
    goalMet: 'Evet',
    not: ''
  });
  const [studentWeeklyHistory, setStudentWeeklyHistory] = useState<any[]>([]);

  // Student Custom Goals
  const [studentGoals, setStudentGoals] = useState<any[]>([]);

  // Load applications and verify session on mount
  useEffect(() => {
    // Purge any stored demo students from applications
    const rawApps = localStorage.getItem('basari_akademisi_applications');
    let cleanedApps: any[] = [];
    if (rawApps) {
      try {
        const parsed = JSON.parse(rawApps);
        if (Array.isArray(parsed)) {
          cleanedApps = parsed.filter((a: any) => 
            !['app-1', 'app-2', 'app-3'].includes(a?.id) &&
            !['Ahmet Yılmaz', 'Elif Demir', 'Zeynep Kaya'].includes(a?.studentName)
          );
        }
      } catch {
        cleanedApps = [];
      }
    }
    setApplications(cleanedApps);
    localStorage.setItem('basari_akademisi_applications', JSON.stringify(cleanedApps));

    const portalUser = sessionStorage.getItem('basari_student_session');
    if (portalUser) {
      try {
        const parsed = JSON.parse(portalUser);
        if (['Ahmet Yılmaz', 'Elif Demir', 'Zeynep Kaya'].includes(parsed?.fullName)) {
          sessionStorage.removeItem('basari_student_session');
          setPortalSession(null);
        } else {
          setPortalSession(parsed);
          loadStudentGoalsAndTrackings(parsed.fullName);
        }
      } catch {
        sessionStorage.removeItem('basari_student_session');
        setPortalSession(null);
      }
    }
    const adminSaved = sessionStorage.getItem('yuka_admin') === 'true';
    if (adminSaved) setIsAdminMode(true);
  }, []);

  const loadStudentGoalsAndTrackings = (name: string) => {
    const key_goals = `basari_goals_${name}`;
    const key_weekly = `basari_weekly_${name}`;
    const savedGoals = localStorage.getItem(key_goals);
    const savedWeekly = localStorage.getItem(key_weekly);
    
    if (savedGoals) setStudentGoals(JSON.parse(savedGoals));
    else {
      // Default goals
      const initial = [
        { id: 'g1', title: 'Hergün 20 dakika okuma yapmak', onayli: false, criteria: 'Zaman çizelgesi' },
        { id: 'g2', title: 'Schulte tablosu tamamla < 35sn', onayli: false, criteria: 'Süre' }
      ];
      setStudentGoals(initial);
      localStorage.setItem(key_goals, JSON.stringify(initial));
    }

    if (savedWeekly) setStudentWeeklyHistory(JSON.parse(savedWeekly));
  };

  // Synchronize applications helper
  const saveAppsToStorage = (updated: any[]) => {
    setApplications(updated);
    localStorage.setItem('basari_akademisi_applications', JSON.stringify(updated));
  };

  // Submit test and diagnostic scoring
  const handleTestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert("Lütfen ad, soyad ve iletişim bilgilerini doldurunuz.");
      return;
    }

    // Ensure all 10 questions have an answer
    const unanswered = TEST_QUESTIONS.some((_, idx) => !testAnswers[idx]);
    if (unanswered) {
      alert("Lütfen tüm test sorularını cevaplayınız.");
      return;
    }

    // Compute score sum
    let totalScore = 0;
    TEST_QUESTIONS.forEach((_, idx) => {
      totalScore += testAnswers[idx] || 1;
    });

    // Score classification
    let level = '';
    let description = '';
    let recommendedProgram = '';
    let okumaYorum = '';
    let dikkatYorum = '';
    let sınavYorum = '';
    let veliYorum = '';

    if (totalScore <= 17) {
      level = 'Düşük ihtiyaç';
      description = 'Hızlı okuma ve dikkat düzeyin standart seviyede. Kendini geliştirmek için programlarımızı inceleyebilirsin.';
      okumaYorum = 'Okuma hızın yaşıtlarına göre dengeli. Bilinçli bir okuyucu olmak için kitap okuma ritmini sürdürmelisin.';
      dikkatYorum = 'Odaklanma ve ders verimlilik seviyen tatmin edici. Küçük pürüzleri gidermek yeterli olacaktır.';
      sınavYorum = 'Süre yetiştirme konusunda kayda değer bir kaygı veya gecikme gözlenmiyor.';
      veliYorum = 'Öğrencinin şu an için acil bir desteğe ihtiyacı yoktur; ancak gelecekteki sınav temposu için alt yapısını güçlendirmek faydalı olabilir.';
    } else if (totalScore <= 27) {
      level = 'Orta düzey gelişim ihtiyacı';
      description = 'Göz kaslarının ve dikkat potansiyelinin geliştirilerek sınav başarısına katkı sağlanması faydalı olacaktır.';
      okumaYorum = 'Kelime kelime okuma veya satırdan satıra kayma alışkanlıkları yüzünden okuma hızın biraz sınırlanıyor.';
      dikkatYorum = 'Çalışma esnasında dış uyarıcılara (telefon, sosyal medya) karşı dikkatini sürdürmekte ara sıra güçlükler var.';
      sınavYorum = 'Paragraf sorularında ve deneme sonlarında zaman yetiştirme konusunda hafif baskı hissediyorsun.';
      veliYorum = 'Öğrencinin odaklanma süresini uzatmak ve göz antrenmanları ile okumasını akıcı kılmak gelecek yıl sınavlarında %20 net artışı sağlayabilir.';
    } else if (totalScore <= 34) {
      level = 'Yüksek dikkat ve hızlı okuma ihtiyacı';
      description = 'Süre baskısı altında anlama kalitesini korumak için profesyonel taktik antrenmanlar yapılması önemle tavsiye edilir.';
      okumaYorum = 'Sürekli geriye dönerek okuma yapıyor ve satırları tekrar etmek zorunda kalıyorsun. Bu hızı ciddi oranda yavaşlatıyor.';
      dikkatYorum = 'Derin çalışma (Deep Work) alışkanlığında eksiklikler var. Dikkat çabuk dağılıyor.';
      sınavYorum = 'Sınavlarda yetiştirme kaygısı var ve en çok zamanı uzun paragraflar çalıyor.';
      veliYorum = 'Öğrencinin testlerde ve ders başındaki performansı dikkat dağınıklığı nedeniyle %30 oranında sekteye uğruyor. Özel hız egzersizleri şarttır.';
    } else {
      level = 'Acil odaklanma ve sınav stratejisi desteği önerilir';
      description = 'Süre, dikkat hataları ve anlama güçlükleri öğrenciyi yoruyor olabilir. Hızlıca uzman desteği alınması önerilir.';
      okumaYorum = 'Anlayarak okuma hızın kritik düzeyde düşük. İç seslendirme yükün çok fazla ve okuma süresi yıpratıyor.';
      dikkatYorum = 'Odak kasların çabuk yoruluyor. Telefon veya dijital dünyadan uzaklaşmakta belirgin zorluk var.';
      sınavYorum = 'Sınavda bildiğin basit soruları dikkat hatasıyla kaybetme oranı tavan yapmış durumda. Zaman neredeyse hiç yetmiyor.';
      veliYorum = 'Öğrenci sınav hazırlık sürecinde yoğun stres ve odaklama açmazı içinde. Vakit kaybetmeden bireysel başarı koçluğu ve hızlı okuma seansları planlanması faydalı olacaktır.';
    }

    // Recommend programs based on grade
    const gradeNum = parseInt(formData.grade) || 8;
    if (formData.exam === 'Yurtdışı Eğitim') {
      recommendedProgram = 'Başarı Akademisi GLOBAL';
    } else if (gradeNum > 8) {
      recommendedProgram = 'Başarı Akademisi PLUS / KARİYER';
    } else {
      recommendedProgram = 'Başarı Akademisi START';
    }

    const testSummary = {
      score: totalScore,
      level,
      description,
      recommendedProgram,
      okumaYorum,
      dikkatYorum,
      sınavYorum,
      veliYorum,
      date: new Date().toLocaleDateString('tr-TR')
    };

    setTestResult(testSummary);

    // Save as student application in local CRM listing
    const newApp = {
      id: 'app-' + Date.now(),
      studentName: formData.fullName,
      grade: formData.grade,
      exam: formData.exam,
      score: totalScore,
      level: level,
      program: recommendedProgram,
      parentPhone: formData.parentPhone,
      date: new Date().toISOString().split('T')[0],
      status: 'Yeni Başvuru',
      notes: `${formData.school} | İrtibat: ${formData.phone} | En çok zorlandığı alan: ${formData.difficulty}`
    };

    const updatedApps = [newApp, ...applications.filter(a => a.studentName !== formData.fullName)];
    saveAppsToStorage(updatedApps);

    // Auto log in as this new student in portal so they can view results in Student Panel!
    const activeStudentSession = {
      fullName: formData.fullName,
      grade: formData.grade,
      email: formData.email,
      phone: formData.phone,
      testComplete: true,
      lastTestScore: totalScore,
      lastTestLevel: level,
      recommendedProgram
    };
    sessionStorage.setItem('basari_student_session', JSON.stringify(activeStudentSession));
    setPortalSession(activeStudentSession);
    loadStudentGoalsAndTrackings(formData.fullName);
  };

  // Switch student goals / approval state
  const handleApproveGoal = (id: string) => {
    if (!portalSession) return;
    const updated = studentGoals.map(g => g.id === id ? { ...g, onayli: true } : g);
    setStudentGoals(updated);
    localStorage.setItem(`basari_goals_${portalSession.fullName}`, JSON.stringify(updated));
  };

  const handleDeleteGoal = (id: string) => {
    if (!portalSession) return;
    const updated = studentGoals.filter(g => g.id !== id);
    setStudentGoals(updated);
    localStorage.setItem(`basari_goals_${portalSession.fullName}`, JSON.stringify(updated));
  };

  // Handle addition of suggested goals from our custom LIST
  const handleAddGoalDirectly = (title: string, criteria: string) => {
    if (!portalSession) {
      alert("Lütfen önce öğrenci portalına giriş yapınız.");
      setActiveTab('portal');
      return;
    }
    const already = studentGoals.some(g => g.title === title);
    if (already) {
      alert("Bu hedef zaten başarıyla eklendi!");
      return;
    }
    const newG = {
      id: 'g-' + Math.random().toString(36).substr(2, 5),
      title,
      onayli: true,
      criteria
    };
    const updated = [...studentGoals, newG];
    setStudentGoals(updated);
    localStorage.setItem(`basari_goals_${portalSession.fullName}`, JSON.stringify(updated));
    alert(`${title} hedeflerinize eklendi!`);
  };

  // Schulte interactive game builder
  const startSchulteGame = () => {
    // Generate array 1-25
    const arr = Array.from({ length: 25 }, (_, i) => i + 1);
    // Shuffle array
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setSchulteNumbers(arr);
    setSchulteNext(1);
    setSchulteTimer(0);
    setSchulteActive(true);
  };

  useEffect(() => {
    let interval: any;
    if (schulteActive) {
      interval = setInterval(() => {
        setSchulteTimer(prev => prev + 0.1);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [schulteActive]);

  const handleSchulteClick = (val: number) => {
    if (!schulteActive) return;
    if (val === schulteNext) {
      if (val === 25) {
        // High score calculation and success celebration
        setSchulteActive(false);
        const finalTime = parseFloat(schulteTimer.toFixed(1));
        if (!schulteBest || finalTime < schulteBest) {
          setSchulteBest(finalTime);
        }
        alert(`Tebrikler! Schulte tablosunu ${finalTime} saniyede mükemmel odakla tamamladınız!`);
      } else {
        setSchulteNext(prev => prev + 1);
      }
    }
  };

  // Speed ticker reader loop timer
  useEffect(() => {
    let timer: any;
    if (tickerActive) {
      const ms = (60 / tickerWpm) * 1000;
      timer = setInterval(() => {
        setTickerIndex(prev => (prev + 1) % tickerWords.length);
      }, ms);
    }
    return () => clearInterval(timer);
  }, [tickerActive, tickerWpm, tickerWords]);

  // Save weekly check in form directly
  const handleWeeklySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portalSession) return;

    const newTrack = {
      id: 'wt-' + Date.now(),
      date: new Date().toLocaleDateString('tr-TR'),
      readingDays: weeklyAnswers.readingDays,
      readingMinutes: weeklyAnswers.readingMinutes,
      timeProblem: weeklyAnswers.timeProblem,
      distractionProblem: weeklyAnswers.distractionProblem,
      phoneProblem: weeklyAnswers.phoneProblem,
      goalMet: weeklyAnswers.goalMet,
      not: weeklyAnswers.not
    };

    const updatedHistory = [newTrack, ...studentWeeklyHistory];
    setStudentWeeklyHistory(updatedHistory);
    localStorage.setItem(`basari_weekly_${portalSession.fullName}`, JSON.stringify(updatedHistory));
    
    // Also save this inside the admin CRM notes for immediate visibility
    const updatedApps = applications.map(app => {
      if (app.studentName === portalSession.fullName) {
        return {
          ...app,
          notes: `${app.notes || ''}\n[Haftalık Takip: ${newTrack.date}] Kitap: ${newTrack.readingDays}gün | Dakika: ${newTrack.readingMinutes}dk | Süre Sıkıntısı: ${newTrack.timeProblem} | Notu: ${newTrack.not}`
        };
      }
      return app;
    });
    saveAppsToStorage(updatedApps);

    alert("Haftalık takibiniz başarıyla kaydedildi! Başarı liderliğinize işlendi.");
    setWeeklyAnswers({
      readingDays: '3',
      readingMinutes: '20',
      timeProblem: 'Evet',
      distractionProblem: 'Bazen',
      phoneProblem: 'Hayır',
      goalMet: 'Evet',
      not: ''
    });
  };

  // Login as student manually
  const handleStudentLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName) return;

    // Search inside existing apps
    const found = applications.find(a => a.studentName.toLowerCase().includes(loginName.toLowerCase()));
    
    const session = {
      fullName: found ? found.studentName : loginName,
      grade: found ? found.grade : '10. Sınıf',
      email: found ? found.parentPhone : '',
      phone: found ? found.parentPhone : '',
      testComplete: !!found,
      lastTestScore: found ? found.score : 24,
      lastTestLevel: found ? found.level : 'Orta düzey gelişim ihtiyacı',
      recommendedProgram: found ? found.program : 'Başarı Akademisi PLUS'
    };

    sessionStorage.setItem('basari_student_session', JSON.stringify(session));
    setPortalSession(session);
    loadStudentGoalsAndTrackings(session.fullName);
  };

  // Exit student session
  const logoutStudent = () => {
    sessionStorage.removeItem('basari_student_session');
    setPortalSession(null);
  };

  // Action: Save custom admin note/status change inside CRM
  const handleSaveAppChange = (appId: string) => {
    const updated = applications.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status: editStatus,
          notes: editNotes
        };
      }
      return app;
    });
    saveAppsToStorage(updated);
    setEditingAppId(null);
    alert('Başvuru durumu ve açıklaması güncellendi.');
  };

  // Delete an application in CRM
  const handleDeleteApp = (id: string) => {
    if (!window.confirm("Bu başvuruyu kalıcı olarak silmek istediğinize emin misiniz?")) return;
    const updated = applications.filter(a => a.id !== id);
    saveAppsToStorage(updated);
  };

  // Quick Action triggers on hero buttons
  const handleHeroAction = (targetTab: 'test' | 'portal' | 'hizliokuma') => {
    setActiveTab(targetTab);
  };

  return (
    <div className="bg-[#FFFDF9] min-h-screen font-sans selection:bg-brand-purple selection:text-white pb-12">
      
      {/* Dynamic Header Badge for Navigation */}
      <div className="bg-brand-purple text-white py-3 text-center text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-inner">
        <span>⭐ BAŞARI AKADEMİSİ MODÜLÜ AKTİF</span>
        {isAdminMode && (
          <span className="bg-brand-orange px-2 py-0.5 rounded text-[10px]">YÖNETİCİ</span>
        )}
      </div>

      <header className="max-w-7xl mx-auto px-4 mt-6">
        <div className="bg-white rounded-[2rem] p-4 shadow-md border border-purple-50 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center text-white text-2xl rotate-3 shadow-lg">⚡</div>
             <div>
                <h2 className="text-xl font-black text-brand-purple tracking-tighter uppercase italic leading-none">Başarı Akademisi</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">Öğrenci Gelişim Ekosistemi</p>
             </div>
          </div>

          {/* Module Navigation Tabs */}
          <nav className="flex flex-wrap gap-2">
            {[
              { id: 'home', label: 'ANA SAYFA', icon: <Target className="w-4 h-4" /> },
              { id: 'hizliokuma', label: 'HIZLI OKUMA DETAYLARI 📚', icon: <BookOpen className="w-4 h-4" /> },
              { id: 'test', label: 'BAŞARI ANALİZİ & TEST', icon: <Brain className="w-4 h-4" /> },
              { id: 'portal', label: 'ÖĞRENCİ PORTALI', icon: <User className="w-4 h-4" /> },
              { id: 'instagram', label: 'İNSTAGRAM MERKEZİ', icon: <Instagram className="w-4 h-4" /> },
              { id: 'fixoku', label: 'FIXOKU ENTEGRASYONU', icon: <ExternalLink className="w-4 h-4" /> },
              ...((isAdminMode || applications.length > 0) ? [{ id: 'admin', label: 'CRM / BAŞVURULAR', icon: <Users className="w-4 h-4" /> }] : [])
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                  activeTab === tab.id 
                    ? 'bg-brand-purple text-white shadow-md shadow-brand-purple/20 scale-105' 
                    : 'bg-slate-50 text-slate-600 hover:bg-brand-purple/5'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* 1. HOME SECTION */}
      {activeTab === 'home' && (
        <main className="max-w-7xl mx-auto px-4 mt-12 space-y-20">
          
          {/* Banner Hero */}
          <section className="bg-gradient-to-br from-[#FAF5FF] via-[#FFFAF0] to-[#FFFDF5] p-12 md:p-24 rounded-[4rem] shadow-xl border border-purple-100 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-yellow-200/40 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl"></div>

            <div className="flex-1 space-y-8 relative z-10 text-center lg:text-left">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-black uppercase tracking-[0.25em] px-4 py-2 rounded-full border border-yellow-200 shadow-sm leading-none inline-block">
                HIZLI OKUMA, ODAK VE AKADEMİK SINAV REHBERİ
              </span>
              <h1 className="text-4xl md:text-7xl font-black text-brand-purple leading-[1.05] tracking-tight">
                Başarı <br /><span className="text-brand-orange italic uppercase">Akademisi</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-medium max-w-2xl mx-auto lg:mx-0">
                Başarı Akademisi; öğrencilerin okuma hızını artırmasına, dikkatini güçlendirmesine, sınavlarda zamanı daha verimli kullanmasına ve hedeflerine daha bilinçli ilerlemesine yardımcı olan bütünsel bir gelişim programıdır.
              </p>

              {/* Responsive CTAs */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <button 
                  onClick={() => handleHeroAction('test')}
                  className="px-10 py-5 bg-brand-purple text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl hover:bg-brand-orange transition-all hover:scale-105"
                >
                  🎯 Ücretsiz Başarı Analizi Yap
                </button>
                <button 
                  onClick={() => handleHeroAction('test')}
                  className="px-10 py-5 bg-white text-brand-purple border-2 border-brand-purple/20 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-brand-purple/5 transition-all shadow-sm"
                >
                  🚀 Hızlı Okuma Testine Başla
                </button>
                <button 
                  onClick={() => {
                    const el = document.getElementById('programs-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-10 py-5 bg-[#FFF9E6] text-yellow-800 border-2 border-yellow-200 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-yellow-100 transition-all transition-transform"
                >
                  📚 Programları İncele
                </button>
                <button 
                  onClick={() => {
                    alert('Danışmanlık talebiniz başarıyla oluşturuldu. Başarı Ekibimiz en kısa sürede sizinle iletişime geçecektir.');
                  }}
                  className="px-10 py-5 bg-brand-orange text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-lg hover:bg-brand-purple transition-all"
                >
                  💬 Danışmanlık Başvurusu Yap
                </button>
              </div>
            </div>

            <div className="flex-1 w-full max-w-md relative z-10 flex justify-center">
              <div className="w-80 h-80 bg-brand-purple rounded-[3.5rem] p-1 shadow-2xl relative rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple via-brand-orange to-pink-500 opacity-90"></div>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 text-white space-y-4">
                  <div className="text-5xl animate-bounce">🏆</div>
                  <h3 className="text-2xl font-black tracking-widest">SÜPER ODAK</h3>
                  <div className="h-0.5 w-16 bg-white/40"></div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-100">
                    Sınavlarda süre stresini yok edecek hızlı okuma & tam odaklanma formülü!
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. PROGRAM MODULES SECTION */}
          <section id="programs-section" className="space-y-12">
            <div className="text-center space-y-4">
              <span className="text-brand-orange font-black uppercase tracking-[0.25em] text-xs">YÜKSEK POTANSİYEL METOTLARI</span>
              <h2 className="text-3xl md:text-5xl font-black text-brand-purple italic uppercase">GELİŞİM PROGRAMLARIMIZ</h2>
              <p className="text-slate-500 font-medium max-w-xl mx-auto text-sm">Öğrencinin eğitim kademesine ve hedeflerine tam özel uyarlanmış akademik gelişim modüllerimiz.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROGRAMS.map((p, idx) => (
                <div 
                  key={p.id} 
                  className={`p-10 rounded-[3rem] border-2 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between ${p.color}`}
                >
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <span className="px-4 py-2 bg-white/80 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">MODÜL 0{idx + 1}</span>
                      <Target className="w-8 h-8 opacity-40" />
                    </div>
                    <h3 className="text-2xl font-black italic tracking-tighter uppercase">{p.title}</h3>
                    <p className="text-xs font-black uppercase tracking-widest bg-white/40 px-3 py-1.5 rounded-md inline-block">Hedef Kitle: {p.audience}</p>
                    
                    <div className="h-px bg-current opacity-10"></div>
                    
                    <ul className="space-y-3">
                      {p.skills.map((s, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm font-bold">
                          <CheckCircle2 className="w-5 h-5 shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={() => {
                      alert(`${p.title} detaylı müfredatı için başarı koçlarımız veli telefonunuzdan iletişime geçecektir.`);
                    }}
                    className="mt-8 w-full bg-white text-slate-800 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-transparent transition-all shadow-sm"
                  >
                    PROGRAMA BAŞVUR veya bilgi al
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Core Method Section */}
          <section className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple opacity-20 rounded-full blur-[100px]"></div>
             <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
               <div className="space-y-6 max-w-xl">
                 <h3 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter text-brand-yellow">Zaman Kazanımı & Dikkat Kontrolü</h3>
                 <p className="text-slate-300 font-medium leading-relaxed text-sm">
                   Sınavlar sadece bilginin değil; dikkatin, hızın ve stres yönetiminin yarıştığı platformlardır. "Başarı Akademisi" modeli ile her öğrencinin kendi hız rekorunu kırmasını sağlıyoruz.
                 </p>
                 <div className="flex flex-wrap gap-4">
                   <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/5">🎯 2.5 Kat Okuma Hızı</span>
                   <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/5">🧠 %92 Anlama Oranı</span>
                   <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/5">⏱️ +25 Saniye Zaman Kazancı</span>
                 </div>
               </div>
               <button 
                 onClick={() => setActiveTab('test')}
                 className="bg-brand-orange text-white px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-purple transition-all shadow-xl"
               >
                 HIZLI OKUMA TESTİNE BAŞLA ✓
               </button>
             </div>
          </section>

        </main>
      )}

      {/* 2B. HIZLI OKUMA DETAYLARI SECTION */}
      {activeTab === 'hizliokuma' && (
        <main className="max-w-7xl mx-auto px-4 mt-12 space-y-20 animate-fade-in-up">
          
          {/* Main Hero Header */}
          <section className="bg-gradient-to-br from-[#FAF5FF] via-[#FFFDF9] to-[#FFF9F2] p-12 md:p-20 rounded-[3.5rem] shadow-xl border border-purple-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-brand-purple/5 rounded-full blur-3xl"></div>

            <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
              <div className="flex-1 text-center lg:text-left space-y-8">
                
                {/* Age selector tabs */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                  {[
                    { id: 'students-junior', label: '8-14 Yaş (İlkokul/Ortaokul)' },
                    { id: 'students-senior', label: '14-18 Yaş (Sınav Hazırlık)' },
                    { id: 'adults', label: 'Yetişkinler (İş Hayatı)' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveSubTabHizliOkuma(tab.id as any)}
                      className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                        activeSubTabHizliOkuma === tab.id 
                          ? 'bg-brand-purple text-white shadow-md shadow-brand-purple/20 scale-105' 
                          : 'bg-white text-slate-400 border border-slate-200 hover:border-brand-purple/30'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  <span className="bg-orange-100 text-brand-orange text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm inline-block">
                    {HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].badge}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
                    {HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].title.split(':')[0]} <br />
                    <span className="text-brand-purple italic">{HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].title.split(':')[1]?.trim() || 'Hızlı Okuma'}</span>
                  </h2>
                </div>

                <p className="text-base md:text-lg text-slate-600 font-medium max-w-2xl leading-relaxed">
                  {HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].desc}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <button 
                    onClick={() => setActiveTab('test')}
                    className="w-full sm:w-auto px-10 py-5 bg-brand-orange text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl shadow-brand-orange/10 hover:bg-brand-purple transition-all transform hover:-translate-y-1"
                  >
                    🎯 Ücretsiz Başarı Analizi & Test
                  </button>
                  <button 
                    onClick={() => {
                      alert('Ön görüşme talebiniz sisteme başarıyla alınmıştır. En kısa sürede sizinle irtibata geçilecektir.');
                    }}
                    className="w-full sm:w-auto px-10 py-5 bg-white text-brand-purple border-2 border-brand-purple/20 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-brand-purple/5 transition-all"
                  >
                    📞 Birebir Ön Görüşme İste
                  </button>
                </div>
              </div>

              {/* Graphic container widget */}
              <div className="flex-1 max-w-md w-full relative">
                <div className="bg-brand-yellow/10 rounded-[3rem] p-8 aspect-square flex items-center justify-center border-4 border-white shadow-xl relative overflow-hidden group">
                  <div className="grid grid-cols-2 gap-4 w-full">
                    {[
                      { icon: <Eye className="w-8 h-8" />, label: 'Hızlı Göz Antrenmanı', color: 'bg-brand-purple text-white' },
                      { icon: <Target className="w-8 h-8" />, label: 'Tam Odaklanma', color: 'bg-brand-orange text-white' },
                      { icon: <Brain className="w-8 h-8" />, label: 'Maksimum Anlama', color: 'bg-yellow-500 text-white' },
                      { icon: <Award className="w-8 h-8" />, label: 'Akademik Özgüven', color: 'bg-slate-800 text-white' },
                    ].map((item, i) => (
                      <div key={i} className={`${item.color} p-6 rounded-2xl shadow-md flex flex-col items-center justify-center text-center gap-2 transform hover:scale-105 transition-all duration-300`}>
                        {item.icon}
                        <span className="text-[10px] font-black uppercase tracking-widest leading-tight">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Targeted audience: Program Kimler İçin? */}
          <section className="bg-brand-purple text-white p-12 md:p-20 rounded-[3.5rem] shadow-xl">
            <div className="text-center mb-12 space-y-4">
              <span className="text-yellow-300 font-black uppercase tracking-[0.25em] text-xs">KİŞİSEL KAZANIM ANALİZİ</span>
              <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter">
                Yeni Nesil Hızlı Okuma Kimler İçin?
              </h3>
              <p className="text-purple-200 text-sm font-medium">Seçtiğiniz gruba özel belirtiler ve ihtiyaç haritası.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].targetAudience.map((item, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] flex items-start gap-5 hover:bg-white/15 transition-all group">
                  <span className="text-4xl shrink-0">{item.icon}</span>
                  <p className="text-lg font-bold text-slate-100 mt-1 leading-tight">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Core approach of the coaching program */}
          <section className="space-y-12">
            <div className="text-center space-y-4">
              <span className="text-brand-orange font-black uppercase tracking-[0.34em] text-xs">BİLİMSEL YÖNTEMLER</span>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 italic uppercase">
                Metodolojinin Temel Sütunları
              </h3>
              <p className="text-slate-500 font-medium text-sm">Göz hızı, bilişsel işlem gücü ve odaklanma bir bütündür.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  title: 'Göz Kasları & Koordinasyon', 
                  desc: 'Göz kaslarını özel egzersizlerle esneterek kelimeleri tek tek değil, bloklar ve satırlar halinde geniş açıyla fotoğraflama becerisi kazandırıyoruz.',
                  icon: <Eye className="w-10 h-10 mb-4 text-brand-purple" />,
                  bg: 'bg-purple-50/50 hover:bg-purple-50 border-purple-100'
                },
                { 
                  title: 'Odaklanma Kasları', 
                  desc: 'Dikkati tek noktaya kilitleyerek zihindeki iç sesleri (alt sesleri) kısmayı ve sınav ortamında dış uyarıcılardan tamamen arınmayı öğretiyoruz.',
                  icon: <Target className="w-10 h-10 mb-4 text-brand-orange" />,
                  bg: 'bg-orange-50/50 hover:bg-orange-50 border-orange-100'
                },
                { 
                  title: 'Bütünsel Bilişsel Anlama', 
                  desc: 'Okuma hızı saniyelerle yarışırken, metindeki ana fikir, yardımcı argüman ve detayları sentezleyen güçlü anlama kalitesini yerleştiriyoruz.',
                  icon: <Brain className="w-10 h-10 mb-4 text-yellow-600" />,
                  bg: 'bg-emerald-50/50 hover:bg-emerald-50 border-emerald-100'
                }
              ].map((card, i) => (
                <div key={i} className={`p-10 rounded-[2.5rem] border-2 shadow-md hover:shadow-xl text-left transition-all duration-300 ${card.bg}`}>
                  {card.icon}
                  <h4 className="text-xl font-black text-slate-800 mb-2 uppercase italic tracking-tight">{card.title}</h4>
                  <p className="text-slate-600 text-xs font-bold leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4-Week Transforming Journey timeline */}
          <section className="bg-slate-50 p-12 md:p-20 rounded-[3.5rem] border border-slate-150 relative overflow-hidden">
            <div className="absolute top-1/2 left-0 h-1 bg-brand-purple/10 w-full -translate-y-1/2 hidden lg:block z-0"></div>
            
            <div className="text-center mb-16 space-y-4 relative z-10">
              <span className="text-brand-purple font-black uppercase tracking-widest text-xs">MÜFREDAT TAKVİMİ</span>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 italic uppercase">
                4 Haftalık Süper Gelişim Planı
              </h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">
                {HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].badge.toUpperCase()} MÜFREDATI
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              {HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].plan.map((step, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6 hover:shadow-lg transition-transform duration-300">
                  <div className="w-14 h-14 bg-brand-purple text-white rounded-2xl flex items-center justify-center text-lg font-black shrink-0">
                    0{i+1}
                  </div>
                  <div>
                    <span className="text-brand-orange font-black uppercase text-[10px] tracking-widest block mb-1">{step.week}</span>
                    <h4 className="text-lg font-bold text-slate-900 italic uppercase tracking-tight">{step.title}</h4>
                    <p className="text-slate-500 text-xs font-bold leading-relaxed mt-2">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Outcomes & Features checklist */}
          <section className="bg-slate-900 rounded-[3.5rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/15 rounded-full blur-[100px] -mr-32 -mt-32"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row gap-16">
              <div className="flex-1 space-y-8">
                <h3 className="text-3xl md:text-5xl font-black italic uppercase text-brand-yellow">
                  Programın Sonunda Neler Kazanacaksınız?
                </h3>
                <div className="space-y-4">
                  {HIZLI_OKUMA_PROGRAMS[activeSubTabHizliOkuma].features.map((featureText, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center text-white font-black group-hover:scale-110 transition-transform">
                        ✓
                      </div>
                      <span className="text-lg font-bold text-slate-200">{featureText}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 lg:border-l lg:border-white/10 lg:pl-16 space-y-8">
                <div>
                  <h4 className="text-xl font-black text-brand-orange mb-6 uppercase italic tracking-wider">Paket ve Hizmet İçeriği</h4>
                  <ul className="space-y-4 text-slate-300 text-sm font-bold">
                    {[
                      'Birebir Bilimsel Başlangıç Hız Analizi',
                      '4 Haftalık Süreç Takip Oturumları (Grup veya Birebir)',
                      activeSubTabHizliOkuma === 'adults' ? 'Mesleki Evrak ve Tarama Metin Analizleri' : 'Haftalık Eğlenceli Ev Egzersizleri',
                      activeSubTabHizliOkuma === 'adults' ? 'Zihinsel Odaklanma ve Verimlilik Koçluğu' : 'Öğretmen ve Veli Bilgilendirme Seansları',
                      'FixOku Altyapısı ile Program Sonu Gelişim Raporu'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-brand-orange rounded-full"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Collapsible FAQ Accordion */}
          <section className="bg-white p-12 md:p-20 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-12">
            <div className="text-center space-y-4">
              <span className="text-brand-orange font-black uppercase tracking-[0.25em] text-xs">MERAK EDİLENLER</span>
              <h3 className="text-3xl md:text-5xl font-black text-slate-800 italic uppercase">Sıkça Sorulan Sorular</h3>
              <p className="text-slate-500 font-medium text-sm">Hızlı Okuma programımızla ilgili en yaygın veli ve student soruları.</p>
            </div>

            <div className="space-y-4 max-w-4xl mx-auto">
              {HIZLI_OKUMA_FAQ.map((faq, i) => (
                <div key={i} className="border-2 border-slate-50 rounded-[2rem] overflow-hidden transition-all duration-300 shadow-sm hover:border-brand-purple/20">
                  <button 
                    onClick={() => {
                      setActiveFaqHizliOkuma(activeFaqHizliOkuma === i ? null : i);
                    }}
                    className="w-full p-8 flex items-center justify-between text-left hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="text-lg font-black text-slate-800 italic uppercase tracking-tighter">{faq.q}</span>
                    {activeFaqHizliOkuma === i ? <ChevronUp className="w-5 h-5 text-brand-purple" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                  {activeFaqHizliOkuma === i && (
                    <div className="p-8 pt-0 text-slate-600 text-sm font-bold leading-relaxed animate-fade-in-up">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Schulte table training link or CTA */}
          <section className="bg-[#FFFDF5] p-12 md:p-20 rounded-[3.5rem] border-2 border-dashed border-brand-yellow/30 text-center space-y-6">
            <span className="text-2xl">🧠</span>
            <h4 className="text-xl font-black text-yellow-900 uppercase italic">Pratik Yaparak Başlayın</h4>
            <p className="text-xs text-yellow-800 font-bold max-w-2xl mx-auto leading-relaxed">
              Dilerseniz Öğrenci Portalı tabına girerek Schulte tablosu oyunumuzu veya Alt Ses Kesme Kelime Akış egzersizlerimizi şu an hemen ücretsiz deneyebilirsiniz!
            </p>
            <div className="pt-4">
              <button 
                onClick={() => {
                  setActiveTab('portal');
                  setStudentTab('exercises');
                }}
                className="px-8 py-4 bg-brand-purple text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-brand-orange transition-all"
              >
                🎮 İnteraktif Egzersizleri Dene
              </button>
            </div>
          </section>

          {/* Bottom Call to Action banner */}
          <section className="bg-brand-orange rounded-[3.5rem] p-12 md:p-20 text-center text-white relative shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-orange via-brand-orange to-brand-purple opacity-40"></div>
            <div className="relative z-10 max-w-4xl mx-auto space-y-8">
              <h3 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter leading-tight">
                Okuma limitlerinizi bizimle aşın, <br />
                <span className="text-brand-yellow">dikkat hatalarına son verin.</span>
              </h3>
              <p className="text-base md:text-lg text-white/95 font-bold">
                Akademik başarıya giden yolda süper hız ve pürüzsüz odaklanma gücü kazanın.
              </p>
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setActiveTab('test');
                    alert('Ön Değerlendirme Testine yönlendiriliyorsunuz!');
                  }}
                  className="bg-white text-brand-orange px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl inline-flex items-center gap-3 group"
                >
                  <span>BAŞARI TESTİNE BAŞLA</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </section>

        </main>
      )}

      {/* 3. TEST SECTION - HIZLI OKUMA & DİKKAT TESTİ */}
      {activeTab === 'test' && (
        <main className="max-w-4xl mx-auto px-4 mt-12">
          
          {!testResult ? (
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-purple-100 animate-fade-in-up space-y-10">
              <div className="text-center space-y-4">
                <span className="text-brand-orange font-black uppercase tracking-[0.25em] text-xs">ÜCRETSİZ ÖN DIAGNOSTİK</span>
                <h2 className="text-3xl md:text-5xl font-black text-brand-purple italic uppercase">HIZLI OKUMA VE DİKKAT ÖN ANALİZİ</h2>
                <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Aşağıdaki 10 okuma alışkanlığı sorusunu eksiksiz cevaplayarak dikkat düzeyini ölç.</p>
              </div>

              <form onSubmit={handleTestSubmit} className="space-y-8">
                
                {/* Student Info Card */}
                <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 space-y-6">
                  <h3 className="text-lg font-black text-brand-purple uppercase tracking-tight flex items-center gap-2">
                    <User className="w-5 h-5 text-brand-orange" />
                    ÖĞRENCİ VE VELİ BİLGİLERİ
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Öğrenci Ad Soyad</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Örn: Ahmet Yılmaz" 
                        className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none"
                        value={formData.fullName}
                        onChange={e => setFormData({...formData, fullName: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sınıf</label>
                        <select 
                          className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none focus:ring-0"
                          value={formData.grade}
                          onChange={e => setFormData({...formData, grade: e.target.value})}
                        >
                          {['5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf', '9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf', 'Mezun'].map(g => (
                            <option key={g} value={g}>{g}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Okul</label>
                        <input 
                          type="text" 
                          placeholder="Örn: Fen Lisesi" 
                          className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none"
                          value={formData.school}
                          onChange={e => setFormData({...formData, school: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Öğrenci Telefon No</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="0555 123 4567" 
                        className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Öğrenci E-posta</label>
                      <input 
                        type="email" 
                        placeholder="ahmet@e-posta.com" 
                        className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Veli Ad Soyadı</label>
                      <input 
                        type="text" 
                        placeholder="Örn: Mehmet Yılmaz" 
                        className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none"
                        value={formData.parentName}
                        onChange={e => setFormData({...formData, parentName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Veli Telefonu</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="0532 987 6543" 
                        className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none"
                        value={formData.parentPhone}
                        onChange={e => setFormData({...formData, parentPhone: e.target.value})}
                      />
                    </div>
                  </div>

                  <hr className="border-slate-200" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Hazırlanılan Sınav</label>
                      <select 
                        className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none focus:ring-0"
                        value={formData.exam}
                        onChange={e => setFormData({...formData, exam: e.target.value})}
                      >
                        {['LGS', 'TYT', 'AYT', 'Okul Başarısı', 'Yurtdışı Eğitim', 'Diğer'].map(ex => (
                          <option key={ex} value={ex}>{ex}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 font-bold">En Çok Zorlanılan Alan</label>
                      <select 
                        className="w-full bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-brand-purple focus:outline-none focus:ring-0"
                        value={formData.difficulty}
                        onChange={e => setFormData({...formData, difficulty: e.target.value})}
                      >
                        {['Paragraf soruları', 'Süre yetiştirme', 'Dikkat dağınıklığı', 'Okuduğunu anlamama', 'Ders çalışma düzeni', 'Motivasyon eksikliği'].map(df => (
                          <option key={df} value={df}>{df}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                </div>

                {/* Question Block */}
                <div className="space-y-6">
                  <h3 className="text-lg font-black text-brand-purple uppercase tracking-tight flex items-center gap-2">
                    <Brain className="w-5 h-5 text-brand-orange" />
                    DEĞERLENDİRME SORULARI
                  </h3>

                  <div className="space-y-6 divide-y divide-slate-100">
                    {TEST_QUESTIONS.map((q, idx) => (
                      <div key={idx} className="pt-6 first:pt-0 space-y-3">
                        <p className="font-bold text-slate-800 text-sm">
                          <span className="text-brand-purple mr-2 font-black">{idx + 1}.</span> {q}
                        </p>
                        <div className="flex flex-wrap gap-2 sm:gap-4">
                          {[
                            { label: 'Hiçbir zaman', val: 1 },
                            { label: 'Bazen', val: 2 },
                            { label: 'Sık sık', val: 3 },
                            { label: 'Her zaman', val: 4 }
                          ].map(ans => (
                            <button
                              key={ans.label}
                              type="button"
                              onClick={() => setTestAnswers({...testAnswers, [idx]: ans.val})}
                              className={`px-4 sm:px-6 py-3 rounded-xl text-xs font-bold border transition-all ${
                                testAnswers[idx] === ans.val 
                                  ? 'bg-brand-purple text-white border-brand-purple shadow-md' 
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {ans.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 text-center">
                  <button
                    type="submit"
                    className="bg-brand-orange text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-brand-purple hover:scale-105 transition-all"
                  >
                    ANALİZ RAPORUMU OLUŞTUR VE DETAYLARI İNCELE
                  </button>
                </div>

              </form>
            </div>
          ) : (
            
            /* RESULT REPORT VISUAL BLOCK */
            <div className="space-y-12 animate-fade-in-up pb-20">
              
              {/* On screen report widget card */}
              <div id="printable-report-area" className="bg-white p-8 md:p-12 rounded-[4rem] shadow-2xl border-4 border-brand-purple/10 space-y-8 relative overflow-hidden print:p-0 print:border-0 print:shadow-none">
                
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200/25 rounded-full blur-3xl print:hidden"></div>
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-purple-50 pb-8 gap-4">
                  <div>
                    <span className="text-xs font-black bg-brand-orange/10 text-brand-orange px-3 py-1.5 rounded-full tracking-[0.2em]">BAŞARI AKADEMİSİ ANALİZ SONUCU</span>
                    <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-brand-purple mt-2">{formData.fullName}</h2>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">{formData.grade} | {formData.school || 'Okul Belirtilmedi'}</p>
                  </div>
                  <div className="p-6 bg-brand-purple rounded-3xl text-center text-white min-w-[120px] shadow-lg">
                    <span className="text-[10px] font-black tracking-widest block opacity-70">TOPLAM PUAN</span>
                    <span className="text-5xl font-black italic tracking-tighter leading-none block mt-1">{testResult.score}</span>
                    <span className="text-[10px] font-bold block opacity-70 mt-1">/ 40</span>
                  </div>
                </div>

                {/* Score Alert Badge */}
                <div className="bg-orange-50/60 p-6 rounded-3xl border border-orange-100 flex items-center gap-4">
                  <div className="text-3xl">🎯</div>
                  <div>
                    <span className="text-xs font-black text-brand-orange uppercase tracking-widest">DURUM SEVİYESİ</span>
                    <h3 className="text-xl font-bold uppercase italic tracking-tighter text-slate-800">{testResult.level}</h3>
                    <p className="text-xs text-slate-600 font-medium mt-1">{testResult.description}</p>
                  </div>
                </div>

                {/* Diagnostik Section Block Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-2">
                    <h4 className="font-black text-brand-purple text-xs uppercase tracking-widest flex items-center gap-2">
                      <Eye className="w-4 h-4 text-brand-orange" /> OKUMA HIZI ANALİZİ
                    </h4>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">{testResult.okumaYorum}</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-2">
                    <h4 className="font-black text-brand-purple text-xs uppercase tracking-widest flex items-center gap-2">
                      <Brain className="w-4 h-4 text-brand-orange" /> DİKKAT VE ODAKLANMA DURUMU
                    </h4>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">{testResult.dikkatYorum}</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-2">
                    <h4 className="font-black text-brand-purple text-xs uppercase tracking-widest flex items-center gap-2">
                      <Clock className="w-4 h-4 text-brand-purple" /> SINAV SÜRESİ YÖNETİMİ
                    </h4>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">{testResult.sınavYorum}</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-2">
                    <h4 className="font-black text-brand-purple text-xs uppercase tracking-widest flex items-center gap-2">
                      <Instagram className="w-4 h-4 text-brand-purple" /> ÖNERİLEN COUCH PROGRAMI
                    </h4>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">Öğrenciye en uygun program: <span className="text-brand-orange font-bold font-sans">{testResult.recommendedProgram}</span>. Bu müfredat ile zayıf zeyitlerin giderilmesi hedeflenir.</p>
                  </div>

                </div>

                {/* Parent Alert Comment */}
                <div className="bg-slate-900 text-white p-8 rounded-[3.5rem] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple to-brand-orange opacity-40"></div>
                  <div className="relative z-10 space-y-2">
                    <h4 className="font-black text-brand-yellow text-xs uppercase tracking-[0.2em]">VELİYE ÖZEL DEĞERLENDİRME & GÖRÜŞME ÇAĞRISI</h4>
                    <p className="text-slate-200 text-sm font-medium leading-relaxed p-1">{testResult.veliYorum}</p>
                  </div>
                </div>

                <div className="text-xs text-slate-400 font-bold uppercase tracking-widest pt-4 text-center">
                  Rapor Tarihi: {testResult.date} | Başarı Akademisi Raporlama Servisi
                </div>

              </div>

              {/* Direct print button actions & next navigation */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <button
                  onClick={() => window.print()}
                  className="px-10 py-5 bg-brand-purple text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl flex items-center gap-2 hover:bg-brand-orange transition-all leading-none"
                >
                  <Download className="w-4 h-4" /> RAPORU PDF OLARAK YAZDIR / İNDİR
                </button>
                <button
                  onClick={() => {
                    setActiveTab('portal');
                    setStudentTab('profile');
                  }}
                  className="px-10 py-5 bg-white text-brand-purple border-2 border-brand-purple/20 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-brand-purple/5 transition-all shadow-sm"
                >
                  🏫 ÖĞRENCİ PANELİME GİRİŞ YAP
                </button>
                <button
                  onClick={() => {
                    setTestResult(null);
                    setTestAnswers({});
                  }}
                  className="px-8 py-5 bg-slate-100 text-slate-500 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-slate-200 transition-all shadow-inner"
                >
                  🔄 TESTİ YENİDEN BAŞLAT
                </button>
              </div>

            </div>
          )}

        </main>
      )}

      {/* 4. STUDENT PORTAL SECTION */}
      {activeTab === 'portal' && (
        <main className="max-w-6xl mx-auto px-4 mt-12">
          
          {!portalSession ? (
            /* Student Login Box if not logged in */
            <div className="max-w-md mx-auto bg-white p-12 rounded-[3.5rem] shadow-2xl border border-purple-50 text-center space-y-8 animate-fade-in-up">
              <div className="w-20 h-20 bg-brand-purple text-white rounded-[2rem] flex items-center justify-center text-3xl mx-auto shadow-xl rotate-3">🔐</div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-brand-purple uppercase italic tracking-tighter">ÖĞRENCİ PORTALI GİRİŞİ</h3>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Başarı Akademisi Öğrenci Merkezi</p>
              </div>

              <form onSubmit={handleStudentLoginSubmit} className="space-y-6">
                <div className="space-y-2 text-left">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-3">Öğrenci Ad Soyadı</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Ad Soyad giriniz..." 
                    value={loginName}
                    onChange={e => setLoginName(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-bold text-xs focus:border-brand-purple focus:outline-none"
                  />
                  <p className="text-[9px] text-slate-400 font-bold leading-none mt-1 ml-3">* Testi çözdüyseniz doğrudan isminizle giriş yapabilirsiniz.</p>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-purple text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all"
                >
                  PANELE GİRİŞ YAP ✓
                </button>
              </form>

              <div className="pt-2 border-t border-slate-100 text-slate-500 text-xs font-bold uppercase">
                <p>Hesabınız yok mu? <span onClick={() => setActiveTab('test')} className="text-brand-orange cursor-pointer hover:underline">Şimdi Başarı Analizi Yapın</span></p>
              </div>
            </div>
          ) : (
            
            /* Logged In Student Workspace Dashboard */
            <div className="space-y-10 animate-fade-in-up">
              
              {/* Dashboard Banner Card */}
              <div className="bg-brand-purple p-8 rounded-[3rem] text-white flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl shadow-inner">🎓</div>
                  <div>
                    <span className="text-brand-yellow font-black uppercase text-[10px] tracking-widest block italic">HIZLI OKUMA PORTALI</span>
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter">{portalSession.fullName}</h3>
                    <p className="text-slate-300 text-xs font-bold uppercase tracking-widest">{portalSession.grade}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 relative z-10">
                  <button 
                    onClick={() => {
                      alert('Başarı Danışmanınız Ferzan sizinle en yakın mesai gününde Zoom linkini paylaşacaktır.');
                    }}
                    className="bg-brand-orange text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all"
                  >
                    💬 DANIŞMANA BAĞLAN
                  </button>
                  <button 
                    onClick={logoutStudent}
                    className="p-3 bg-white/10 text-white rounded-xl hover:bg-red-500 hover:text-white transition-all"
                    title="Güvenli Çıkış"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Internal Workspace Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {[
                  { id: 'profile', label: 'BAŞARI ANALİZİM', icon: <Target className="w-4 h-4" /> },
                  { id: 'test_res', label: 'HIZLI OKUMA TESTİM', icon: <Brain className="w-4 h-4" /> },
                  { id: 'exercises', label: 'ODAK & HIZ EGZERSİZLERİ', icon: <Award className="w-4 h-4" /> },
                  { id: 'tasks', label: 'HAFTALIK TAKİBİM', icon: <TrendingUp className="w-4 h-4" /> },
                  { id: 'goals', label: 'HEDEFLERİM', icon: <Target className="w-4 h-4" /> },
                  { id: 'progress', label: 'GELİŞİM RAPORUM', icon: <FileText className="w-4 h-4" /> }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setStudentTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 whitespace-nowrap ${
                      studentTab === tab.id 
                        ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20' 
                        : 'bg-white text-slate-600 border border-slate-100'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* PORTAL TAB CONTENT AREA */}
              <div className="bg-white p-8 md:p-12 rounded-[4rem] shadow-xl border border-purple-50">
                
                {/* A. Profile Diagnostics */}
                {studentTab === 'profile' && (
                  <div className="space-y-8 animate-fade-in-up">
                    <div className="flex items-center gap-3">
                      <Target className="w-6 h-6 text-brand-orange" />
                      <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">GENEL GELİŞİM DURUMUNUZ</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">HIZLI OKUMA DERECENİZ</span>
                        <h4 className="text-2xl font-black text-slate-800 uppercase italic tracking-tighter">195 Kelime/Dakika</h4>
                        <p className="text-xs text-brand-orange font-bold uppercase tracking-widest mt-2">Gelişim Seviyesi: Orta</p>
                      </div>
                      
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">DİKKAT VE ODAKLANMA DURUMU</span>
                        <h4 className="text-2xl font-black text-slate-800 uppercase italic tracking-tighter">{portalSession.lastTestLevel || 'Seviye Hesaplanmadı'}</h4>
                        <p className="text-xs text-brand-purple font-bold uppercase tracking-widest mt-2">Düzeltme Oranı: %40 artış bekleniyor</p>
                      </div>

                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">ÖNERİLEN HEDEF PAKETİ</span>
                        <h4 className="text-2xl font-black text-brand-purple uppercase italic tracking-tighter">{portalSession.recommendedProgram || 'Ölçülüyor'}</h4>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-2 flex items-center gap-1">Ferzan Hoca Onaylı ✓</p>
                      </div>
                    </div>

                    <p className="text-sm font-medium text-slate-600 bg-purple-50 p-6 rounded-2xl leading-relaxed">
                      Sorumlu Başarı Danışmanınız: <span className="text-brand-purple font-bold">Ferzan Hoca</span> size haftalık gelişim egzersizlerinizi planladı. Her gün 15 dakikalık "Schulte Tablosu" ve "Alt Ses Kesme" egzersizleri yapmak hızınızı %120 oranında yukaru yönlü tetikleyecektir!
                    </p>
                  </div>
                )}

                {/* B. Tests summary */}
                {studentTab === 'test_res' && (
                  <div className="space-y-6 animate-fade-in-up">
                    <div className="flex items-center gap-3">
                      <Brain className="w-6 h-6 text-brand-purple" />
                      <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">İLK HIZLI OKUMA TEST DETAYLARI</h3>
                    </div>
                    
                    <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black uppercase text-slate-400">Diagnotik Test Puanı:</span>
                        <span className="px-4 py-1.5 bg-brand-purple text-white rounded-lg text-sm font-black">{portalSession.lastTestScore || 24} / 40 Puan</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black uppercase text-slate-400">Analiz Bandı:</span>
                        <span className="text-brand-orange font-black text-sm uppercase italic tracking-tighter">{portalSession.lastTestLevel || 'Analiz Tamamlanmadı'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black uppercase text-slate-400">Önerilen Gelişim Müfredatı:</span>
                        <span className="text-slate-800 font-black text-xs uppercase tracking-widest bg-white outline-slate-100 p-2 rounded-lg">{portalSession.recommendedProgram || 'Mevcut Değil'}</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => {
                        alert('Eğitmeniniz testi güncelledi. Her zaman doğrudan ana test paneline gidip tekrar çözebilirsiniz.');
                        setActiveTab('test');
                        setTestResult(null);
                      }}
                      className="px-6 py-3 bg-brand-orange text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-brand-purple transition-all"
                    >
                      ÖN ANALİZİ YENİDEN ÇÖZ
                    </button>
                  </div>
                )}

                {/* C. Interactive Exercises training portal */}
                {studentTab === 'exercises' && (
                  <div className="space-y-12 animate-fade-in-up">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <Award className="w-6 h-6 text-brand-orange" />
                        <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">INTERAKTİF ODAKLANMA EKSERSİZLERİ</h3>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">Bu egzersizleri her gün 1 defa tamamlayarak odaklanma gücünü artırabilirsin.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      
                      {/* Schulte Game Widget */}
                      <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-lg font-black text-slate-800 uppercase italic tracking-tighter leading-none">Schulte Tablosu</h4>
                            <span className="text-[10px] font-black text-[#10b981] uppercase tracking-widest">GÖZ KASI GENİŞLETME</span>
                          </div>
                          {schulteBest && (
                            <div className="bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 text-xs font-black">
                              EN İYİ: {schulteBest}sn
                            </div>
                          )}
                        </div>

                        <p className="text-xs text-slate-500 font-medium font-bold leading-relaxed">
                          1'den 25'e kadar olan sayıları sırayla tıklayınız. Gözünüzü tablonun tam merkezinden ayırmayarak çevresel görüşünüzle sayıları yakalamaya çalışınız!
                        </p>

                        {!schulteActive && schulteNumbers.length === 0 ? (
                          <button 
                            onClick={startSchulteGame}
                            className="w-full bg-brand-purple text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow hover:bg-brand-orange transition-all"
                          >
                            BAŞLA (ZAMANLI)
                          </button>
                        ) : (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center text-xs font-black uppercase text-slate-500">
                              <span>Hedef Sayı: <span className="text-brand-orange font-bold text-lg">{schulteNext}</span></span>
                              <span>Süre: <span className="text-brand-purple text-lg">{schulteTimer.toFixed(1)}sn</span></span>
                            </div>

                            <div className="grid grid-cols-5 gap-2 max-w-[280px] mx-auto bg-white p-3 rounded-2xl shadow-inner border border-slate-300">
                              {schulteNumbers.map((num, index) => (
                                <button
                                  key={index}
                                  onClick={() => handleSchulteClick(num)}
                                  className={`w-10 h-10 rounded-lg text-sm font-black transition-all flex items-center justify-center ${
                                    num < schulteNext 
                                      ? 'bg-emerald-100 text-emerald-700 font-normal shadow-none cursor-not-allowed opacity-40' 
                                      : 'bg-slate-50 text-slate-800 hover:bg-brand-purple hover:text-white border-2 border-slate-100'
                                  }`}
                                >
                                  {num}
                                </button>
                              ))}
                            </div>

                            <button 
                              onClick={() => setSchulteActive(false)}
                              className="w-full bg-red-50 text-red-500 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-red-500 hover:text-white transition-all"
                            >
                              OYUNU SIFIRLA / DURDUR
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Speed Reading Ticker Widget */}
                      <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
                        <div>
                          <h4 className="text-lg font-black text-slate-800 uppercase italic tracking-tighter leading-none">Alt Ses Kesme Pratiği</h4>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">HIZLI KELİME AKIŞI</span>
                        </div>

                        <p className="text-xs text-slate-500 font-medium leading-relaxed font-bold">
                          Ekranda saniyeler içinde değişen kelimeleri tek seferde fotoğraflayarak takip edin. İç seslendirme yapmadan sadece görün.
                        </p>

                        <div className="bg-white p-10 rounded-3xl text-center border-2 border-slate-200 shadow-inner min-h-[140px] flex items-center justify-center relative">
                          <span className="text-2xl font-black text-brand-purple tracking-tight">
                            {tickerWords[tickerIndex]}
                          </span>
                        </div>

                        <div className="flex flex-col gap-4">
                          <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Okuma Hızı (WPM):</label>
                            <span className="text-xs font-black text-brand-orange">{tickerWpm} Kelime / Dakika</span>
                          </div>
                          <input 
                            type="range" 
                            min="150" 
                            max="650" 
                            step="50"
                            value={tickerWpm}
                            onChange={e => setTickerWpm(parseInt(e.target.value))}
                            className="w-full accent-brand-purple cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
                          />

                          <div className="flex gap-2">
                            <button
                              onClick={() => setTickerActive(!tickerActive)}
                              className={`flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow transition-all ${
                                tickerActive ? 'bg-brand-orange text-white' : 'bg-brand-purple text-white hover:bg-slate-800'
                              }`}
                            >
                              {tickerActive ? 'DURAKLAT ⏸' : 'BAŞLAT ▶'}
                            </button>
                            <button
                              onClick={() => {
                                setTickerActive(false);
                                setTickerIndex(0);
                              }}
                              className="px-6 bg-slate-200 text-slate-600 rounded-xl hover:bg-slate-300 transition-all font-black"
                              title="Sıfırla"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                )}

                {/* D. Welcome/Submit Homework checklists */}
                {studentTab === 'tasks' && (
                  <div className="space-y-8 animate-fade-in-up">
                    <div className="flex items-center justify-between border-b pb-4 border-slate-100">
                      <div className="flex items-center gap-3">
                        <TrendingUp className="w-6 h-6 text-brand-orange" />
                        <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">HAFTALIK TAKİP FORMU</h3>
                      </div>
                    </div>

                    <form onSubmit={handleWeeklySubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      
                      {/* Questions Left Column */}
                      <div className="lg:col-span-2 space-y-6">
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Kitap Okuduğunuz Gün Sayısı?</label>
                            <select 
                              className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-xs focus:outline-none"
                              value={weeklyAnswers.readingDays}
                              onChange={e => setWeeklyAnswers({...weeklyAnswers, readingDays: e.target.value})}
                            >
                              {['0', '1', '2', '3', '4', '5', '6', '7'].map(d => (
                                <option key={d} value={d}>{d} Gün</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1 font-bold">Günlük Ortalama Okuma Süreniz?</label>
                            <select 
                              className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-xs focus:outline-none"
                              value={weeklyAnswers.readingMinutes}
                              onChange={e => setWeeklyAnswers({...weeklyAnswers, readingMinutes: e.target.value})}
                            >
                              {['0', '10', '20', '30', '40', '50', '60'].map(m => (
                                <option key={m} value={m}>{m} Dakika</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1 font-bold">Denemede Süre Problemi Yaşadın mı?</label>
                            <div className="flex gap-2">
                              {['Evet', 'Kısmen', 'Hayır'].map(opt => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setWeeklyAnswers({...weeklyAnswers, timeProblem: opt})}
                                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                                    weeklyAnswers.timeProblem === opt ? 'bg-brand-purple text-white border-brand-purple' : 'bg-slate-50 text-slate-600 border-slate-200'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1 font-bold">Dikkat Hatası Yapıyor musun?</label>
                            <div className="flex gap-2">
                              {['Evet', 'Bazen', 'Hayır'].map(opt => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setWeeklyAnswers({...weeklyAnswers, distractionProblem: opt})}
                                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                                    weeklyAnswers.distractionProblem === opt ? 'bg-brand-purple text-white border-brand-purple' : 'bg-slate-50 text-slate-600 border-slate-200'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1 font-bold">Telefon Kullanımın Dersleri Bölüyor mu?</label>
                            <div className="flex gap-2">
                              {['Evet', 'Bazen', 'Hayır'].map(opt => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setWeeklyAnswers({...weeklyAnswers, phoneProblem: opt})}
                                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                                    weeklyAnswers.phoneProblem === opt ? 'bg-brand-purple text-white border-brand-purple' : 'bg-slate-50 text-slate-600 border-slate-200'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1 font-bold">Haftalık Okuma Hedefini Tamamladın mı?</label>
                            <div className="flex gap-2">
                              {['Evet', 'Hayır'].map(opt => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setWeeklyAnswers({...weeklyAnswers, goalMet: opt})}
                                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                                    weeklyAnswers.goalMet === opt ? 'bg-brand-purple text-white border-brand-purple' : 'bg-slate-50 text-slate-600 border-slate-200'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Kendi Haftalık Notunuz & Görüşünüz</label>
                          <textarea 
                            rows={3} 
                            placeholder="Bu hafta ne kadar verimli çalıştın, nerelerde takıldın?..." 
                            className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-xs focus:outline-none"
                            value={weeklyAnswers.not}
                            onChange={e => setWeeklyAnswers({...weeklyAnswers, not: e.target.value})}
                          ></textarea>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-brand-orange text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-purple transition-all shadow-md"
                        >
                          HAFTALIK VERİYİ BAŞARI PORTALINA KAYDET ✓
                        </button>
                      </div>

                      {/* History Right Column */}
                      <div className="space-y-6">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">ÖNCEKİ TAKİP DOSYALARINIZ</span>
                        
                        {studentWeeklyHistory.length === 0 ? (
                          <div className="p-8 text-center text-slate-400 italic text-xs font-bold uppercase border-2 border-dashed border-slate-200 rounded-2xl">
                            Henüz haftalık takip raporunuz kaydedilmedi.
                          </div>
                        ) : (
                          <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
                            {studentWeeklyHistory.map((item, idx) => (
                              <div key={item.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-3">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400">
                                  <span>{idx + 1}. HAFTA RAPORU</span>
                                  <span className="text-brand-purple">{item.date}</span>
                                </div>
                                <hr className="border-slate-200" />
                                <div className="grid grid-cols-2 gap-2 text-[10px] font-bold uppercase text-slate-600">
                                  <p>Kitap: {item.readingDays} gün</p>
                                  <p>Süre: {item.readingMinutes} dk/g</p>
                                  <p>Süre Çözümü: {item.timeProblem}</p>
                                  <p>Tamamlama: {item.goalMet}</p>
                                </div>
                                {item.not && (
                                  <p className="text-xs text-slate-500 font-medium italic mt-2 bg-white p-3 rounded-xl">"{item.not}"</p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </form>
                  </div>
                )}

                {/* E. Custom goals block list */}
                {studentTab === 'goals' && (
                  <div className="space-y-8 animate-fade-in-up">
                    <div className="flex justify-between items-center border-b pb-4 border-slate-100">
                      <div className="flex items-center gap-3">
                        <Target className="w-6 h-6 text-brand-orange" />
                        <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">HEDEFLERİM</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {studentGoals.map(g => (
                        <div key={g.id} className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-200 flex flex-col justify-between">
                          <div className="space-y-4">
                            <div className="flex justify-between items-start">
                              <span className={`px-3 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest ${g.onayli ? 'bg-emerald-50 text-emerald-600' : 'bg-pink-100 text-pink-700'}`}>
                                {g.onayli ? 'ONAYLANDI ✓' : 'BEKLEYEN ONAY'}
                              </span>
                              <button 
                                onClick={() => handleDeleteGoal(g.id)}
                                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                                title="Hedefi Kaldır"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <h4 className="text-lg font-black text-brand-purple italic uppercase leading-none">{g.title}</h4>
                            <p className="text-xs font-bold text-slate-500">Mevcut Başarı Kriteri: {g.criteria || 'Göz takibi'}</p>
                          </div>

                          <div className="pt-6">
                            {!g.onayli && (
                              <button
                                onClick={() => handleApproveGoal(g.id)}
                                className="w-full bg-brand-purple text-white py-3 rounded-xl font-black uppercase tracking-widest text-[9px] hover:bg-emerald-600 transition-all shadow-md leading-none"
                              >
                                HEDEFİ VELİ/ÖĞRETMEN OLARAK ONAYLA
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Integrated pre-approved suggestions to directly include on student demand */}
                    <div className="pt-10 space-y-6">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-brand-orange" />
                        <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">AKADEMİK ÖNERİLEN HEDEFLER</h4>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                          { title: 'Zaman Düzeni Kazanımı', criteria: 'Süre' },
                          { title: 'Bir Dakikada 300+ Okuma Hızı', criteria: 'Kelime Hızı' },
                          { title: 'Turlama Taktiği Kullanımı', criteria: 'Sınav Başarısı' }
                        ].map(sg => (
                          <div key={sg.title} className="bg-white p-5 rounded-2xl border-2 border-dashed border-slate-200 flex justify-between items-center hover:border-brand-purple/20 transition-all">
                            <div>
                              <p className="font-bold text-slate-800 text-xs">{sg.title}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Kriter: {sg.criteria}</p>
                            </div>
                            <button
                              onClick={() => handleAddGoalDirectly(sg.title, sg.criteria)}
                              className="p-2.5 bg-brand-purple/5 text-brand-purple rounded-xl hover:bg-brand-orange hover:text-white transition-all shadow-inner"
                              title="Lokal Listeme Ekle"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* F. Statistics Gelişim View */}
                {studentTab === 'progress' && (
                  <div className="space-y-8 animate-fade-in-up">
                    <div className="flex items-center gap-3">
                      <FileText className="w-6 h-6 text-brand-purple" />
                      <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">ÖĞRENCİ GELİŞİM DOSYASI</h3>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="space-y-4">
                        <span className="text-xs font-black bg-brand-orange text-white px-3 py-1.5 rounded-lg">Öğretmen Değerlendirmesi</span>
                        <h4 className="text-xl font-bold text-slate-800 italic uppercase tracking-tighter mt-1">Gelişim Eğrisi Pozitif Yönde</h4>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-xl">
                          Öğrenci son seanslardaki odaklanma derecesini artırarak Schulte skoru ve kelime anlama oranında %30'luk sıçrama yakaladı. Günlük kitap takibini aksatmaması şarttır.
                        </p>
                      </div>
                      <div className="text-center p-6 bg-white border border-slate-200 rounded-3xl shrink-0 shadow-sm">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">HAFTALIK TAKİP GİRİŞİSİ</span>
                        <span className="text-5xl font-black italic tracking-tighter text-brand-purple block mt-1">{studentWeeklyHistory.length}</span>
                        <span className="text-[10px] font-bold block opacity-70">Tamamlandı</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

        </main>
      )}

      {/* 5. INSTAGRAM SECTION */}
      {activeTab === 'instagram' && (
        <main className="max-w-7xl mx-auto px-4 mt-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-brand-orange font-black uppercase tracking-[0.25em] text-xs">MEDYA TABANI VE VELİ PAYLAŞIM REHBERİ</span>
            <h2 className="text-3xl md:text-5xl font-black text-brand-purple italic uppercase">INSTAGRAM İÇERİK MERKEZİ</h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto text-sm">Öğrencilerin dikkatini çekecek hızlı okuma, sınav başarısı ve odaklanma içerikleri.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INSTAGRAM_POSTS.map((post, index) => (
              <div key={index} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-purple-50 flex flex-col justify-between group hover:border-brand-purple/20 transition-all">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-[#10b981] bg-emerald-50 px-3 py-1.5 rounded-full inline-block">
                    {post.cat}
                  </div>
                  <h4 className="text-xl font-black text-slate-800 uppercase italic leading-tight">{post.title}</h4>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{post.desc}</p>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(`${post.title} - ${post.desc}`);
                      alert("İçerik fikri başarıyla panoya kopyalandı!");
                    }}
                    className="w-full bg-slate-50 text-brand-purple border border-brand-purple/10 py-3.5 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-brand-purple hover:text-white transition-all shadow-sm leading-none"
                  >
                    💡 DETAYLARI PANOLARA KOPYALA
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Social strategy block */}
          <div className="bg-[#FFF9E6] p-10 rounded-[3rem] border-2 border-dashed border-yellow-200 flex flex-col md:flex-row items-center justify-between gap-6">
             <div className="space-y-2">
               <h4 className="text-xl font-black text-yellow-900 uppercase italic">Reels & Carousel Strateji Planı</h4>
               <p className="text-xs text-yellow-800 font-medium max-w-xl">Haftada 3 gün Reels (hızlı okuma testleri/dikkat oyunları video) ve 2 gün kaydırmalı post paylaşarak veli kitlesinde %150 oranında etkileşim artışı elde edilebilir.</p>
             </div>
             <span className="text-4xl">📈</span>
          </div>
        </main>
      )}

      {/* 6. FIXOKU ENTEGRASYONU */}
      {activeTab === 'fixoku' && (
        <main className="max-w-4xl mx-auto px-4 mt-12">
          <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-purple-50 text-center space-y-10 animate-fade-in-up">
            <div className="w-24 h-24 bg-brand-orange/10 rounded-[2.5rem] flex items-center justify-center text-4xl mx-auto shadow-inner">👁️</div>
            
            <div className="space-y-4 max-w-2xl mx-auto">
              <span className="text-brand-orange font-black uppercase tracking-[0.25em] text-xs block">MÜKEMMEL TEKNOLOJİK DESTEK</span>
              <h2 className="text-3xl md:text-5xl font-black text-brand-purple italic uppercase">FixOku ile Hızlı Okuma ve Dikkat Gelişimi</h2>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                FixOku altyapısı ile öğrencilerin okuma hızı, dikkat düzeyi ve gelişim süreci ölçümlenebilir. Başarı Akademisi içinde bu sistem öğrenci gelişimini takip etmek için destekleyici araç olarak kullanılacaktır.
              </p>
            </div>

            <div className="pt-6">
              <a 
                href="https://www.fixoku.com.tr/" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-brand-purple text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all hover:scale-105"
              >
                <span>FixOku Sistemini İncele</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="text-slate-400 font-medium text-xs pt-4">
              www.fixoku.com.tr adresine tıklandığında yeni pencerede güvenle açılır.
            </div>
          </div>
        </main>
      )}

      {/* 7. ADMIN / CRM PANEL SECTION */}
      {activeTab === 'admin' && (
        <main className="max-w-7xl mx-auto px-4 mt-12 animate-fade-in-up space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-6 border-slate-100">
            <div>
              <span className="text-brand-orange font-black uppercase tracking-widest text-xs">YÖNETİM VE CRM SERVİSİ</span>
              <h2 className="text-3xl font-black italic uppercase tracking-tighter text-brand-purple">Başarı Akademisi Başvuruları</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-brand-purple text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest leading-none">
                Toplam Başvuru: {applications.length} Öğrenci
              </div>
              {applications.length > 0 && (
                <button
                  onClick={() => {
                    if (window.confirm("BNO programında kayıtlı tüm öğrencileri silmek istediğinize emin misiniz?")) {
                      setApplications([]);
                      localStorage.setItem('basari_akademisi_applications', JSON.stringify([]));
                    }
                  }}
                  className="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition-all border border-red-200 cursor-pointer flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Tümünü Temizle
                </button>
              )}
            </div>
          </div>

          <div className="bg-white rounded-[3rem] shadow-xl border border-slate-50 overflow-hidden">
             <div className="overflow-x-auto">
               <table className="w-full">
                 <thead>
                   <tr className="bg-slate-50/50">
                     <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Öğrenci Adı / Tarih</th>
                     <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Yaş / Sınıf / Sınav</th>
                     <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Test Puanı ve Bandı</th>
                     <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Önerilen Program</th>
                     <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">İletişim / Veli Telefonu</th>
                     <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Görüşme Durumu</th>
                     <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Eylem</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {applications.length === 0 ? (
                     <tr>
                       <td colSpan={7} className="p-12 text-center">
                         <div className="max-w-sm mx-auto space-y-2 py-4">
                           <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                             <Users className="w-6 h-6" />
                           </div>
                           <p className="font-bold text-slate-700 text-sm">Kayıtlı Öğrenci Bulunmamaktadır</p>
                           <p className="text-xs text-slate-400">BNO Başarı Akademisi programında kayıtlı öğrenci veya başvuru bulunmamaktadır.</p>
                         </div>
                       </td>
                     </tr>
                   ) : (
                     applications.map(app => (
                     <React.Fragment key={app.id}>
                       <tr className="hover:bg-brand-purple/5 transition-all">
                         <td className="p-6">
                           <div>
                             <p className="font-black text-slate-800 italic uppercase tracking-tighter">{app.studentName}</p>
                             <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Başvuru: {app.date}</p>
                           </div>
                         </td>
                         <td className="p-6">
                           <div className="text-slate-600 font-bold text-xs space-y-0.5">
                             <p>{app.grade}</p>
                             <p className="text-[10px] text-brand-orange font-black uppercase tracking-widest">Sınav: {app.exam}</p>
                           </div>
                         </td>
                         <td className="p-6">
                           <div className="space-y-1">
                             <span className="px-3 py-1 bg-brand-purple text-white rounded-md text-[10px] font-black">{app.score} Puan</span>
                             <p className="text-[10px] text-slate-500 font-black uppercase tracking-tight leading-tight">{app.level}</p>
                           </div>
                         </td>
                         <td className="p-6">
                           <span className="text-xs font-bold text-slate-700">{app.program}</span>
                         </td>
                         <td className="p-6 font-bold text-xs text-slate-600">
                           {app.parentPhone}
                         </td>
                         <td className="p-6">
                           <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                             app.status === 'Yeni Başvuru' ? 'bg-slate-50 text-slate-500 border-slate-200' :
                             app.status === 'Arandı' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                             app.status === 'Görüşme Planlandı' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                             app.status === 'Programa Başladı' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                             app.status === 'Takipte' ? 'bg-purple-100 text-brand-purple border-purple-200' :
                             'bg-slate-900 text-white'
                           }`}>
                             {app.status}
                           </span>
                         </td>
                         <td className="p-6 text-right space-x-2">
                           <button 
                             onClick={() => {
                               setEditingAppId(editingAppId === app.id ? null : app.id);
                               setEditNotes(app.notes || '');
                               setEditStatus(app.status || 'Yeni Başvuru');
                             }}
                             className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-brand-purple hover:text-white transition-all"
                           >
                             GÜNCELLE
                           </button>
                           <button 
                             onClick={() => handleDeleteApp(app.id)}
                             className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
                           >
                             <Trash2 className="w-4 h-4" />
                           </button>
                         </td>
                       </tr>

                       {/* Expanded Update Form for status & custom coach notes */}
                       {editingAppId === app.id && (
                         <tr className="bg-slate-50">
                           <td colSpan={7} className="p-6">
                             <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 max-w-2xl">
                               <h4 className="font-black text-brand-purple text-xs uppercase tracking-widest">Başvuru Güncelleme Paneli</h4>
                               
                               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                 <div className="space-y-1">
                                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Görüşme Durumu</label>
                                   <select 
                                     className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl font-bold text-xs"
                                     value={editStatus}
                                     onChange={e => setEditStatus(e.target.value)}
                                   >
                                     {['Yeni Başvuru', 'Arandı', 'Görüşme Planlandı', 'Programa Başladı', 'Takipte', 'Tamamlandı'].map(st => (
                                       <option key={st} value={st}>{st}</option>
                                     ))}
                                   </select>
                                 </div>
                               </div>

                               <div className="space-y-1">
                                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Öğrenci Açıklaması & Notlar</label>
                                 <textarea 
                                   rows={3}
                                   className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl font-bold text-xs"
                                   placeholder="Seans notları, veli beklentileri, hedefler, vb..."
                                   value={editNotes}
                                   onChange={e => setEditNotes(e.target.value)}
                                 ></textarea>
                               </div>

                               <div className="flex gap-2">
                                 <button
                                   onClick={() => handleSaveAppChange(app.id)}
                                   className="px-6 py-3 bg-brand-orange text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                                 >
                                   DEĞİŞİKLİKLERİ KAYDET
                                 </button>
                                 <button
                                   onClick={() => setEditingAppId(null)}
                                   className="px-6 py-3 bg-slate-100 text-slate-500 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                                 >
                                   VAZGEÇ
                                 </button>
                                </div>
                             </div>
                           </td>
                         </tr>
                       )}

                     </React.Fragment>
                   ))
                  )}
                 </tbody>
               </table>
             </div>
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 mt-20 border-t border-slate-100 pt-8 text-center scrollbar-hide">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">© 2026 Eğitsel İşler Akademisi. "Başarı Akademisi" her hakkı saklıdır.</p>
      </footer>

    </div>
  );
};

export default BasariAkademisi;
