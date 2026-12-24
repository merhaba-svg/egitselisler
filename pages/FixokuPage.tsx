import React, { useState } from 'react';
import { 
  Brain, Zap, Target, CheckCircle2, 
  ArrowRight, ChevronDown, Check, Clock, 
  Send, School, GraduationCap, Users,
  BookOpen, Sparkles, Eye, Phone, MessageSquare,
  ShieldCheck, HelpCircle, FileText, ArrowDown
} from 'lucide-react';
import Logo from '../components/Logo';
import { LeadCrmService } from '../services/leadCrmService';

export const FixokuPage: React.FC = () => {
  // Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form state
  const [requestType, setRequestType] = useState<'both' | 'info' | 'assessment'>('both');
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    studentName: '',
    grade: '8. Sınıf',
    programInterest: 'LGS Hazırlık',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const scrollToRequestBox = () => {
    const el = document.getElementById('bilgi-ve-olcum-talebi');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const nameParts = formData.parentName.trim().split(' ');
      const parentFirst = nameParts[0] || 'Veli';
      const parentLast = nameParts.slice(1).join(' ') || 'Adayı';

      const sParts = (formData.studentName || formData.parentName).trim().split(' ');
      const studentFirst = sParts[0] || 'Öğrenci';
      const studentLast = sParts.slice(1).join(' ') || parentLast;

      const requestTypeLabel = 
        requestType === 'both' ? 'Eğitim Bilgisi + Okuma Hızı Ölçümü' :
        requestType === 'assessment' ? 'Ücretsiz Okuma Hızı Ölçümü Talebi' :
        'Eğitim Programı Bilgi Talebi';

      LeadCrmService.createLead({
        studentFirstName: studentFirst,
        studentLastName: studentLast,
        school: 'Belirtilmedi',
        city: 'İstanbul',
        district: '',
        parentName: formData.parentName,
        parentRelation: 'Anne',
        parentPhone: formData.phone,
        whatsappPhone: formData.phone,
        studentPhone: formData.phone,
        parentEmail: formData.email,
        studentEmail: formData.email,
        preferredContactChannel: 'Telefon',
        classLevel: (formData.grade as any) || '8. Sınıf',
        interestedPrograms: ['Fixoku Hızlı Okuma ve Anlama'],
        studentNeeds: ['Yavaş okuma', 'Okuduğunu anlamakta zorlanma', 'Paragraf sorularında süre sorunu'],
        leadSource: 'Web Sitesi',
        initialContactChannel: 'Web Sitesi Formu',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactTime: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        initialContactInitiator: 'Veli Aradı',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        lastCallNote: `[BİLGİ VE ÖLÇÜM TALEBİ] Talep Türü: ${requestTypeLabel} | Hedef: ${formData.programInterest} | Sınıf: ${formData.grade} | Not: ${formData.notes || 'Belirtilmedi'}`
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Lead kaydı hatası:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'Hızlı okumak anlamayı azaltır mı?',
      a: 'Hayır, tam aksine artırır. Yavaş okunduğunda zihin aradaki boşluklarda dağılır ve dikkatini kaybeder. Blok okuma ve göz kası antrenmanlarıyla bilgi akışı beynin işleme hızına ulaştığında odaklanma ve kavrama belirgin şekilde güçlenir.'
    },
    {
      q: 'Eğitim süreci nasıl ilerliyor?',
      a: 'Öğrencinin başlangıç okuma hızı ve anlama yüzdesi ölçülür. Ardından eğitmen gözetiminde Fixoku basılı çalışma kitabı ve kişiselleştirilmiş dijital egzersiz yazılımı ile adım adım çalışma takvimi uygulanır.'
    },
    {
      q: 'Gelişim nasıl ölçülüyor ve veliye aktarılıyor?',
      a: 'Her hafta öğrencinin dakikadaki kelime sayısı, kavrama yüzdesi ve odaklanma süresi sistem tarafından kayıt altına alınır. Düzenli gelişim grafikleri veliye raporlanır.'
    },
    {
      q: 'LGS ve YKS sınavlarına nasıl fayda sağlar?',
      a: 'Yeni nesil uzun paragraf ve problem sorularını ilk okuyuşta doğru anlamayı sağlar. Sınavda gereksiz geri dönüşleri ortadan kaldırarak öğrenciye 20 ila 30 dakika arasında kritik bir zaman kazandırır.'
    },
    {
      q: 'Okuma hızı ölçümü nasıl yapılır?',
      a: 'Aşağıdaki Bilgi ve Ölçüm Talebi kutucuğunu doldurduğunuzda, eğitim danışmanımız sizinle iletişime geçerek öğrencinin seviye tespitini organize eder.'
    }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-orange-100 selection:text-orange-950">
      
      {/* ========================================================
          1. HERO SECTION (Sade, Ferah ve Dengeli)
      ======================================================== */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-slate-100 bg-gradient-to-b from-slate-50/70 via-white to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
          
          {/* Logo Birlikteliği */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-xs">
            <span className="flex w-10 items-center justify-center">
              <Logo className="max-h-6" />
            </span>
            <span className="text-slate-300 font-light">×</span>
            <img src="/fixoku-original-logo.webp" alt="Fixoku Akademi logosu"
              className="h-12 w-auto object-contain sm:h-14" width="249" height="149" />
          </div>

          {/* Başlık ve Açıklama */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Daha Hızlı Oku. <br />
              <span className="text-[#F15A24]">
                Eksiksiz Anla.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed">
              Öğrencilerin okuma hızını <strong className="text-slate-900 font-semibold">2 ila 3 katına</strong> çıkarırken; anlama, odaklanma ve sınavda zaman kazanma becerilerini geliştiren modern eğitim programı.
            </p>
          </div>

          {/* Tekil Sade Eylem Butonu (Alt Kutucuğa Yönlendirir) */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={scrollToRequestBox}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#F15A24] hover:bg-[#DE4B16] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Bilgi ve Ölçüm Talebi Oluştur</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Öne Çıkan Temel Rozetler */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-3 text-xs sm:text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/80 border border-slate-200/60">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Bireysel Eğitmen Takibi
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/80 border border-slate-200/60">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F15A24]" />
              Basılı Kitap + Dijital Yazılım
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/80 border border-slate-200/60">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
              Haftalık Gelişim Raporu
            </span>
          </div>

        </div>
      </section>


      {/* ========================================================
          2. HIZLI OKUMA VE ANLAMANIN KAZANIMLARI (Sade 6 Kart)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Hızlı Okuma ve Anlamanın Temel Faydaları
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Göz kaslarını güçlendirerek ve blok görme teknikleriyle bilgiyi beyne daha hızlı ve kalıcı aktarın.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            
            {/* 1 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F15A24] flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Sınavlarda 20-30 Dakika Zaman Avantajı
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                LGS ve YKS sınavlarındaki yeni nesil uzun paragrafları ilk okuyuşta kavrayarak sayısal ve problem kısımlarına ekstra zaman açar.
              </p>
            </div>

            {/* 2 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Yüksek Odaklanma ve Dikkat
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Yavaş okuma esnasında zihnin başka düşüncelere kayması engellenir; okuma temposu beynin anlama hızına eşitlenir.
              </p>
            </div>

            {/* 3 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                İç Seslendirmeyi Azaltır, Blok Okutur
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Kelimeleri tek tek içten seslendirmek yerine çoklu kelime blokları halinde görmeyi sağlar; okuma hızını katlar.
              </p>
            </div>

            {/* 4 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Güçlü Kavrama ve Kalıcı Hafıza
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Cümleleri bütünsel olarak işleyen zihin, ana fikri ve bağlantıları daha rahat anlar, bilgiyi uzun süreli hafızaya kaydeder.
              </p>
            </div>

            {/* 5 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Göz ve Zihin Yorgunluğunu Önler
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Satırlar arasında sürekli geri dönüşleri (regresyon) engeller; göz kasları güçlendiği için uzun metinlerde yorulmadan ilerlenir.
              </p>
            </div>

            {/* 6 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Okuma Alışkanlığı ve Özgüven
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Kitapları kısa sürede keyifle tamamlayabilen öğrencinin öğrenmeye olan ilgisi ve okul derslerindeki genel başarısı artar.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          3. NASIL UYGULANIYOR? (4 Aşamalı Sade Sistem)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-slate-50/50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              4 Adımlı Uygulama Modeli
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal">
              Eğitmen, basılı kaynak ve dijital egzersiz sisteminin birlikte çalıştığı aşamalı yapı.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            
            {/* Adım 1 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <div className="text-xs font-mono font-bold text-[#F15A24] bg-orange-50 w-fit px-2.5 py-1 rounded-md">
                ADIM 01
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Seviye Tespiti
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Öğrencinin başlangıç okuma hızı, anlama oranı ve odak süresi bireysel testlerle belirlenir.
              </p>
            </div>

            {/* Adım 2 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <div className="text-xs font-mono font-bold text-blue-600 bg-blue-50 w-fit px-2.5 py-1 rounded-md">
                ADIM 02
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Bireysel Planlama
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Sınıf seviyesine ve hedefine (LGS, YKS, okul dersleri) uygun çalışma takvimi oluşturulur.
              </p>
            </div>

            {/* Adım 3 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <div className="text-xs font-mono font-bold text-purple-600 bg-purple-50 w-fit px-2.5 py-1 rounded-md">
                ADIM 03
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Kitap + Yazılım Egzersizleri
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Fixoku basılı çalışma kitabı ve seviyeye göre zorlaşan yapay zekâ yazılımı ile düzenli pratikler yapılır.
              </p>
            </div>

            {/* Adım 4 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <div className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 w-fit px-2.5 py-1 rounded-md">
                ADIM 04
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Eğitmen Takibi & Rapor
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Eğitmen haftalık gelişimi takip eder; okuma hızı ve kavrama grafikleri düzenli veliyle paylaşılır.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          4. KİMLER İÇİN UYGUN? (3 Sade Kolon)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Fixoku Kimler İçin Uygun?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal">
              Farklı yaş gruplarına ve hedeflere göre uyarlanmış içerik yapısı.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#F15A24] flex items-center justify-center">
                <School className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Ortaokul & LGS Öğrencileri
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Yeni nesil uzun paragraf ve beceri temelli soruları tek seferde anlayıp sınav süresini verimli kullanmak isteyen öğrenciler.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Lise & TYT / AYT Adayları
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Türkçe, sosyal ve fen metinlerini hızla analiz ederek matematik bölümüne zaman artırmak isteyen üniversite adayları.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Üniversite & Yetişkinler
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Akademik makaleler, mesleki raporlar ve kitapları çok daha kısa sürede yüksek odakla okumak isteyen bireyler.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          5. SIKÇA SORULAN SORULAR (Sade Akordeon)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-slate-50/40 border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              Fixoku eğitimi hakkında en çok merak edilen konular.
            </p>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className="border border-slate-200 bg-white rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-slate-900 hover:text-[#F15A24] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#F15A24]' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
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
          6. BİLGİ VE ÖLÇÜM TALEBİ KUTUCUĞU (Ana Başvuru & Ölçüm Kutusu)
      ======================================================== */}
      <section id="bilgi-ve-olcum-talebi" className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          
          <div className="rounded-3xl bg-white border-2 border-slate-200/90 shadow-lg shadow-slate-200/40 p-6 sm:p-10 space-y-6">
            
            {/* Kutu Başlığı & Açıklaması */}
            <div className="text-center space-y-2 pb-2 border-b border-slate-100">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-orange-50 text-[#F15A24] text-xs font-bold uppercase tracking-wider">
                <span>Ücretsiz Danışmanlık & Seviye Tespiti</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                BİLGİ VE ÖLÇÜM TALEBİ
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-lg mx-auto">
                Fixoku eğitim programı hakkında detaylı bilgi almak veya öğrencinin okuma hızı ve kavrama seviyesini ücretsiz olarak ölçmek için bilgilerinizi iletebilirsiniz.
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-8 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-emerald-950">
                    Talebiniz Başarıyla Alındı!
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-700 leading-relaxed">
                    Eğitim danışmanımız en kısa sürede sizinle iletişime geçerek bilgi ve ölçüm sürecini planlayacaktır.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
                >
                  Yeni Talep Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                
                {/* 1. Talep Türü Seçimi (Hızlı ve Net) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Talep Türünüz:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setRequestType('both')}
                      className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                        requestType === 'both'
                          ? 'border-[#F15A24] bg-orange-50/70 text-[#F15A24]'
                          : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      Bilgi + Okuma Ölçümü
                    </button>
                    <button
                      type="button"
                      onClick={() => setRequestType('assessment')}
                      className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                        requestType === 'assessment'
                          ? 'border-[#F15A24] bg-orange-50/70 text-[#F15A24]'
                          : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      Sadece Okuma Hızı Ölçümü
                    </button>
                    <button
                      type="button"
                      onClick={() => setRequestType('info')}
                      className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                        requestType === 'info'
                          ? 'border-[#F15A24] bg-orange-50/70 text-[#F15A24]'
                          : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      Eğitim Hakkında Bilgi
                    </button>
                  </div>
                </div>

                {/* 2. Veli Adı ve Telefon */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Veli Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="Örn: Zeynep Kaya"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#F15A24] focus:ring-1 focus:ring-[#F15A24] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#F15A24] focus:ring-1 focus:ring-[#F15A24] outline-none transition-all"
                    />
                  </div>
                </div>

                {/* 3. Öğrenci Adı ve Sınıf Seviyesi */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Öğrenci Adı Soyadı (Opsiyonel)
                    </label>
                    <input
                      type="text"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      placeholder="Örn: Ali Kaya"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#F15A24] focus:ring-1 focus:ring-[#F15A24] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Sınıf / Seviye
                    </label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#F15A24] focus:ring-1 focus:ring-[#F15A24] outline-none transition-all"
                    >
                      <option value="5. Sınıf">5. Sınıf</option>
                      <option value="6. Sınıf">6. Sınıf</option>
                      <option value="7. Sınıf">7. Sınıf</option>
                      <option value="8. Sınıf">8. Sınıf (LGS)</option>
                      <option value="9. Sınıf">9. Sınıf</option>
                      <option value="10. Sınıf">10. Sınıf</option>
                      <option value="11. Sınıf">11. Sınıf</option>
                      <option value="12. Sınıf">12. Sınıf (YKS)</option>
                      <option value="Mezun">Mezun</option>
                      <option value="Yetişkin">Üniversite / Yetişkin</option>
                    </select>
                  </div>
                </div>

                {/* 4. Hedef Alan */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Öncelikli Hedef
                  </label>
                  <select
                    value={formData.programInterest}
                    onChange={(e) => setFormData({ ...formData, programInterest: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#F15A24] focus:ring-1 focus:ring-[#F15A24] outline-none transition-all"
                  >
                    <option value="LGS Hazırlık (Paragraf & Süre)">LGS Hazırlık (Paragraf & Süre)</option>
                    <option value="YKS / TYT Hazırlık (Süre Kazanma)">YKS / TYT Hazırlık (Süre Kazanma)</option>
                    <option value="Okul Derslerine Destek & Kitap Okuma">Okul Derslerine Destek & Kitap Okuma</option>
                    <option value="Odaklanma ve Dikkat Gelişimi">Odaklanma ve Dikkat Gelişimi</option>
                    <option value="Genel Hızlı Okuma">Genel Hızlı Okuma</option>
                  </select>
                </div>

                {/* 5. Not / Mesaj */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Notunuz veya Sorunuz (Opsiyonel)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Öğrencinin okuma durumu, deneme sınavı sonuçları veya sormak istedikleriniz..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#F15A24] focus:ring-1 focus:ring-[#F15A24] outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit Butonu */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#F15A24] hover:bg-[#DE4B16] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>İletiliyor...</span>
                    ) : (
                      <>
                        <span>Bilgi ve Ölçüm Talebini Gönder</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-center text-slate-400 font-normal">
                  Bilgileriniz yalnızca eğitim danışmanlığı ve seviye tespiti amacıyla kullanılır.
                </p>

              </form>
            )}

          </div>

        </div>
      </section>


      {/* ========================================================
          7. SADE KAPANIŞ
      ======================================================== */}
      <section className="py-12 bg-white text-center">
        <div className="max-w-xl mx-auto px-4 space-y-3">
          <div className="flex items-center justify-center gap-2.5">
            <span className="flex w-9 items-center justify-center">
              <Logo className="max-h-5" />
            </span>
            <span className="text-slate-300 text-sm">×</span>
            <img src="/fixoku-original-logo.webp" alt="Fixoku Akademi logosu"
              className="h-10 w-auto object-contain" width="249" height="149" loading="lazy" />
          </div>
          <p className="text-xs text-slate-500 font-normal">
            Eğitsel İşler Akademisi güvencesiyle Fixoku Hızlı Okuma & Anlama Programı.
          </p>
        </div>
      </section>

    </div>
  );
};

export default FixokuPage;
