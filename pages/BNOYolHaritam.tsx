import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, GraduationCap, Compass, BookOpen, Award, 
  CheckCircle2, Sparkles, ArrowRight, RotateCcw, Check, Phone, X
} from 'lucide-react';
import { LeadCrmService } from '../services/leadCrmService';

interface RoadmapStep {
  id: string;
  title: string;
  desc?: string;
}

interface GradePlan {
  gradeKey: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  badgeBg: string;
  steps: RoadmapStep[];
}

const GRADE_PLANS: GradePlan[] = [
  {
    gradeKey: '8',
    badge: '8. Sınıf',
    title: '8. SINIF – LGS VE LİSEYE GEÇİŞ',
    subtitle: 'Öğrenme disiplini, odaklanma ritmi ve doğru lise hedefi belirleme',
    icon: GraduationCap,
    color: 'text-amber-600',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
    steps: [
      { id: '8-1', title: 'Öğrenme alışkanlıklarını keşfet.', desc: 'Bireysel ders çalışma ritmini, verimli çalışma saatlerini ve öğrenme stilini tespit et.' },
      { id: '8-2', title: 'Dikkat ve odaklanma becerilerini geliştir.', desc: 'Masa başında bölünmeden kalabilme ve dikkat dağınıklığını önleme stratejileri uygula.' },
      { id: '8-3', title: 'Zaman yönetimini öğren.', desc: 'Haftalık çalışma blokları, ödev ve dinlenme dengesi kur; deneme sınavlarında süreyi doğru yönet.' },
      { id: '8-4', title: 'LGS hazırlığını planla.', desc: 'Yeni nesil MEB problem analizleri, eksik konu haritası ve her denemede 4 boyutlu hata analizi yap.' },
      { id: '8-5', title: 'Lise seçeneklerini araştır.', desc: 'Fen liseleri, Anadolu liseleri, IB DP ve AP akreditasyonlu lise alternatiflerini ve hedefleri incele.' }
    ]
  },
  {
    gradeKey: '9',
    badge: '9. Sınıf',
    title: '9. SINIF – KENDİNİ TANI',
    subtitle: 'Lise hayatına uyum, içsel potansiyeli ve güçlü yönleri keşfetme',
    icon: Compass,
    color: 'text-blue-600',
    badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
    steps: [
      { id: '9-1', title: 'İlgi alanlarını keşfet.', desc: 'Mizaç ve yetenek analizleriyle içsel motivasyonlarını ve merak duyduğun konuları belirle.' },
      { id: '9-2', title: 'Güçlü yönlerini belirle.', desc: 'Hangi alanlarda ve derslerde doğal kavrayışa sahip olduğunu fark et ve bu yönleri öne çıkar.' },
      { id: '9-3', title: 'Ders çalışma alışkanlıklarını değerlendir.', desc: 'Lise müfredatının derinleşen yapısına uygun not tutma ve düzenli tekrar disiplini oluştur.' },
      { id: '9-4', title: 'Sosyal ve kültürel etkinliklere katıl.', desc: 'Okul kulüpleri (münazara, robotik, tiyatro, spor, sanat) aracılığıyla sosyal becerilerini güçlendir.' },
      { id: '9-5', title: 'Meslek alanlarını tanımaya başla.', desc: 'Temel disiplinlerin günlük pratiklerini ve geleceğin yükselen kariyer alanlarını incele.' }
    ]
  },
  {
    gradeKey: '10',
    badge: '10. Sınıf',
    title: '10. SINIF – KARİYER KEŞFİ',
    subtitle: 'Akademik hedefleri netleştirme, uluslararası programlar ve dil gelişimi',
    icon: Target,
    color: 'text-brand-purple',
    badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
    steps: [
      { id: '10-1', title: 'Meslek ve bölüm araştırmaları yap.', desc: 'Kariyer Atlası ile lisans programlarının içeriklerini, taban puanlarını ve iş sahalarını araştır.' },
      { id: '10-2', title: 'Akademik hedeflerini belirle.', desc: 'MF, TM, TS veya Yabancı Dil alan seçimleri ile 11-12. sınıf akademik rotanı şekillendir.' },
      { id: '10-3', title: 'Türkiye ve yurtdışı üniversite seçeneklerini incele.', desc: 'YKS sıralamaları ve yurt dışı üniversite kabul kriterlerini karşılaştırmalı olarak değerlendir.' },
      { id: '10-4', title: 'IB, AP ve A Level programlarını tanı.', desc: 'Okulunun sunduğu veya bağımsız alınabilecek uluslararası diploma ve ders muafiyeti sistemlerini öğren.' },
      { id: '10-5', title: 'Dil gelişimini ve kişisel projelerini planla.', desc: 'İngilizce seviyeni B2/C1 bandına taşı ve ilgi duyduğun bir konuda bağımsız kişisel proje başlat.' }
    ]
  },
  {
    gradeKey: '11',
    badge: '11. Sınıf',
    title: '11. SINIF – HEDEFLERİNİ NETLEŞTİR',
    subtitle: 'Sınav hazırlık temposu, portfolyo inşası ve uluslararası sınav gereklilikleri',
    icon: BookOpen,
    color: 'text-brand-orange',
    badgeBg: 'bg-orange-100 text-brand-orange border-orange-200',
    steps: [
      { id: '11-1', title: 'Üniversite ve bölüm seçeneklerini araştır.', desc: 'Hedef üniversitelerin kampüsleri, akademik kadroları ve mezun kariyer rotalarını derinlemesine incele.' },
      { id: '11-2', title: 'Akademik performansını değerlendir.', desc: 'Okul ders notlarını (OBP/GPA) yüksek tut ve eksik kaldığın kazanımları haftalık planla kapat.' },
      { id: '11-3', title: 'Sınav hazırlık planı oluştur.', desc: 'TYT temellerini 11. sınıfta sağlamlaştır; soru kotaları ve deneme periyotlarıyla çalışma temposunu oturt.' },
      { id: '11-4', title: 'Portfolyo çalışmalarına odaklan.', desc: 'Sosyal sorumluluk, yarışmalar, olimpiyatlar veya yaratıcı üretimlerini tek bir portfolyoda belgele.' },
      { id: '11-5', title: 'Uluslararası sınav gerekliliklerini incele.', desc: 'SAT, IELTS, TOEFL veya AP sınav takvimini belirle ve ilk oturum kayıtlarını planla.' }
    ]
  },
  {
    gradeKey: '12',
    badge: '12. Sınıf',
    title: '12. SINIF – ÜNİVERSİTEYE HAZIRLIK',
    subtitle: 'Son viraj: Sınav performansı, başvuru takvimleri ve üniversiteye geçiş',
    icon: Award,
    color: 'text-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    steps: [
      { id: '12-1', title: 'Üniversite ve bölüm tercihlerini değerlendir.', desc: 'YKS deneme sıralamalarını ve yurtdışı başvuru listeni gerçekçi ve hedef odaklı olarak kategorize et.' },
      { id: '12-2', title: 'YKS veya yurtdışı üniversite hazırlığını planla.', desc: 'Haftalık seri denemeler, zaman yönetimi stratejileri ve sınav stresi kontrolü ile performansı maksimize et.' },
      { id: '12-3', title: 'Başvuru tarihlerini takip et.', desc: 'ÖSYM takvimi, Common App, UCAS ve üniversite burs son başvuru tarihlerini takvime işle.' },
      { id: '12-4', title: 'Gerekli belgeleri hazırla.', desc: 'Transkript, motivasyon mektubu, referans mektupları ve dil yeterlilik belgelerini eksiksiz tamamla.' },
      { id: '12-5', title: 'Üniversite hayatına geçiş için hazırlan.', desc: 'Bölüm oryantasyonu, bağımsız yaşam becerileri ve kariyer başlangıcı için zihinsel hazırlık yap.' }
    ]
  }
];

const LOCAL_STORAGE_KEY = 'bno_roadmap_progress_v2';

const BNOYolHaritam: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState<string>('9');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setCompletedSteps(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleStep = (stepId: string) => {
    const updated = {
      ...completedSteps,
      [stepId]: !completedSteps[stepId]
    };
    setCompletedSteps(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetCurrentGrade = (gradeKey: string) => {
    const currentPlan = GRADE_PLANS.find(p => p.gradeKey === gradeKey);
    if (!currentPlan) return;
    const updated = { ...completedSteps };
    currentPlan.steps.forEach(s => {
      delete updated[s.id];
    });
    setCompletedSteps(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const activePlan = GRADE_PLANS.find(p => p.gradeKey === selectedGrade) || GRADE_PLANS[1];

  const totalSteps = activePlan.steps.length;
  const completedCount = activePlan.steps.filter(s => !!completedSteps[s.id]).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !parentPhone) return;

    try {
      const nameParts = studentName.trim().split(' ');
      const firstName = nameParts[0] || studentName.trim();
      const lastName = nameParts.slice(1).join(' ') || '';

      LeadCrmService.createLead({
        studentFirstName: firstName,
        studentLastName: lastName,
        parentName: `${firstName} Velisi`,
        parentRelation: 'Diğer',
        parentPhone: parentPhone.trim(),
        classLevel: (activePlan.badge === '8. Sınıf' ? '8. Sınıf' : activePlan.badge === '9. Sınıf' ? '9. Sınıf' : activePlan.badge === '10. Sınıf' ? '10. Sınıf' : activePlan.badge === '11. Sınıf' ? '11. Sınıf' : '12. Sınıf') as any,
        studentNeeds: ['Hedef belirleme sorunu', 'Ders planlama sorunu'],
        preferredContactChannel: 'WhatsApp',
        interestedPrograms: ['Öğrenci Koçluğu', 'Kariyer Danışmanlığı'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        lastCallNote: `[BNO YOL HARİTAM]\nKademe: ${activePlan.badge}\nİlerleme Durumu: %${progressPercent} (${completedCount}/${totalSteps} adım tamamlandı).`
      });
    } catch (err) {
      console.warn("Lead registration error:", err);
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link to="/" className="hover:text-brand-purple transition">Ana Sayfa</Link>
          <span>/</span>
          <Link to="/bno" className="hover:text-brand-purple transition">BNO – Büyüyünce Ne Olacaksın?</Link>
          <span>/</span>
          <span className="text-brand-purple">Yol Haritam</span>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-brand-purple text-xs font-black uppercase tracking-widest border border-purple-200">
            <Target className="w-3.5 h-3.5 text-brand-orange" />
            <span>BNO Kişisel Yol Haritam</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Geleceğin İçin <br />
            <span className="text-brand-purple underline decoration-purple-300">Bugünden Bir Adım At</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            "Her öğrencinin gelişim yolculuğu farklıdır. Bulunduğun sınıfı seçerek akademik gelişimin, meslek keşfin ve gelecek planlaman için hangi adımları atabileceğini öğren."
          </p>
        </div>

        {/* 5 Sınıf Seçim Kartları */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {GRADE_PLANS.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedGrade === plan.gradeKey;
            const planCompleted = plan.steps.filter(s => !!completedSteps[s.id]).length;
            const planPercent = Math.round((planCompleted / plan.steps.length) * 100);

            return (
              <button
                key={plan.gradeKey}
                type="button"
                onClick={() => setSelectedGrade(plan.gradeKey)}
                className={`p-4 rounded-2xl text-left transition-all border cursor-pointer relative overflow-hidden group flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-brand-purple shadow-lg ring-2 ring-purple-200'
                    : 'bg-white/80 hover:bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-base ${
                      isSelected ? 'bg-brand-purple text-white' : 'bg-slate-100 text-slate-700 group-hover:bg-purple-50 group-hover:text-brand-purple'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${plan.badgeBg}`}>
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="font-black text-xs sm:text-sm text-slate-900 leading-snug line-clamp-2">
                    {plan.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>İlerleme:</span>
                  <span className={planPercent === 100 ? 'text-emerald-600 font-black' : 'text-slate-700'}>
                    %{planPercent}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Seçilen Sınıf Yol Haritası & Kontrol Listesi */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-8">
          
          {/* Header of Active Grade */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-black px-2.5 py-0.5 rounded-full border ${activePlan.badgeBg}`}>
                  {activePlan.badge} Rota
                </span>
                <span className="text-xs text-slate-400 font-bold">• 5 Temel Adım</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {activePlan.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {activePlan.subtitle}
              </p>
            </div>

            {/* Progress Gauge */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 min-w-[260px] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Tamamlanan Adımlar</span>
                <span className="text-brand-purple font-black">
                  {completedCount} / {totalSteps} (%{progressPercent})
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-brand-purple to-brand-orange transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[10px] text-slate-400 font-medium">Tarayıcıda otomatik kaydedilir</span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => handleResetCurrentGrade(activePlan.gradeKey)}
                    className="text-[10px] text-slate-500 hover:text-rose-600 transition flex items-center gap-1 cursor-pointer font-bold"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Sıfırla</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Adımlar Kontrol Listesi */}
          <div className="space-y-3">
            {activePlan.steps.map((step, index) => {
              const isChecked = !!completedSteps[step.id];
              return (
                <div
                  key={step.id}
                  onClick={() => toggleStep(step.id)}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 select-none ${
                    isChecked
                      ? 'bg-purple-50/60 border-purple-200 shadow-2xs'
                      : 'bg-white hover:bg-slate-50/80 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-all border ${
                    isChecked
                      ? 'bg-brand-purple border-brand-purple text-white shadow-xs'
                      : 'bg-white border-slate-300 text-transparent'
                  }`}>
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-400">0{index + 1}.</span>
                      <h4 className={`text-sm sm:text-base font-bold transition-colors ${
                        isChecked ? 'text-brand-purple line-through decoration-purple-300' : 'text-slate-900'
                      }`}>
                        {step.title}
                      </h4>
                    </div>
                    {step.desc && (
                      <p className="text-xs text-slate-500 font-medium leading-relaxed pl-6">
                        {step.desc}
                      </p>
                    )}
                  </div>

                  <span className={`text-[11px] font-black uppercase px-2 py-0.5 rounded shrink-0 hidden sm:inline-block ${
                    isChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {isChecked ? 'Tamamlandı' : 'Bekliyor'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* CTA Buton Alanı */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-600 font-medium text-center sm:text-left">
              Öğrencinizin gelişim adımlarını koçlarımızla birlikte bireyselleştirmek ve resmi BNO gelişim karnesini oluşturmak için görüşme planlayın.
            </div>

            <button
              type="button"
              onClick={() => setIsConsultationOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-purple to-purple-800 hover:from-purple-800 hover:to-purple-900 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4 text-brand-yellow" />
              <span>BNO ile Kişisel Gelişim Planımı Oluştur</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Danışmanlık Modal */}
        {isConsultationOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 sm:p-8 relative my-8">
              <button
                type="button"
                onClick={() => {
                  setIsConsultationOpen(false);
                  setSubmitted(false);
                }}
                className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-700 rounded-xl transition"
              >
                <X className="w-5 h-5" />
              </button>

              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Talebiniz Alındı!</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    BNO Eğitim Koordinatörümüz en geç 24 saat içinde sizinle iletişime geçerek {activePlan.badge} için kişisel gelişim planlaması seansınızı oluşturacaktır.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsConsultationOpen(false);
                      setSubmitted(false);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-brand-purple text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Kapat
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConsultationSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-brand-purple uppercase tracking-wider">
                      {activePlan.badge} Kişisel Gelişim Planı
                    </span>
                    <h3 className="text-xl font-black text-slate-900">
                      BNO ile Kişisel Gelişim Planımı Oluştur
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      İlerleme durumunuz ve sınıf seviyeniz doğrultusunda uzman koçlarımızla ücretsiz ön değerlendirme planlayın.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Öğrencinin Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Örn: Deniz Yılmaz"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Veli Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      required
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-purple-50 text-[11px] text-brand-purple font-medium">
                    Seçili Kademe: <strong>{activePlan.title}</strong> • İlerleme: <strong>%{progressPercent}</strong>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    Ön Görüşme Randevusu Talep Et
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default BNOYolHaritam;
