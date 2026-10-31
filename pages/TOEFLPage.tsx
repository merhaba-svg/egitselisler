import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Globe, BookOpen, ChevronDown, CheckCircle2, 
  ExternalLink, Calendar, GraduationCap, ArrowRight, Info, Check, Monitor, Sparkles 
} from 'lucide-react';
import InternationalProgramsNav from '../components/InternationalProgramsNav';
import InternationalExamApplicationSection from '../components/InternationalExamApplicationSection';

export const TOEFLPage: React.FC = () => {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'what-is-toefl': true,
    'faq-1': false,
    'faq-2': false
  });

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // 4 Temel Beceri Bölümü
  const toeflSections = [
    {
      title: 'Reading (Okuma)',
      details: '2 Akademik Metin • 20 Soru • 35 Dakika',
      desc: 'Üniversite ders kitapları düzeyinde iki pasaj üzerinden ana fikir, detay, kelime bilgisi ve çıkarım yapma yeteneği ölçülür.',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900',
      badge: 'Okuma Becerisi'
    },
    {
      title: 'Listening (Dinleme)',
      details: 'Ders Anlatımları & Konuşmalar • 28 Soru • 36 Dakika',
      desc: 'Akademik ders anlatımları ve kampüs diyaloglarını dinleyerek not alma, konuşmacının niyetini ve ana fikri anlama yeteneği.',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
      badge: 'Dinleme Becerisi'
    },
    {
      title: 'Speaking (Konuşma)',
      details: '4 Görev • 16 Dakika (Mikrofon ile)',
      desc: '1 bağımsız konu ve 3 entegre görev (metin okuyup/dinleyip konuşma). Yapay zekâ ve insan değerlendiricilerin senteziyle puanlanır.',
      color: 'border-amber-200 bg-amber-50/50 text-amber-900',
      badge: 'Konuşma Becerisi'
    },
    {
      title: 'Writing (Yazma)',
      details: '2 Görev • 29 Dakika',
      desc: 'Entegre Yazma Görevi ve Akademik Tartışma için Yazma (Writing for an Academic Discussion) görevleri üzerinden fikir savunma.',
      color: 'border-purple-200 bg-purple-50/50 text-purple-900',
      badge: 'Yazma Becerisi'
    }
  ];

  // Kayıt Adımları
  const toeflSteps = [
    {
      step: '01',
      title: 'ETS Hesabı Oluşturma',
      desc: 'Resmi ets.org/toefl web sitesinde öğrencinin pasaportundaki isim bilgileriyle bireysel ETS hesabı açılır.'
    },
    {
      step: '02',
      title: 'Sınav Türü & Tarih Seçimi',
      desc: 'Test Center (Yetkili sınav merkezi) veya Home Edition formatı seçilir; Türkiye\'deki uygun tarih ve saat belirlenir.'
    },
    {
      step: '03',
      title: 'Kimlik Bilgileri & Fotoğraf',
      desc: 'Geçerli pasaport veya yeni tip T.C. kimlik kartı bilgileri sisteme girilerek kimlik doğrulama adımı tamamlanır.'
    },
    {
      step: '04',
      title: 'Ödeme & Kayıt Onayı',
      desc: 'Sınav harcı kredi kartıyla ödenir, resmi randevu onay belgesi (Appointment Confirmation) e-posta ile iletilir.'
    }
  ];

  return (
    <div className="bg-[#FDFDFD] min-h-screen selection:bg-brand-purple selection:text-white font-sans text-slate-900 pb-24">
      
      {/* 6'LI SEKME MENÜSÜ */}
      <InternationalProgramsNav activeId="toefl" />

      {/* TOP BREADCRUMB */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-purple transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <Link to="/bno" className="hover:text-brand-purple transition-colors">BNO</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">TOEFL iBT (ETS Test of English as a Foreign Language)</span>
          </div>

          <Link
            to="/bno"
            className="inline-flex items-center gap-1.5 text-brand-purple hover:text-brand-orange font-bold transition-colors"
          >
            <span>← BNO Ana Sayfasına Dön</span>
          </Link>
        </div>
      </div>

      {/* HERO BÖLÜMÜ */}
      <section className="relative pt-12 pb-16 bg-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-6">
            
            {/* Rozet */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-amber-700" />
              <span>ETS • TEST OF ENGLISH AS A FOREIGN LANGUAGE</span>
            </div>

            {/* Başlık ve Kısa Tanım */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight">
                TOEFL iBT Rehberi
              </h1>
              <p className="text-lg sm:text-xl font-bold text-amber-950 tracking-tight">
                Kuzey Amerika ve Dünya Üniversiteleri İçin Akademik İngilizce Yeterlilik Sınavı
              </p>
            </div>

            {/* 1. NEDİR? (En fazla 3 cümle) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/50 border border-amber-100 text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-800 block mb-1">
                1. Program Tanımı (Nedir?)
              </span>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                TOEFL iBT (Test of English as a Foreign Language), ETS tarafından sunulan ve üniversite ortamındaki akademik İngilizceyi anlama, analiz etme ve kullanma becerilerini ölçen bilgisayar tabanlı global bir sınavdır. Reading, Listening, Speaking ve Writing olmak üzere 4 temel beceriyi ölçer. 21 Ocak 2026'dan itibaren 1–6 puan ölçeği kullanılmaktadır ve kayıtlar doğrudan ETS üzerinden yapılır.
              </p>
            </div>

            {/* Hızlı Metrikler */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Süre</span>
                <span className="text-sm font-black text-slate-900">Yaklaşık 2 Saat (Yeni Format)</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Puanlama</span>
                <span className="text-sm font-black text-amber-900">1 – 6 Puan Ölçeği (2026)</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Geçerlilik</span>
                <span className="text-sm font-black text-purple-900">2 Yıl Geçerli</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Kayıt Yeri</span>
                <span className="text-sm font-black text-brand-orange">ets.org/toefl</span>
              </div>
            </div>

            {/* CTA Butonları */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#akademik-hazirlik-formu"
                className="px-6 py-3.5 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-brand-purple/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Akademik Hazırlık Planımı Oluştur</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://www.ets.org/toefl"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-2"
              >
                <span>Resmî ETS Portalı</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* DETAYLI BÖLÜMLER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">

        {/* 2. KİMLER İÇİN UYGUNDUR? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-amber-800 font-black text-xs uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            <span>Öğrenci Profili</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            2. Kimler TOEFL iBT Sınavına Girmeli?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-amber-700">🇺🇸 🇨🇦</span>
              <h3 className="font-black text-slate-900 text-base">Kuzey Amerika Üniversiteleri</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                ABD ve Kanada'daki lisans ve yüksek lisans programlarının neredeyse %100'ü tarafından tercih edilen birincil akademik İngilizce ölçütüdür.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-amber-700">💻</span>
              <h3 className="font-black text-slate-900 text-base">Bilgisayarla İletişime Yatkın Olanlar</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Birebir mülakat yerine mikrofon ve kulaklıkla konuşmayı tercih eden, klavyeyle hızlı kompozisyon yazabilen adaylar için idealdir.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-amber-700">🌐</span>
              <h3 className="font-black text-slate-900 text-base">Global Kabul & Muafiyet</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Avrupa, Asya ve Türkiye'deki İngilizce eğitim veren seçkin üniversitelerde hazırlık sınıfı muafiyeti arayan öğrenciler.
              </p>
            </div>
          </div>
        </section>

        {/* 3. SINAV İÇERİĞİ (4 BECERİ) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-8">
          <div className="flex items-center gap-2 text-amber-800 font-black text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Sınav Becerileri ve Formatı</span>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              3. TOEFL iBT Sınav İçeriği ve Bölümleri
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Sınav toplamda yaklaşık 2 saat sürmektedir ve tüm bölümler tek bir oturumda bilgisayar başında tamamlanır.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {toeflSections.map((sec) => (
              <div key={sec.title} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 uppercase">
                    {sec.badge}
                  </span>
                </div>
                <h3 className="font-black text-slate-900 text-base">{sec.title}</h3>
                <span className="text-[11px] font-bold text-amber-950 block">{sec.details}</span>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. NE ZAMAN BAŞLANMALI? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-brand-orange font-black text-xs uppercase tracking-wider">
            <Calendar className="w-4 h-4" />
            <span>Önerilen Hazırlık Dönemi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            4. TOEFL Hazırlığına Ne Zaman Başlanmalı?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900">Sınavdan 6 – 12 Ay Önce</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                İngilizce dinleme ve not alma tekniklerini oturtmak, mikrofona akıcı konuşma pratiği yapmak ve entegre akademik yazım şablonlarını kavramak için önerilen süredir.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900">11. Sınıf Sonu veya 12. Sınıf Başı</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                TOEFL iBT skorları 2 yıl geçerlidir. Erken başvuru (Early Action / Early Decision) takvimlerine yetişebilmek için puanın en geç 12. sınıfın Ekim/Kasım aylarında alınmış olması önerilir.
              </p>
            </div>
          </div>
        </section>

        {/* 5. NASIL KAYIT OLUNUR? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-emerald-700 font-black text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>ETS Kayıt Adımları</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            5. TOEFL iBT Sınavına Nasıl Kayıt Olunur?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {toeflSteps.map((st) => (
              <div key={st.step} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-lg font-black text-amber-700">{st.step}</span>
                <h4 className="font-black text-slate-900 text-sm">{st.title}</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. PUANLAMA / DEĞERLENDİRME */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-purple-700 font-black text-xs uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Değerlendirme Sistemi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            6. TOEFL iBT Puanlama ve Değerlendirme Sistemi
          </h2>
          <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-4">
            <div className="p-4 rounded-xl bg-white border border-amber-200 space-y-1">
              <span className="text-[10px] font-black text-brand-orange uppercase block">
                Önemli Güncel Bilgilendirme
              </span>
              <p className="text-sm font-black text-slate-900">
                21 Ocak 2026'dan itibaren 1–6 puan ölçeği kullanılmaktadır.
              </p>
              <p className="text-xs text-slate-600 font-medium">
                Yeni ölçek sistemi, adayların akademik dil yetkinlik düzeylerini daha şeffaf, standartlaştırılmış ve küresel çerçeveye (CEFR) doğrudan hizalı biçimde belgelendirmektedir.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl bg-white border border-amber-100 text-center">
                <span className="text-xl font-black text-emerald-700 block">5.5 – 6.0</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Uzman / İleri Düzey</span>
                <span className="text-[10px] text-slate-400">Ivy League & Top 20</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-amber-100 text-center">
                <span className="text-xl font-black text-blue-700 block">4.5 – 5.0</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Yetkin Akademik Seviye</span>
                <span className="text-[10px] text-slate-400">Genel Lisans Kabulü</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-amber-100 text-center">
                <span className="text-xl font-black text-amber-700 block">3.5 – 4.0</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Orta Üstü Yeterlilik</span>
                <span className="text-[10px] text-slate-400">Şartlı Kabul / Destek</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-amber-100 text-center">
                <span className="text-xl font-black text-slate-600 block">1.0 – 3.0</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Geliştirilmekte</span>
                <span className="text-[10px] text-slate-400">Yoğun Dil Hazırlığı</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              * MyBest® Scores özelliği sayesinde son iki yıl içinde girdiğiniz tüm TOEFL sınavlarındaki en yüksek alt bölüm puanlarınız birleştirilebilir.
            </p>
          </div>
        </section>

        {/* 7. ÜNİVERSİTE BAŞVURULARINDAKİ ÖNEMİ */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            <span>Kabul ve Tanınırlık</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            7. TOEFL'ın Üniversite Başvurularındaki Önemi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">160'tan Fazla Ülkede 12.500+ Kurum Kabulü</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Dünyanın en prestijli üniversiteleri tarafından güvenilirlikle kabul edilir; adayların dersleri takip etme ve akademik tartışmalara katılma becerisini belgeler.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Hazırlık Muafiyeti ve Doğrudan Başlangıç</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Yurt dışı ve Türkiye üniversitelerinde zorunlu İngilizce hazırlık sınıfını geçerek doğrudan bölüme başlama imkânı sunar.
              </p>
            </div>
          </div>
        </section>

        {/* 8. RESMÎ KURUM BAĞLANTISI */}
        <section className="p-6 rounded-2xl bg-slate-100 border border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">8. Resmî Kaynak</span>
            <h4 className="font-black text-slate-900 text-sm">Educational Testing Service (ETS) – TOEFL iBT</h4>
            <p className="text-xs text-slate-600 font-medium">Sınav merkezleri, resmi hazırlık materyalleri ve randevu oluşturma.</p>
          </div>
          <a
            href="https://www.ets.org/toefl"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-slate-900 text-white font-black text-xs uppercase tracking-wider hover:bg-black transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>ets.org/toefl</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        {/* SSS ACCORDION */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-4">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">
            TOEFL iBT Hakkında Merak Edilenler
          </h3>
          <div className="space-y-3">
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleAccordion('faq-1')}
                className="w-full p-4 text-left font-black text-xs text-slate-900 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>IELTS mi yoksa TOEFL mı seçmeliyim?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions['faq-1'] ? 'rotate-180' : ''}`} />
              </button>
              {openAccordions['faq-1'] && (
                <div className="p-4 text-xs text-slate-600 bg-white font-medium border-t border-slate-100 leading-relaxed">
                  Her iki sınav da dünya üniversitelerinin büyük çoğunluğunda eşdeğer kabul edilir. ABD ve Kanada odaklı öğrenciler çoğunlukla TOEFL'ı; İngiltere, Avrupa ve Avustralya odaklı öğrenciler ise IELTS'i tercih eder. Ayrıca konuşma bölümünü insanla mı yoksa bilgisayarla mı yapmaktan rahat olduğunuz da kritik bir tercih kriteridir. BNO programımızda deneme sonuçlarınıza göre en yüksek skoru alabileceğiniz sınavı birlikte seçiyoruz.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. BNO YÖNLENDİRME ALANI & BAŞVURU FORMU & KURUMSAL SINIRLAR */}
        <InternationalExamApplicationSection
          programName="TOEFL iBT"
          programKey="toefl"
          officialAgency="Educational Testing Service (ETS)"
        />

      </div>

    </div>
  );
};

export default TOEFLPage;
