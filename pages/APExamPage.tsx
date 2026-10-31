import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, CheckCircle2, ChevronDown, Award, Globe, 
  Sparkles, ArrowRight, ExternalLink, ShieldAlert, 
  HelpCircle, Calendar, GraduationCap, Check, Phone, Send, Info
} from 'lucide-react';
import { saveProgramApplication } from '../components/bnoKoclukGelisim/storage';
import { LeadCrmService } from '../services/leadCrmService';
import InternationalProgramsNav from '../components/InternationalProgramsNav';

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

export const APExamPage: React.FC = () => {
  // Accordion states
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'what-is-ap': true,
    'who-should-take': false,
    'scoring-details': false,
    'registration-steps': false,
  });

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Application Form State
  const [formData, setFormData] = useState({
    studentName: '',
    studentGrade: '10. Sınıf',
    studentSchool: '',
    targetMajor: 'Mühendislik',
    apSubjects: '',
    parentName: '',
    parentPhone: '',
    studentEmail: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.studentName.trim()) {
      setErrorMessage('Lütfen öğrencinin adını ve soyadını girin.');
      return;
    }

    if (!formData.parentPhone.trim() || formData.parentPhone.trim().length < 10) {
      setErrorMessage('Lütfen geçerli bir veli iletişim telefon numarası girin.');
      return;
    }

    setIsSubmitting(true);

    // Save to BNO Program Applications Storage
    try {
      saveProgramApplication({
        id: 'app-ap-' + Date.now(),
        programId: 'bno-global' as any,
        programTitle: `AP Hazırlık Planı (${formData.targetMajor})`,
        studentName: formData.studentName.trim(),
        studentGrade: formData.studentGrade,
        studentSchool: formData.studentSchool.trim(),
        parentName: formData.parentName.trim() || 'Veli',
        parentPhone: formData.parentPhone.trim(),
        studentEmail: formData.studentEmail.trim(),
        type: 'program_application',
        currentChallenges: `Hedef Alan: ${formData.targetMajor} | Seçilmek İstenen AP Dersleri: ${formData.apSubjects || 'Belirtilmedi'} | Not: ${formData.notes || 'Yok'}`,
        status: 'Yeni',
        createdAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Storage save notice:', err);
    }

    // Save to Lead CRM
    try {
      LeadCrmService.createLead({
        studentFirstName: formData.studentName.trim().split(' ')[0] || formData.studentName.trim(),
        studentLastName: formData.studentName.trim().split(' ').slice(1).join(' ') || '',
        classLevel: (formData.studentGrade.includes('9') ? '9. Sınıf' : formData.studentGrade.includes('10') ? '10. Sınıf' : formData.studentGrade.includes('11') ? '11. Sınıf' : formData.studentGrade.includes('12') ? '12. Sınıf' : 'Diğer') as any,
        school: formData.studentSchool.trim(),
        city: 'İstanbul',
        district: '',
        parentName: formData.parentName.trim() || 'Veli',
        parentRelation: 'Diğer',
        parentPhone: formData.parentPhone.trim(),
        whatsappPhone: formData.parentPhone.trim(),
        parentEmail: formData.studentEmail.trim(),
        preferredContactChannel: 'Telefon',
        interestedPrograms: ['Yurtdışı Eğitim Danışmanlığı', 'Öğrenci Koçluğu'],
        studentNeeds: ['Yurtdışında eğitim araştırıyor', 'Akademik başarı desteği'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak'
      });
    } catch (err) {
      console.warn('CRM sync notice:', err);
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  // AP Subjects categorized
  const apCategories = [
    {
      name: 'Matematik',
      icon: '📐',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900',
      badgeColor: 'bg-blue-100 text-blue-700',
      courses: ['Calculus AB', 'Calculus BC', 'Statistics', 'Precalculus']
    },
    {
      name: 'Fen Bilimleri',
      icon: '🔬',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
      badgeColor: 'bg-emerald-100 text-emerald-700',
      courses: ['Biology', 'Chemistry', 'Physics 1', 'Physics 2', 'Physics C: Mechanics', 'Physics C: Electricity and Magnetism', 'Environmental Science']
    },
    {
      name: 'Bilgisayar',
      icon: '💻',
      color: 'border-indigo-200 bg-indigo-50/50 text-indigo-900',
      badgeColor: 'bg-indigo-100 text-indigo-700',
      courses: ['Computer Science A', 'Computer Science Principles']
    },
    {
      name: 'Ekonomi',
      icon: '📈',
      color: 'border-amber-200 bg-amber-50/50 text-amber-900',
      badgeColor: 'bg-amber-100 text-amber-800',
      courses: ['Microeconomics', 'Macroeconomics']
    },
    {
      name: 'Sosyal Bilimler',
      icon: '🏛️',
      color: 'border-purple-200 bg-purple-50/50 text-purple-900',
      badgeColor: 'bg-purple-100 text-purple-700',
      courses: ['Psychology', 'US History', 'European History', 'World History: Modern', 'Human Geography']
    },
    {
      name: 'Sanat',
      icon: '🎨',
      color: 'border-pink-200 bg-pink-50/50 text-pink-900',
      badgeColor: 'bg-pink-100 text-pink-700',
      courses: ['Art and Design (2D / 3D / Drawing)', 'Art History', 'Music Theory']
    },
    {
      name: 'İngilizce',
      icon: '📖',
      color: 'border-orange-200 bg-orange-50/50 text-orange-900',
      badgeColor: 'bg-orange-100 text-brand-orange',
      courses: ['English Language and Composition', 'English Literature and Composition']
    }
  ];

  // Target Major Table
  const targetMajorRecommendations = [
    {
      major: 'Mühendislik',
      apCourses: 'Calculus (BC veya AB), Physics (Physics C / Physics 1)',
      optional: 'Chemistry, Computer Science A',
      note: 'Sayısal analitik yeterlilik ve problem çözme temeli'
    },
    {
      major: 'Tıp ve Sağlık Bilimleri',
      apCourses: 'Biology, Chemistry',
      optional: 'Calculus, Statistics, Physics',
      note: 'Moleküler biyoloji, organik kimya ve laboratuvar temeli'
    },
    {
      major: 'Bilgisayar Bilimleri & Yapay Zekâ',
      apCourses: 'Computer Science A, Calculus',
      optional: 'Physics, Statistics, Computer Science Principles',
      note: 'Algoritmik düşünme, veri yapıları ve üst düzey matematik'
    },
    {
      major: 'Ekonomi, Finans & İşletme',
      apCourses: 'Microeconomics, Macroeconomics, Statistics',
      optional: 'Calculus AB/BC, Psychology',
      note: 'Ekonometri, pazar analizi ve kantitatif modelleme'
    },
    {
      major: 'Psikoloji & Sosyal Bilimler',
      apCourses: 'Psychology, Statistics',
      optional: 'Biology, English Language, World History',
      note: 'Davranışsal bilimler, araştırma metodolojisi ve veri analitiği'
    },
    {
      major: 'Mimarlık & Tasarım',
      apCourses: 'Art and Design, Calculus',
      optional: 'Physics, Art History',
      note: 'Uzamsal vizyon, estetik portfolyo ve strüktürel matematik'
    }
  ];

  // Registration Steps
  const registrationSteps = [
    {
      step: '01',
      title: 'Ders Seçimi',
      desc: 'Öğrencinin okul başarısı, hedef üniversite bölümü ve haftalık çalışma kapasitesine göre 1–3 AP dersi kararlaştırılır.'
    },
    {
      step: '02',
      title: 'Sınav Merkezi Bulma',
      desc: 'Öğrencinin kendi lisesi AP sınav merkezi değilse, dışarıdan aday kabul eden yetkili AP sınav merkezleri araştırılır.'
    },
    {
      step: '03',
      title: 'College Board Hesabı',
      desc: 'Resmi collegeboard.org portalında öğrencinin kimlik bilgileriyle bireysel College Board hesabı açılır.'
    },
    {
      step: '04',
      title: 'My AP Sistemi & Join Code',
      desc: 'Sınava girilecek merkezin AP Koordinatöründen temin edilen ders kodları (Join Code) ile My AP sistemine giriş yapılır.'
    },
    {
      step: '05',
      title: 'Koordinatör Üzerinden Kayıt',
      desc: 'Sınav koordinatörüne adayın sınav siparişi iletilir ve sistem üzerinden sınav kaydı resmiyet kazanır.'
    },
    {
      step: '06',
      title: 'Sınav Ücreti ve Ödeme',
      desc: 'Sınav merkezinin ilan ettiği son ödeme tarihine kadar sınav ücreti yatırılarak kayıt süreci tamamlanır.'
    }
  ];

  return (
    <div className="bg-[#FDFDFD] min-h-screen selection:bg-brand-purple selection:text-white font-sans text-slate-900 pb-24">
      
      {/* 6'LI SEKME MENÜSÜ */}
      <InternationalProgramsNav activeId="ap" />

      {/* 1. TOP BREADCRUMB & HEADER */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-purple transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <Link to="/bno" className="hover:text-brand-purple transition-colors">BNO</Link>
            <span>/</span>
            <Link to="/programlar/bno/sinavlar-rehberi" className="hover:text-brand-purple transition-colors">Sınavlar Rehberi</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">AP Sınavı (Advanced Placement)</span>
          </div>

          <Link
            to="/bno"
            className="inline-flex items-center gap-1.5 text-brand-purple hover:text-brand-orange font-bold transition-colors"
          >
            <span>← BNO Ana Sayfasına Dön</span>
          </Link>
        </div>
      </div>

      {/* 2. HERO BÖLÜMÜ */}
      <section className="relative pt-12 pb-16 bg-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-6">
            
            {/* Rozet */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span>COLLEGE BOARD • ADVANCED PLACEMENT</span>
            </div>

            {/* Başlık ve Açıklama */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight">
                AP Sınavı Rehberi
              </h1>
              <p className="text-lg sm:text-xl font-bold text-brand-purple tracking-tight">
                Lisede Üniversite Seviyesinde Akademik Hazırlık ve Stratejik Ders Seçimi
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium max-w-3xl border-l-4 border-brand-orange pl-4 sm:pl-6">
              Advanced Placement (AP), lise öğrencilerine üniversite seviyesinde ders alma, global akademik yetkinliklerini kanıtlama ve üniversite kabullerinde kredi muafiyeti sağlama imkânı tanıyan uluslararası bir eğitim programıdır.
            </p>

            {/* Hızlı Bilgi Metrikleri */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Yürütücü</span>
                <span className="text-sm font-black text-slate-900">College Board</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Sınav Dönemi</span>
                <span className="text-sm font-black text-emerald-700">Her Yıl Mayıs</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Puanlama Skalası</span>
                <span className="text-sm font-black text-brand-purple">1 – 5 Puan</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Ders Sayısı</span>
                <span className="text-sm font-black text-brand-orange">38 Farklı Ders</span>
              </div>
            </div>

            {/* CTA Butonları */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#ap-basvuru-formu"
                className="px-6 py-3.5 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-brand-purple/20 flex items-center gap-2 cursor-pointer"
              >
                <span>AP Hazırlık Planımı Oluştur</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://apstudents.collegeboard.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-2"
              >
                <span>Resmî College Board Portalı</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 3. ÖNEMLİ YASAL BİLGİLENDİRME (DISCLAIMER) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-3 text-left">
          <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-900 leading-relaxed font-medium">
            <strong>Bilgilendirme:</strong> Eğitsel İşler Akademisi bağımsız bir eğitim ve öğrenci koçluğu merkezidir; resmi bir AP sınav merkezi veya College Board temsilcisi değildir. AP® ve Advanced Placement®, College Board'un tescilli markalarıdır. AP sınav kayıt ve uygulama yetkisi yalnızca College Board ve yetkili sınav merkezlerine aittir.
          </p>
        </div>
      </section>

      {/* 4. AP NEDİR & KİMLER AP ALMALI? (BÖLÜM 1 & 2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Bölüm 1: AP Nedir? */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-4 text-left">
            <div className="flex items-center gap-2 text-brand-purple">
              <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
              <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">Bölüm 1</span>
            </div>
            <h2 className="text-2xl font-black text-slate-950 tracking-tight">
              1. AP Nedir?
            </h2>
            <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 text-sm font-semibold text-purple-950 leading-relaxed">
              Advanced Placement (AP), College Board tarafından yürütülen ve lise öğrencilerine üniversite seviyesinde dersler alma imkânı sunan bir programdır.
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Öğrenciler lisedeyken bu dersleri alıp her yıl Mayıs ayında düzenlenen merkezi sınavlara katılırlar. Başarılı sonuçlar (genellikle 3, 4 veya 5), dünyanın önde gelen üniversitelerinde ders muafiyeti ve akademik hazırlık göstergesi olarak kabul görür.
            </p>

            {/* Akordeon: AP Formatı */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => toggleAccordion('what-is-ap')}
                className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 transition"
              >
                <span>AP Sınav Formatı Nasıldır?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions['what-is-ap'] ? 'rotate-180' : ''}`} />
              </button>
              {openAccordions['what-is-ap'] && (
                <div className="p-4 rounded-xl bg-slate-50/50 border border-slate-100 mt-2 text-xs text-slate-600 space-y-2 leading-relaxed">
                  <p>• <strong>Çoktan Seçmeli Bölüm (Multiple-Choice):</strong> Kavramsal bilgi ve analitik muhakemeyi ölçen test soruları.</p>
                  <p>• <strong>Serbest Yanıtlı Bölüm (Free-Response):</strong> Problem çözme, kompozisyon, veri analizi veya açık uçlu açıklamalar gerektiren yazılı sorular.</p>
                  <p>• <strong>Süre:</strong> Derse bağlı olarak 2 ila 3 saat arasında değişir.</p>
                </div>
              )}
            </div>
          </div>

          {/* Bölüm 2: Kimler AP Almalı? */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-4 text-left flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-orange">
                <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">Bölüm 2</span>
              </div>
              <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                2. Kimler AP Almalı?
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-medium">
                  <div className="w-5 h-5 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span><strong>Yurt dışında üniversite hedefleyen</strong> lise öğrencileri (özellikle ABD, Kanada, İngiltere, Hollanda ve Avrupa üniversiteleri).</span>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-medium">
                  <div className="w-5 h-5 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span><strong>Akademik olarak kendini geliştirmek</strong> ve lise seviyesinin ötesine geçerek üniversite müfredatını deneyimlemek isteyenler.</span>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-medium">
                  <div className="w-5 h-5 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span><strong>Belirli derslerde uzmanlaşmak</strong> ve hedeflediği bölüme (mühendislik, tıp, işletme vb.) erken hazırlık yapmak isteyen öğrenciler.</span>
                </div>
              </div>
            </div>

            {/* Önemli Zorunluluk Uyarısı */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-semibold leading-relaxed mt-4">
              <strong>Önemli Kural:</strong> AP her öğrenci için zorunlu değildir. Öğrencinin mevcut okul not ortalamasını riske atmadan, hedefleriyle tam örtüşen dersleri seçmesi esastır.
            </div>
          </div>

        </div>
      </section>

      {/* 5. AP DERSLERİ (BÖLÜM 3) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="text-left space-y-1">
          <span className="text-[11px] font-black uppercase tracking-widest text-brand-purple">Bölüm 3</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            3. AP Dersleri
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            College Board tarafından sunulan temel AP ders kategorileri ve başlıca dersler.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {apCategories.map((cat, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-3xl border bg-white shadow-2xs hover:shadow-md transition-shadow text-left space-y-3 ${cat.color}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{cat.icon}</span>
                <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${cat.badgeColor}`}>
                  {cat.courses.length} Ders
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900">
                {cat.name}
              </h3>
              <ul className="space-y-1.5 pt-1">
                {cat.courses.map((course, cIdx) => (
                  <li key={cIdx} className="text-xs text-slate-700 font-medium flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. HEDEF BÖLÜME GÖRE AP SEÇİMİ (BÖLÜM 4) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="text-left space-y-1">
          <span className="text-[11px] font-black uppercase tracking-widest text-brand-orange">Bölüm 4</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            4. Hedef Bölüme Göre AP Seçimi
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Lisede hangi bölümü hedefliyorsanız o alanın temel derslerini önceden tamamlayarak başvurunuzu güçlendirin.
          </p>
        </div>

        {/* Karşılaştırmalı Tablo / Kartlar */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-black uppercase tracking-wider text-[11px]">
                  <th className="py-4 px-5">Hedef Bölüm</th>
                  <th className="py-4 px-5">Öncelikli AP Dersleri</th>
                  <th className="py-4 px-5 hidden sm:table-cell">Destekleyici Dersler</th>
                  <th className="py-4 px-5 hidden md:table-cell">Akademik Katkısı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {targetMajorRecommendations.map((row, idx) => (
                  <tr key={idx} className="hover:bg-purple-50/30 transition-colors">
                    <td className="py-4 px-5 font-black text-slate-900 text-sm whitespace-nowrap">
                      {row.major}
                    </td>
                    <td className="py-4 px-5 font-bold text-brand-purple">
                      {row.apCourses}
                    </td>
                    <td className="py-4 px-5 text-slate-600 hidden sm:table-cell font-medium">
                      {row.optional}
                    </td>
                    <td className="py-4 px-5 text-slate-500 hidden md:table-cell font-medium">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Açık ve Net Üniversite Koşulları Uyarısı */}
          <div className="p-5 bg-amber-50/60 border-t border-amber-200 text-xs text-amber-950 font-semibold leading-relaxed flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Önemli Not:</strong> Yukarıda listelenen ders kombinasyonları genel akademik eğilimleri gösteren örnek önerilerdir. Başvurulacak her üniversitenin ve bölümün özel kabul koşulları, taban puan beklentileri ve ülke regülasyonları ayrıca resmi kaynaklardan incelenmelidir.
            </span>
          </div>
        </div>
      </section>

      {/* 7. AP SINAVINA KAYIT (BÖLÜM 5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="text-left space-y-1">
          <span className="text-[11px] font-black uppercase tracking-widest text-brand-purple">Bölüm 5</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            5. AP Sınavına Kayıt Adımları
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            AP sınavlarına başvuru süreci 6 temel adımdan oluşur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {registrationSteps.map((s) => (
            <div
              key={s.step}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 text-left hover:border-brand-purple/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-brand-purple">{s.step}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-purple-50 text-brand-purple uppercase">
                  Adım
                </span>
              </div>
              <h3 className="text-sm font-black text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SINAV TAKVİMİ VE PUANLAMA (BÖLÜM 6) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="text-left space-y-1">
          <span className="text-[11px] font-black uppercase tracking-widest text-brand-orange">Bölüm 6</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            6. Sınav Takvimi ve Puanlama
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            AP sınavları yılda bir kez uygulanır ve 1 ile 5 arasında derecelendirilir.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Takvim Kutusu */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs text-left space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-brand-purple flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-slate-950">
              Sınav Takvimi
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              AP sınavları genellikle her yıl <strong>Mayıs ayının ilk iki haftasında</strong> uygulanır. Gerekli mazeret durumlarında geç sınavlar (Late Testing) ise Mayıs ayı sonunda gerçekleştirilir.
            </p>
            <div className="pt-2 border-t border-slate-100">
              <span className="text-[11px] text-slate-400 font-bold block mb-2 uppercase tracking-wider">Güncel Tarih ve Ücretler</span>
              <a
                href="https://apstudents.collegeboard.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-brand-orange transition-colors"
              >
                <span>Resmî Kaynak: apstudents.collegeboard.org</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Puanlama Skalası (2 Kolon) */}
          <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs text-left space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-950">
                1–5 Puanlama Sistemi
              </h3>
              <span className="text-[10px] font-black px-2.5 py-1 rounded bg-slate-100 text-slate-700 uppercase">
                Global Standart
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 pt-1">
              {[
                { score: '5', label: 'Çok Üstün', desc: 'Extremely Well Qualified', bg: 'bg-emerald-50 border-emerald-200 text-emerald-900', badge: 'En Yüksek Kredi' },
                { score: '4', label: 'Çok İyi', desc: 'Well Qualified', bg: 'bg-blue-50 border-blue-200 text-blue-900', badge: 'Kabul Edilir' },
                { score: '3', label: 'Yeterli', desc: 'Qualified', bg: 'bg-purple-50 border-purple-200 text-purple-900', badge: 'Geçer Not' },
                { score: '2', label: 'Olası Yetersiz', desc: 'Possibly Qualified', bg: 'bg-amber-50 border-amber-200 text-amber-900', badge: 'Kredi Vermez' },
                { score: '1', label: 'Öneri Dışı', desc: 'No Recommendation', bg: 'bg-rose-50 border-rose-200 text-rose-900', badge: 'Başarısız' }
              ].map((sc) => (
                <div key={sc.score} className={`p-3.5 rounded-2xl border ${sc.bg} text-center space-y-1`}>
                  <span className="text-2xl font-black block">{sc.score}</span>
                  <span className="text-xs font-bold block">{sc.label}</span>
                  <span className="text-[10px] opacity-80 block leading-tight">{sc.desc}</span>
                  <span className="inline-block text-[9px] font-black px-1.5 py-0.5 rounded bg-white/70 border border-black/5 mt-1">
                    {sc.badge}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 font-medium leading-relaxed pt-2">
              Birçok üniversite kredi transferi ve ders muafiyeti için 4 veya 5 puanı tercih eder; bazı üniversiteler ise 3 puanı da geçerli kabul eder.
            </p>
          </div>

        </div>
      </section>

      {/* 9. AP'NİN ÜNİVERSİTE BAŞVURULARINDAKİ ÖNEMİ (BÖLÜM 7) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="text-left space-y-1">
          <span className="text-[11px] font-black uppercase tracking-widest text-brand-purple">Bölüm 7</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            7. AP'nin Üniversite Başvurularındaki Önemi
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            AP sonuçları lisans kabullerinde ve üniversite eğitiminde ne tür avantajlar sağlar?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-brand-purple flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-slate-950">
              Akademik Hazırlık Göstergesi
            </h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              AP sınavları, öğrencinin lisedeyken üniversite seviyesindeki akademik disiplini ve terminolojiyi başarıyla yönetebildiğini bağımsız ve tarafsız bir sınavla kanıtlar.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 text-brand-orange flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-slate-950">
              Kredi ve Ders Muafiyeti
            </h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Kabul edilen yüksek AP puanları, üniversiteye başladığınızda temel giriş derslerini (Freshman yılı) atlamanızı ve doğrudan üst düzey derslere geçmenizi sağlayabilir.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-slate-950">
              Kurum Bazlı Değişkenlik
            </h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Her üniversite kendi kredi politikasını belirler. Bazı kurumlar puan şartı olarak en az 4 isterken, bazıları belirli dersleri kabul eder. Başvurulan okulun şartları mutlaka kontrol edilmelidir.
            </p>
          </div>
        </div>
      </section>

      {/* 10. BNO İLE AP HAZIRLIK (BÖLÜM 8) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-purple-900 via-brand-purple to-slate-900 text-white relative overflow-hidden shadow-xl text-left space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange bg-white/10 px-3 py-1 rounded-full border border-white/20 mb-2 inline-block">
                BÖLÜM 8 • BNO KOÇLUK MİMARİSİ
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                8. BNO ile AP Hazırlık
              </h2>
            </div>
            <a
              href="#ap-basvuru-formu"
              className="px-6 py-3 rounded-2xl bg-white text-brand-purple font-black text-xs uppercase tracking-wider hover:bg-orange-50 transition shadow-md self-start md:self-auto shrink-0"
            >
              Hemen Başvurun
            </a>
          </div>

          <p className="text-xs sm:text-sm text-purple-100 leading-relaxed max-w-3xl font-medium">
            BNO (Büyüyünce Ne Olacaksın?) Kariyer Gelişim Programı kapsamında; öğrencilerin ilgi alanlarını, mizaç özelliklerini, mevcut akademik durumlarını ve üniversite hedeflerini derinlemesine değerlendiriyoruz.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs font-medium space-y-1">
              <span className="font-black text-amber-300 block">1. Stratejik Ders Seçimi</span>
              <span className="text-purple-200">Hedef bölüme ve okul temposuna en uygun AP derslerinin tespiti.</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs font-medium space-y-1">
              <span className="font-black text-amber-300 block">2. Akademik Hazırlık Planı</span>
              <span className="text-purple-200">Eylül'den Mayıs'a uzanan konu tamamlama ve soru çözme takvimi.</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs font-medium space-y-1">
              <span className="font-black text-amber-300 block">3. Deneme & Hata Analizi</span>
              <span className="text-purple-200">Multiple-choice ve free-response sınavlarında skor artış takibi.</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs font-medium space-y-1">
              <span className="font-black text-amber-300 block">4. Veli & Süreç Raporlaması</span>
              <span className="text-purple-200">Düzenli çalışma disiplini takibi ve aylık veli bilgilendirmesi.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 10. AÇILIR-KAPANIR BİLGİ BAŞLIKLARI (AP SIKÇA SORULAN SORULAR) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="text-left space-y-1">
          <span className="text-[11px] font-black uppercase tracking-widest text-brand-purple">MERAK EDİLENLER</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            AP Sınavları Hakkında Sıkça Sorulan Sorular
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Başlıkların üzerine tıklayarak detaylı yanıtları görüntüleyebilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {[
            {
              id: 'faq-1',
              title: 'Okulumuz AP programı uygulamıyorsa dışarıdan sınava girebilir miyiz?',
              content: 'Evet. College Board kurallarına göre bir öğrencinin AP sınavına girmesi için kendi okulunda AP dersi alması şart değildir. Dışarıdan aday (external candidate) kabul eden yetkili bir AP sınav merkezine kayıt yaptırarak sınavlara girebilirsiniz.'
            },
            {
              id: 'faq-2',
              title: 'AP sınavları için ideal lise sınıf seviyesi hangisidir?',
              content: 'Genellikle 10 ve 11. sınıflar en verimli dönemdir. 9. sınıfta tek bir temel ders (örn. AP Human Geography veya Microeconomics) ile başlanabilir; 10 ve 11. sınıfta hedef bölüme yönelik ağırlıklı dersler (Calculus, Physics, Biology) tamamlanır. 12. sınıfta ise kalan dersler tamamlanarak üniversiteye gönderilir.'
            },
            {
              id: 'faq-3',
              title: 'Bir öğrenci aynı yıl içerisinde kaç AP dersi almalıdır?',
              content: 'Öğrencinin okul not ortalamasını (GPA) ve sosyal yaşam dengesini koruması önceliklidir. Genellikle yılda 1 ila 3 AP dersi optimum kabul edilir. Aynı anda 4 veya daha fazla AP almak yüksek çalışma disiplini gerektirir.'
            },
            {
              id: 'faq-4',
              title: 'Üniversiteler AP sınav puanlarıyla nasıl kredi veya muafiyet sağlar?',
              content: 'Özellikle ABD ve Kanada üniversiteleri 4 ve 5 puan alan öğrencilere lisans 1. sınıf temel derslerinden muafiyet (Advanced Standing / College Credit) tanır. Bu durum öğrencilerin üniversiteyi daha erken bitirmesine veya çift anadal yapmasına olanak tanır.'
            }
          ].map((faq) => {
            const isOpen = !!openAccordions[faq.id];
            return (
              <div 
                key={faq.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:border-brand-purple/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm font-black text-slate-900 leading-snug">
                    {faq.title}
                  </span>
                  <div className={`w-7 h-7 rounded-full bg-purple-50 text-brand-purple flex items-center justify-center shrink-0 transition-transform ${isOpen ? 'rotate-180 bg-brand-purple text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs text-slate-600 leading-relaxed font-medium border-t border-slate-100 bg-slate-50/50">
                    {faq.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. BNO YÖNLENDİRME ALANI */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900 text-white rounded-3xl p-8 sm:p-10 border border-purple-800/40 shadow-xl text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-black uppercase tracking-wider text-yellow-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BNO KARİYER GELİŞİM SİSTEMİ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Hangi program senin için doğru?
          </h2>
          <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed font-normal">
            BNO – Büyüyünce Ne Olacaksın? Kariyer Gelişim Programı kapsamında öğrencinin akademik durumunu, ilgi alanlarını, İngilizce seviyesini ve üniversite hedeflerini değerlendirerek kişisel hazırlık yol haritası oluşturmasına yardımcı oluyoruz.
          </p>
          <div className="pt-2">
            <a
              href="#ap-basvuru-formu"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-500/25"
            >
              <span>Akademik Hazırlık Planımı Oluştur</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 11. BAŞVURU ALANI: "AP HAZIRLIK PLANIMI OLUŞTUR" */}
      <section id="ap-basvuru-formu" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-20">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 text-left space-y-6">
          
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-brand-purple text-[10px] font-black uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span>BİREBİR REHBERLİK & ÖN GÖRÜŞME</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Akademik Hazırlık Planımı Oluştur (AP Sınavı)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Öğrencinizin sınıfı, hedeflediği üniversite bölümü ve AP derslerine dair ön bilgi formunu doldurun. Eğitim koordinatörümüz en kısa sürede sizinle iletişime geçsin.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
              {errorMessage}
            </div>
          )}

          {isSubmitted ? (
            <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Başvurunuz Başarıyla Alındı!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                AP Hazırlık Planı başvurunuz kayıt altına alınmıştır. Eğitim danışmanımız en kısa sürede sizinle iletişime geçerek tanışma ve ders stratejisi görüşmesini organize edecektir.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-brand-purple text-white font-bold text-xs uppercase tracking-wider hover:bg-purple-700 transition cursor-pointer"
                >
                  Yeni Başvuru
                </button>
                <a
                  href="https://wa.me/905321112233"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-emerald-700 transition flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>WhatsApp'tan Ulaşın</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              {/* Öğrenci Bilgileri */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Öğrencinin Adı Soyadı *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentName: e.target.value }))}
                    placeholder="Örn: Deniz Yılmaz"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Sınıf Seviyesi
                  </label>
                  <select
                    value={formData.studentGrade}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentGrade: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  >
                    <option value="9. Sınıf">9. Sınıf</option>
                    <option value="10. Sınıf">10. Sınıf</option>
                    <option value="11. Sınıf">11. Sınıf</option>
                    <option value="12. Sınıf">12. Sınıf</option>
                    <option value="Mezun">Mezun</option>
                  </select>
                </div>
              </div>

              {/* Okul ve Hedef Alan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Öğrencinin Okulu
                  </label>
                  <input
                    type="text"
                    value={formData.studentSchool}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentSchool: e.target.value }))}
                    placeholder="Örn: Robert Kolej / TED / ALKEV vb."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Hedeflenen Üniversite Bölümü / Alanı
                  </label>
                  <select
                    value={formData.targetMajor}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetMajor: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  >
                    <option value="Mühendislik">Mühendislik (Yazılım, Makine, Elektrik vb.)</option>
                    <option value="Tıp ve Sağlık Bilimleri">Tıp, Biyomedikal ve Sağlık</option>
                    <option value="Bilgisayar Bilimleri">Bilgisayar Bilimleri ve Yapay Zekâ</option>
                    <option value="Ekonomi & İşletme">Ekonomi, Finans ve İşletme</option>
                    <option value="Psikoloji & Sosyal Bilimler">Psikoloji ve Sosyal Bilimler</option>
                    <option value="Mimarlık & Tasarım">Mimarlık ve Tasarım</option>
                    <option value="Henüz Kararsız">Henüz Kararsız (Kariyer Keşfi İstiyor)</option>
                  </select>
                </div>
              </div>

              {/* Düşünülen AP Dersleri */}
              <div>
                <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                  Alınması Düşünülen AP Dersleri (Opsiyonel)
                </label>
                <input
                  type="text"
                  value={formData.apSubjects}
                  onChange={(e) => setFormData(prev => ({ ...prev, apSubjects: e.target.value }))}
                  placeholder="Örn: Calculus BC, Physics 1, Microeconomics..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                />
              </div>

              {/* Veli Bilgileri */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Veli Adı Soyadı
                  </label>
                  <input
                    type="text"
                    value={formData.parentName}
                    onChange={(e) => setFormData(prev => ({ ...prev, parentName: e.target.value }))}
                    placeholder="Örn: Ayşe Yılmaz"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Veli İletişim Telefonu *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.parentPhone}
                    onChange={(e) => setFormData(prev => ({ ...prev, parentPhone: e.target.value }))}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>
              </div>

              {/* E-posta & Notlar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    E-Posta Adresi
                  </label>
                  <input
                    type="email"
                    value={formData.studentEmail}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentEmail: e.target.value }))}
                    placeholder="ornek@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Ek Belirtmek İstedikleriniz (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Hedef ülke, zamanlama, sınav merkezi vb."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>
              </div>

              {/* Gönder Butonu */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-brand-purple/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Gönderiliyor...' : 'AP Hazırlık Planımı Oluştur'}</span>
                </button>
                <p className="text-[10px] text-slate-400 text-center font-medium mt-2">
                  Bilgileriniz KVKK kapsamında korunmakta ve yalnızca AP eğitim danışmanlığı amacıyla kullanılmaktadır.
                </p>
              </div>

            </form>
          )}

        </div>
      </section>

    </div>
  );
};

export default APExamPage;
