import React, { useState } from 'react';
import Logo from '../components/Logo';
import FixokuLogo from '../components/FixokuLogo';
import { 
  Brain, BookOpen, Target, Clock, CheckCircle2, 
  ArrowRight, Check, ChevronDown, Send, BarChart2,
  Zap, Compass, Calendar
} from 'lucide-react';
import { Student } from '../types';
import { LeadCrmService } from '../services/leadCrmService';

export const LGSFixokuCoaching: React.FC = () => {
  // Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form State
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    parentPhone: '',
    studentSchool: '',
    studentGrade: '8. Sınıf',
    targetHighSchool: '',
    currentDifficulties: 'Paragraf ve süre yetiştirme',
    selectedPackage: 'LGS + Fixoku Aylık Koçluk (₺3.850 / Ay)',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleScrollToForm = (packageName?: string) => {
    if (packageName) {
      setFormData(prev => ({ ...prev, selectedPackage: packageName }));
    }
    const formElement = document.getElementById('basvuru-formu');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.parentPhone) {
      alert('Lütfen öğrenci adı ve veli iletişim numarasını doldurunuz.');
      return;
    }

    setIsSubmitting(true);

    try {
      const sParts = formData.studentName.trim().split(' ');
      const studentFirst = sParts[0] || 'Öğrenci';
      const studentLast = sParts.slice(1).join(' ') || 'Adayı';

      const pParts = (formData.parentName || formData.studentName).trim().split(' ');
      const parentFirst = pParts[0] || 'Veli';
      const parentLast = pParts.slice(1).join(' ') || studentLast;

      LeadCrmService.createLead({
        studentFirstName: studentFirst,
        studentLastName: studentLast,
        school: formData.studentSchool || 'Belirtilmedi',
        city: 'İstanbul',
        district: '',
        parentName: formData.parentName || formData.studentName,
        parentRelation: 'Anne',
        parentPhone: formData.parentPhone,
        studentPhone: formData.parentPhone,
        preferredContactChannel: 'Telefon',
        classLevel: (formData.studentGrade as any) || '8. Sınıf',
        interestedPrograms: ['Fixoku Hızlı Okuma ve Anlama'] as any,
        studentNeeds: [formData.currentDifficulties, 'LGS Hazırlık', 'Zaman Yönetimi'],
        leadSource: 'Web Sitesi',
        initialContactChannel: 'Telefon',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'İlk Arama Yapılacak',
        leadTemperature: 'Sıcak',
        lastCallNote: `[LGS + Fixoku Formu] Paket: ${formData.selectedPackage} | Hedef: ${formData.targetHighSchool || 'Belirtilmedi'} | Zorlanılan: ${formData.currentDifficulties} | Not: ${formData.notes || 'Yok'}`
      });

      // Save to demo portal storage
      const studentsRaw = localStorage.getItem('yuka_crm_students');
      const students: Student[] = studentsRaw ? JSON.parse(studentsRaw) : [];

      const newStudent: Student = {
        id: 'lgs_' + Math.random().toString(36).substring(2, 9),
        studentName: formData.studentName,
        studentSchool: formData.studentSchool || 'Belirtilmedi',
        studentGrade: formData.studentGrade,
        parentName: formData.parentName,
        parentPhone: formData.parentPhone,
        targetExam: 'LGS',
        programName: `LGS + Fixoku Eğitim Koçluğu (${formData.selectedPackage})`,
        selectedPackagePrice: formData.selectedPackage.includes('13.500') ? '₺13.500' : '₺3.850 / Ay',
        registrationDate: new Date().toISOString(),
        status: 'Aktif',
        statusTag: 'Yeni Kayıt',
        paymentStatus: 'Beklemede',
        coachQuickNote: `Hedef Lise: ${formData.targetHighSchool || '-'} | Zorlanılan: ${formData.currentDifficulties}`,
        studentGoals: [
          {
            id: 'lgs_goal_1',
            studentId: '',
            title: formData.targetHighSchool ? `Hedef Lise: ${formData.targetHighSchool}` : 'Hedef Lise ve Net Artışı',
            goalType: 'Sınav Hedefi',
            startDate: new Date().toISOString().split('T')[0],
            targetDate: '2026-06-01',
            currentValue: 0,
            targetValue: 450,
            unit: 'Puan',
            progressPercentage: 20,
            status: 'Aktif',
            priority: 'Yüksek'
          }
        ]
      };

      students.unshift(newStudent);
      localStorage.setItem('yuka_crm_students', JSON.stringify(students));
      sessionStorage.setItem('yuka_active_student', JSON.stringify(newStudent));

      setIsSubmitted(true);
    } catch (err) {
      console.error('LGS başvuru hatası:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'LGS Eğitim Koçluğu özel dersten nasıl ayrılır?',
      a: 'Özel ders öğretmeni tek bir dersin konusunu anlatır. Eğitim koçu ise öğrencinin tüm derslerdeki çalışma düzenini, haftalık soru sayılarını, deneme analizlerini, zaman yönetimini ve Fixoku ile okuduğunu anlama hızını yönetir.'
    },
    {
      q: 'Görüşmeler nasıl ve hangi sıklıkla yapılıyor?',
      a: 'Haftada bir gün 40–50 dakika birebir koçluk seansı yapılır. Hafta içinde ise WhatsApp ve dijital takip sistemi üzerinden ödev kontrolleri, soru sayıları ve Fixoku egzersizleri düzenli izlenir.'
    },
    {
      q: 'Fixoku Hızlı Okuma LGS öğrencisine ne kazandırır?',
      a: 'Yeni nesil LGS soruları uzun paragraflardan ve dikkat gerektiren tablolardan oluşur. Fixoku sayesinde öğrenci soruyu ilk okuyuşta doğru anlar, geri dönüş yapmaz ve sınavda 20-30 dakika kritik zaman kazanır.'
    },
    {
      q: 'Veli ile iletişim ve bilgilendirme nasıl sağlanıyor?',
      a: 'Ayda bir düzenli veli değerlendirme raporu sunulur. Öğrencinin net trendleri, çalışma disiplini, deneme hata analizleri veli ile şeffaf şekilde paylaşılır.'
    },
    {
      q: 'Program için nasıl başvuru yapabiliriz?',
      a: 'Aşağıdaki formu doldurarak veya bizimle iletişime geçerek ücretsiz ön görüşme ve seviye değerlendirme randevusu alabilirsiniz.'
    }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-[#F15A24] selection:text-white">
      
      {/* ========================================================
          1. HERO SECTION (Sade, Canlı & Ferah)
      ======================================================== */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 border-b border-slate-200/80 bg-white overflow-hidden">
        {/* Soft Glow */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-purple-200/20 via-orange-100/15 to-amber-100/10 blur-3xl -z-10 pointer-events-none rounded-full" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative">
          
          {/* Brand Partnership Header */}
          <div className="inline-flex items-center gap-3.5 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-purple-200/70 shadow-xs">
            <Logo className="h-7" />
            <span className="text-purple-300 font-light text-lg">×</span>
            <FixokuLogo layout="compact" showSlogan={false} className="h-7" />
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              LGS + FIXOKU <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B21A8] via-[#8B5CF6] to-[#F15A24]">
                Eğitim Koçluğu
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed">
              Öğrencinin haftalık çalışma disiplinini, deneme sınavı analizlerini ve sınavda <strong className="text-slate-900 font-semibold underline decoration-orange-300 decoration-2 underline-offset-4">20-30 dakika zaman kazandıran</strong> Fixoku hızlı okuma becerisini tek bir sistemde birleştiren bütünsel hazırlık modeli.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => handleScrollToForm()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#6B21A8] to-[#9333EA] hover:from-[#581C87] hover:to-[#7E22CE] text-white font-bold text-base shadow-lg shadow-purple-600/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <span>Ön Görüşme & Başvuru Yap</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('nasil-calisiyoruz');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-orange-50/50 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-orange-200 font-semibold text-base shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-5 h-5 text-[#F15A24]" />
              <span>Koçluk Modelini İncele</span>
            </button>
          </div>

          {/* Highlight Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4 text-sm font-semibold max-w-3xl mx-auto">
            <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-50/90 text-purple-900 border border-purple-200/80">
              <CheckCircle2 className="w-4 h-4 text-purple-600" />
              Haftalık Birebir Koçluk
            </span>
            <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-orange-50/90 text-orange-900 border border-orange-200/80">
              <CheckCircle2 className="w-4 h-4 text-[#F15A24]" />
              Fixoku Hızlı Okuma & Anlama
            </span>
            <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-50/90 text-blue-900 border border-blue-200/80">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              4 Boyutlu Deneme Analizi
            </span>
          </div>

        </div>
      </section>


      {/* ========================================================
          2. PROGRAMIN 4 TEMEL ODAĞI (Renkli & Sade 4 Kart)
      ======================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block text-xs sm:text-sm font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 tracking-wider uppercase">
              Programın Odak Noktaları
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              LGS Hazırlığında Neleri Geliştiriyoruz?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              Yalnızca çok soru çözmek yetmez; doğru çalışma alışkanlığı, anlama hızı ve sınav stratejisini birlikte kuruyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 1. Bireysel Planlama */}
            <div className="p-7 rounded-2xl bg-white border border-purple-100 hover:border-purple-300 shadow-xs hover:shadow-md transition-all space-y-3.5 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500" />
              <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-purple-600/20 group-hover:scale-105 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                1. Bireysel Çalışma Düzeni
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Öğrencinin okul temposuna özel haftalık soru kotaları, konu tekrar takvimi ve sürdürülebilir çalışma disiplini.
              </p>
            </div>

            {/* 2. Fixoku Hızlı Okuma */}
            <div className="p-7 rounded-2xl bg-white border border-orange-100 hover:border-orange-300 shadow-xs hover:shadow-md transition-all space-y-3.5 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-amber-500" />
              <div className="w-12 h-12 rounded-xl bg-[#F15A24] text-white flex items-center justify-center font-bold shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#F15A24] transition-colors">
                2. Fixoku ile Hızlı Okuma
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yeni nesil uzun Türkçe ve sözel paragrafları ilk okuyuşta doğru anlayarak sınavda <strong className="text-slate-900">+20-30 dk</strong> kazanma.
              </p>
            </div>

            {/* 3. 4 Boyutlu Deneme Analizi */}
            <div className="p-7 rounded-2xl bg-white border border-blue-100 hover:border-blue-300 shadow-xs hover:shadow-md transition-all space-y-3.5 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                3. 4 Boyutlu Hata Analizi
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Her denemede yanlışları (bilgi, pratik, dikkat, süre) kök nedenlerine göre ayrıştırıp nokta atışı telafi planı uygulama.
              </p>
            </div>

            {/* 4. Sınav Stratejisi */}
            <div className="p-7 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-xs hover:shadow-md transition-all space-y-3.5 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                4. Süre & Kaygı Yönetimi
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Turlama tekniği, soru başına saniye kontrolü ve sınav kaygısını azaltan mental dayanıklılık çalışmaları.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          3. NASIL ÇALIŞIYORUZ? (4 Net Adım)
      ======================================================== */}
      <section id="nasil-calisiyoruz" className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="inline-block text-xs sm:text-sm font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 tracking-wider uppercase">
              Uygulama Süreci
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Nasıl Çalışıyoruz?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              Öğrenciyi tanıyarak başlayan, adım adım somut gelişim sağlayan 4 aşamalı sistem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Adım 1 */}
            <div className="p-7 rounded-2xl bg-white border border-orange-100 hover:border-orange-300 shadow-xs hover:shadow-md transition-all space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono font-extrabold text-white bg-gradient-to-r from-[#F15A24] to-[#FF7034] px-3 py-1 rounded-lg shadow-xs">
                  01
                </span>
                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md">Başlangıç</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Seviye & Profil Tespiti
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Öğrencinin akademik geçmişi, ders çalışma alışkanlıkları ve Fixoku başlangıç okuma hızı detaylıca analiz edilir.
              </p>
            </div>

            {/* Adım 2 */}
            <div className="p-7 rounded-2xl bg-white border border-blue-100 hover:border-blue-300 shadow-xs hover:shadow-md transition-all space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono font-extrabold text-white bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1 rounded-lg shadow-xs">
                  02
                </span>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Planlama</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Kişisel Yol Haritası
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Öğrencinin okul ve etüt programına uygun haftalık çalışma takvimi, hedef lise projeksiyonu ve kaynak listesi belirlenir.
              </p>
            </div>

            {/* Adım 3 */}
            <div className="p-7 rounded-2xl bg-white border border-purple-100 hover:border-purple-300 shadow-xs hover:shadow-md transition-all space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono font-extrabold text-white bg-gradient-to-r from-purple-600 to-violet-600 px-3 py-1 rounded-lg shadow-xs">
                  03
                </span>
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md">Takip</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Haftalık Birebir Koçluk
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Haftada bir 40–50 dakika birebir seans yapılır; hafta içi soru takibi ve Fixoku okuma egzersizleri kontrol edilir.
              </p>
            </div>

            {/* Adım 4 */}
            <div className="p-7 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-xs hover:shadow-md transition-all space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono font-extrabold text-white bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-1 rounded-lg shadow-xs">
                  04
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Rapor</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Deneme Analizi & Rapor
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Deneme yanlışlarının kök nedenleri incelenir; haftalık net artışları ve aylık gelişim karnesi veli ile paylaşılır.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          4. ÖZEL DERS VS. EĞİTİM KOÇLUĞU (Net Karşılaştırma)
      ======================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="inline-block text-xs sm:text-sm font-bold text-[#F15A24] bg-orange-50 px-3 py-1 rounded-full border border-orange-200 tracking-wider uppercase">
              Yaklaşım Farkı
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Özel Ders ile Eğitim Koçluğu Arasındaki Fark
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Özel Ders */}
            <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Geleneksel</span>
                  <h3 className="text-lg font-bold text-slate-900">Özel Ders & Konu Anlatımı</h3>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Öğrenciye tek bir dersin (örn. Matematik) konusunu ve formüllerini anlatır. Öğrencinin diğer derslerdeki durumunu veya günlük çalışma disiplinini yönetmez.
              </p>
            </div>

            {/* Eğitim Koçluğu */}
            <div className="p-7 rounded-2xl bg-gradient-to-b from-purple-50/70 via-white to-white border-2 border-purple-200 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-700 text-white flex items-center justify-center font-bold shadow-xs">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wider block">LGS + Fixoku</span>
                  <h3 className="text-lg font-bold text-slate-900">Eğitim Koçluğu & Süreç Yönetimi</h3>
                </div>
              </div>
              <p className="text-sm text-purple-950 font-medium leading-relaxed">
                Tüm derslerin dengesini kurar, denemelerdeki hataların kök nedenlerini bulur, zaman yönetimini öğretir ve Fixoku ile okuduğunu anlama hızını artırır.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          5. PAKETLER VE FİYATLANDIRMA (Sade & Şeffaf)
      ======================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="inline-block text-xs sm:text-sm font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 tracking-wider uppercase">
              Şeffaf Fiyatlandırma
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              LGS + Fixoku Koçluk Paketleri
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              Öğrencinizin hedefine ve ihtiyacına en uygun paketi seçerek hemen başlayın.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Paket 1: Aylık */}
            <div className="p-8 rounded-3xl bg-white border-2 border-purple-300 shadow-md relative space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-800 bg-purple-50 px-3 py-1 rounded-lg border border-purple-200">
                    En Çok Tercih Edilen
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Aylık Düzenli Koçluk
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-slate-900">₺3.850</span>
                  <span className="text-sm font-semibold text-slate-500">/ Aylık</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Haftalık düzenli takip, kişisel planlama ve Fixoku hızlı okuma egzersizleri.
                </p>

                <div className="pt-4 border-t border-slate-100 space-y-2.5 text-sm font-medium text-slate-700">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Haftada 1 birebir koçluk görüşmesi (40–50 Dk)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Fixoku hızlı okuma ve anlama takibi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Kişiye özel haftalık soru kotası & çalışma planı</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Her LGS denemesinde 4 boyutlu hata analizi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Aylık veli gelişim ve bilgilendirme raporu</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleScrollToForm('LGS + Fixoku Aylık Koçluk (₺3.850 / Ay)')}
                className="w-full py-3.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Aylık Paketi Seç</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Paket 2: Dönemlik */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                    Avantajlı 4 Aylık
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Dönemlik Başarı Paketi
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-slate-900">₺13.500</span>
                  <span className="text-sm font-semibold text-slate-500">/ 4 Ay</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Kesintisiz 16 seans, test envanterleri ve tercih danışmanlığı dahil tam kapsamlı paket.
                </p>

                <div className="pt-4 border-t border-slate-100 space-y-2.5 text-sm font-medium text-slate-700">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Tüm standart aylık koçluk hizmetleri</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Kesintisiz 16 seans bireysel koçluk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>BNO Başarı Akademisi Test Envanteri</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Öncelikli koç iletişim hattı</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>LGS Sonrası Tercih Danışmanlığı Hediyesi</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleScrollToForm('LGS + Fixoku Dönemlik Başarı Paketi (₺13.500 / 4 Ay)')}
                className="w-full py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <span>Dönemlik Paketi Seç</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          6. SIKÇA SORULAN SORULAR (Akordeon)
      ======================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-2.5">
            <span className="inline-block text-xs sm:text-sm font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 tracking-wider uppercase">
              Merak Edilenler
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Sıkça Sorulan Sorular
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className={`border rounded-2xl overflow-hidden bg-white transition-all ${
                    isOpen 
                      ? 'border-purple-300 shadow-sm bg-gradient-to-r from-purple-50/20 via-white to-white' 
                      : 'border-slate-200/90 hover:border-purple-200 shadow-xs'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-slate-900 hover:text-purple-700 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-500'}`}>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-purple-100/70 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* ========================================================
          7. BAŞVURU FORMU (Canlı, Sade & Güven Veren)
      ======================================================== */}
      <section id="basvuru-formu" className="py-16 sm:py-24 bg-white border-b border-slate-200/70 relative">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 relative">
          
          <div className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-purple-100 shadow-xl shadow-purple-500/5 space-y-7 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-600 via-indigo-500 to-[#F15A24]" />
            
            <div className="text-center space-y-2.5">
              <span className="inline-block text-xs sm:text-sm font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 tracking-wider uppercase">
                Ön Görüşme Talebi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                LGS + Fixoku Programına Başvurun
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Öğrencinizin durumunu değerlendirmek ve ücretsiz ön görüşme planlamak için bilgilerinizi bırakın.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md shadow-emerald-600/20">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-emerald-950">
                  Başvurunuz Başarıyla Alındı!
                </h3>
                <p className="text-sm sm:text-base text-emerald-700 leading-relaxed">
                  Eğitim koçumuz en kısa sürede sizinle iletişime geçecektir.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-xs transition-colors"
                >
                  Yeni Başvuru Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Öğrenci Adı */}
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                      Öğrenci Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      placeholder="Örn: Ali Demir"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900 focus:bg-white focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                    />
                  </div>

                  {/* Veli Telefonu */}
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                      Veli Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.parentPhone}
                      onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900 focus:bg-white focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Hedef Lise */}
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                      Hedef Lise / İlgi Alanı
                    </label>
                    <input
                      type="text"
                      value={formData.targetHighSchool}
                      onChange={(e) => setFormData({ ...formData, targetHighSchool: e.target.value })}
                      placeholder="Örn: Fen Lisesi, Galatasaray Lisesi vb."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900 focus:bg-white focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                    />
                  </div>

                  {/* Seçilen Paket */}
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                      İlgilendiğiniz Paket
                    </label>
                    <select
                      value={formData.selectedPackage}
                      onChange={(e) => setFormData({ ...formData, selectedPackage: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900 focus:bg-white focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                    >
                      <option value="LGS + Fixoku Aylık Koçluk (₺3.850 / Ay)">Aylık Koçluk (₺3.850 / Ay)</option>
                      <option value="LGS + Fixoku Dönemlik Başarı Paketi (₺13.500 / 4 Ay)">Dönemlik Paket (₺13.500 / 4 Ay)</option>
                    </select>
                  </div>
                </div>

                {/* Not / Mesaj */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                    Zorlanılan Konular / Notlar (Opsiyonel)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Denemelerde süre problemi, paragraf soruları, dikkat dağınıklığı..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900 focus:bg-white focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#6B21A8] to-[#9333EA] hover:from-[#581C87] hover:to-[#7E22CE] text-white font-bold text-base shadow-lg shadow-purple-600/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>İletiliyor...</span>
                    ) : (
                      <>
                        <span>Ön Görüşme Talebini Gönder</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>
      </section>


      {/* ========================================================
          8. SADE KAPANIŞ
      ======================================================== */}
      <section className="py-14 bg-white text-center border-t border-slate-200/60">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex items-center justify-center gap-3.5">
            <Logo className="h-7" />
            <span className="text-purple-300 text-lg font-light">×</span>
            <FixokuLogo layout="compact" showSlogan={false} className="h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Planlı, Özgüvenli ve Başarılı Bir LGS Süreci
          </h2>

          <p className="text-sm text-slate-500 font-medium">
            Eğitsel İşler Akademisi güvencesiyle LGS + Fixoku Eğitim Koçluğu Programı.
          </p>
        </div>
      </section>

    </div>
  );
};

export default LGSFixokuCoaching;
