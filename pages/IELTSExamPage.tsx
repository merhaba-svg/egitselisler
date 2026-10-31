import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Globe, BookOpen, ChevronDown, CheckCircle2, 
  ExternalLink, Calendar, GraduationCap, ArrowRight, Info, Check, Headphones, MessageSquare 
} from 'lucide-react';
import InternationalProgramsNav from '../components/InternationalProgramsNav';
import InternationalExamApplicationSection from '../components/InternationalExamApplicationSection';

export const IELTSExamPage: React.FC = () => {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'what-is-ielts': true,
    'faq-1': false,
    'faq-2': false
  });

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // 4 Temel Bölüm
  const ieltsSections = [
    {
      title: 'Listening (Dinleme)',
      time: '4 Bölüm • ~30 Dakika • 40 Soru',
      desc: 'Günlük konuşmalar, üniversite rehberlik görüşmeleri ve akademik ders anlatımları üzerinden ana fikir ve detay yakalama becerisi.',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900',
      badge: 'Bant 0 – 9'
    },
    {
      title: 'Reading (Akademik Okuma)',
      time: '3 Uzun Akademik Metin • 60 Dakika • 40 Soru',
      desc: 'Bilimsel dergiler, makaleler ve kitaplardan alınan metinlerde tarama (skimming/scanning), argüman ve yazar tutumu tahlili.',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
      badge: 'Bant 0 – 9'
    },
    {
      title: 'Writing (Akademik Yazma)',
      time: '2 Görev (Task 1 & Task 2) • 60 Dakika',
      desc: 'Task 1: Grafik, tablo veya şemayı en az 150 kelimeyle raporlama. Task 2: Bir probleme veya fikre ilişkin en az 250 kelimelik akademik kompozisyon.',
      color: 'border-amber-200 bg-amber-50/50 text-amber-900',
      badge: 'Bant 0 – 9'
    },
    {
      title: 'Speaking (Birebir Konuşma)',
      time: '3 Aşama • 11 – 14 Dakika',
      desc: 'Sertifikalı IELTS uzmanı ile birebir mülakat. Günlük tanışma, verilen bir konu üzerine 2 dakika kesintisiz konuşma ve derinlemesine tartışma.',
      color: 'border-purple-200 bg-purple-50/50 text-purple-900',
      badge: 'Bant 0 – 9'
    }
  ];

  // Kayıt Adımları
  const ieltsSteps = [
    {
      step: '01',
      title: 'Modül Seçimi (IELTS Academic)',
      desc: 'Üniversite lisans ve yüksek lisans başvuruları için IELTS Academic modülü seçilir.'
    },
    {
      step: '02',
      title: 'Sınav Formatı (Bilgisayar vs. Kağıt)',
      desc: 'IELTS on Computer (sonuçlar 1–5 günde çıkar) veya geleneksel Paper-based seçeneklerinden biri tercih edilir.'
    },
    {
      step: '03',
      title: 'Yetkili Kurum Üzerinden Kayıt',
      desc: 'British Council veya IDP Türkiye portalları üzerinden şehir, sınav merkezi, gün ve konuşma sınavı saati seçilir.'
    },
    {
      step: '04',
      title: 'Kimlik Doğrulama & Ödeme',
      desc: 'Pasaport veya T.C. kimlik kartı bilgileri yüklenerek resmi sınav harcı ödenir ve onay belgesi e-postayla alınır.'
    }
  ];

  return (
    <div className="bg-[#FDFDFD] min-h-screen selection:bg-brand-purple selection:text-white font-sans text-slate-900 pb-24">
      
      {/* 6'LI SEKME MENÜSÜ */}
      <InternationalProgramsNav activeId="ielts" />

      {/* TOP BREADCRUMB */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-purple transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <Link to="/bno" className="hover:text-brand-purple transition-colors">BNO</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">IELTS (International English Language Testing System)</span>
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-900 border border-rose-200 text-[11px] font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-rose-700" />
              <span>BRITISH COUNCIL • IDP • CAMBRIDGE ENGLISH</span>
            </div>

            {/* Başlık ve Kısa Tanım */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight">
                IELTS Rehberi
              </h1>
              <p className="text-lg sm:text-xl font-bold text-rose-950 tracking-tight">
                Dünya Üniversiteleri İçin Uluslararası İngilizce Dil Yeterlilik Standardı
              </p>
            </div>

            {/* 1. NEDİR? (En fazla 3 cümle) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-rose-50/50 border border-rose-100 text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-rose-700 block mb-1">
                1. Program Tanımı (Nedir?)
              </span>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                IELTS (International English Language Testing System), Listening, Reading, Writing ve Speaking olmak üzere 4 temel dil becerisini ölçen dünyanın en yaygın İngilizce yeterlilik sınavıdır. Üniversite başvurularında çoğunlukla akademik hazırlığı belgeleyen IELTS Academic kullanılır. Puanlama 0–9 bant skalasında yapılır ve sonuçlar dünya genelinde 11.500'den fazla kurum tarafından kabul edilir.
              </p>
            </div>

            {/* Hızlı Metrikler */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Modül</span>
                <span className="text-sm font-black text-slate-900">IELTS Academic</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Puanlama</span>
                <span className="text-sm font-black text-rose-800">0 – 9 Bant Aralığı</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Geçerlilik</span>
                <span className="text-sm font-black text-purple-900">2 Yıl Geçerli</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Uygulayıcılar</span>
                <span className="text-sm font-black text-brand-orange">British Council & IDP</span>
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
                href="https://www.ielts.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-2"
              >
                <span>Resmî ielts.org Portalı</span>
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
          <div className="flex items-center gap-2 text-rose-700 font-black text-xs uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-rose-600"></span>
            <span>Öğrenci Profili</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            2. Kimler IELTS Academic Sınavına Girmeli?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-rose-600">🇬🇧 🇪🇺</span>
              <h3 className="font-black text-slate-900 text-base">İngiltere & Avrupa Üniversiteleri</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                İngiltere, İrlanda, Hollanda, İtalya ve Almanya'da İngilizce lisans veya yüksek lisans eğitimi hedefleyen tüm adaylar.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-rose-600">🇨🇦 🇦🇺</span>
              <h3 className="font-black text-slate-900 text-base">Kanada & Avustralya Eğitimi</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Öğrenci vizesi ve üniversite kabul süreçlerinde IELTS Academic puanı birincil kabul ve vize şartlarından biridir.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-rose-600">🎓</span>
              <h3 className="font-black text-slate-900 text-base">Hazırlık Sınıfını Atlamak İsteyenler</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Yurt dışında veya Türkiye'deki prestijli üniversitelerde 1 yıl İngilizce hazırlık okumadan doğrudan 1. sınıfa başlamak isteyen lise mezunları.
              </p>
            </div>
          </div>
        </section>

        {/* 3. SINAV İÇERİĞİ (4 BÖLÜM) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-8">
          <div className="flex items-center gap-2 text-rose-700 font-black text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>4 Temel Beceri</span>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              3. IELTS Sınav İçeriği ve Bölümleri
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Toplam sınav süresi 2 saat 45 dakikadır. Dinleme, Okuma ve Yazma aynı gün art arda yapılır; Konuşma aynı gün veya 1 hafta içinde birebir gerçekleşir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ieltsSections.map((sec) => (
              <div key={sec.title} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 uppercase">
                    {sec.badge}
                  </span>
                </div>
                <h3 className="font-black text-slate-900 text-base">{sec.title}</h3>
                <span className="text-[11px] font-bold text-rose-950 block">{sec.time}</span>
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
            4. IELTS'e Ne Zaman Başlanmalı?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-rose-900">Sınavdan 6 – 9 Ay Önce</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                İngilizce seviyesi en az B2 düzeyinde olan öğrenciler için akademik kelime dağarcığını geliştirmek, Task 1 raporlama şablonlarını öğrenmek ve zaman yönetimini oturtmak için gereken süredir.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-rose-900">11. Sınıf Baharı veya 12. Sınıf Başı</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                IELTS sonuç belgesi 2 yıl geçerlidir. Üniversite başvurularının açıldığı Ekim/Kasım döneminden önce resmi puanı hazır bulundurmak şartlı kabullerin hızla kesinleşmesini sağlar.
              </p>
            </div>
          </div>
        </section>

        {/* 5. NASIL KAYIT OLUNUR? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-emerald-700 font-black text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Kayıt ve Sınav Merkezi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            5. IELTS Sınavına Nasıl Kayıt Olunur?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ieltsSteps.map((st) => (
              <div key={st.step} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-lg font-black text-rose-700">{st.step}</span>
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
            <span>Bant Skalası (0 – 9)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            6. IELTS Puanlama ve Değerlendirme Sistemi
          </h2>
          <div className="p-6 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-4">
            <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
              Her 4 bölüm bağımsız olarak 0–9 arasında puanlanır ve bunların aritmetik ortalamasıyla <strong>Overall Band Score</strong> elde edilir:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl bg-white border border-rose-100 text-center">
                <span className="text-xl font-black text-rose-800 block">7.5 – 9.0</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Çok İleri / Uzman</span>
                <span className="text-[10px] text-slate-400">Oxbridge, Tıp, Hukuk</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-rose-100 text-center">
                <span className="text-xl font-black text-purple-700 block">6.5 – 7.0</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Yetkin Akademik Düzey</span>
                <span className="text-[10px] text-slate-400">Genel Lisans Kabul Barajı</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-rose-100 text-center">
                <span className="text-xl font-black text-blue-700 block">6.0</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Orta Üstü Yeterlilik</span>
                <span className="text-[10px] text-slate-400">Temel Kabul veya Hazırlık</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-rose-100 text-center">
                <span className="text-xl font-black text-slate-600 block">5.5 Altı</span>
                <span className="text-[11px] font-bold text-slate-700 mt-1 block">Geliştirilmeli</span>
                <span className="text-[10px] text-slate-400">Pre-sessional Şartı</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              * Çoğu iyi üniversite hem genel puanın en az 6.5 olmasını hem de hiçbir alt bantın (Listening, Reading, Writing, Speaking) 6.0 altına düşmemesini ister.
            </p>
          </div>
        </section>

        {/* 7. ÜNİVERSİTE BAŞVURULARINDAKİ ÖNEMİ */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            <span>Kabul ve Muafiyet</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            7. IELTS'in Üniversite Başvurularındaki Önemi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Vize ve Resmi Şartların Tamamlanması</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                İngiltere (UKVI) ve diğer ülkelerde öğrenci vizesi alabilmek için onaylı bir dil sınav skoru sunmak kanuni zorunluluktur.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Zaman ve Maliyet Tasarrufu</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Yurt dışında yıllık 10.000–15.000 GBP/EUR tutarındaki dil hazırlık sınıflarını doğrudan atlayarak 1 yıl erken lisans eğitimine başlanmasını sağlar.
              </p>
            </div>
          </div>
        </section>

        {/* 8. RESMÎ KURUM BAĞLANTILARI */}
        <section className="p-6 rounded-2xl bg-slate-100 border border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">8. Resmî Kaynaklar</span>
            <h4 className="font-black text-slate-900 text-sm">IELTS.org, British Council & IDP Turkey</h4>
            <p className="text-xs text-slate-600 font-medium">Sınav tarihleri, ücretler ve Türkiye sınav merkezi lokasyonları.</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://www.ielts.org"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-black text-xs uppercase tracking-wider hover:bg-black transition-colors flex items-center gap-1.5"
            >
              <span>ielts.org</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.britishcouncil.org.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-xs uppercase tracking-wider hover:bg-slate-50 transition-colors flex items-center gap-1.5"
            >
              <span>British Council TR</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* SSS ACCORDION */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-4">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">
            IELTS Hakkında Merak Edilenler
          </h3>
          <div className="space-y-3">
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleAccordion('faq-1')}
                className="w-full p-4 text-left font-black text-xs text-slate-900 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>IELTS on Computer ile Paper-based arasında ne fark vardır?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions['faq-1'] ? 'rotate-180' : ''}`} />
              </button>
              {openAccordions['faq-1'] && (
                <div className="p-4 text-xs text-slate-600 bg-white font-medium border-t border-slate-100 leading-relaxed">
                  İki formatın soru tipleri, zorluk düzeyi ve değerlendirme kriterleri tamamen aynıdır. En büyük fark sonuç açıklanma süresidir: Bilgisayar tabanlı IELTS sonuçları 1–5 gün içinde açıklanırken, kağıt tabanlı sınavın sonuçları 13 gün sonra açıklanır. Ayrıca bilgisayar başında klavye ile yazmak kompozisyon kısmında düzenleme kolaylığı sağlar.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. BNO YÖNLENDİRME ALANI & BAŞVURU FORMU & KURUMSAL SINIRLAR */}
        <InternationalExamApplicationSection
          programName="IELTS"
          programKey="ielts"
          officialAgency="British Council & IDP"
        />

      </div>

    </div>
  );
};

export default IELTSExamPage;
