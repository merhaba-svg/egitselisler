import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Globe, BookOpen, ChevronDown, CheckCircle2, 
  ExternalLink, Calendar, GraduationCap, ArrowRight, Info, Check, Laptop 
} from 'lucide-react';
import InternationalProgramsNav from '../components/InternationalProgramsNav';
import InternationalExamApplicationSection from '../components/InternationalExamApplicationSection';

export const SATExamPage: React.FC = () => {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'what-is-sat': true,
    'faq-1': false,
    'faq-2': false
  });

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // SAT Bölümleri
  const satSections = [
    {
      title: 'Reading and Writing (Okuma ve Yazma)',
      subtitle: '2 Modül • 64 Dakika • 54 Soru',
      desc: 'Kısa akademik metinler üzerinden kelime dağarcığı, bağlamdan anlam çıkarma, mantıksal argüman analizi ve standart İngilizce dilbilgisi kuralları ölçülür.',
      badge: '200 – 800 Puan',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900'
    },
    {
      title: 'Math (Matematik)',
      subtitle: '2 Modül • 70 Dakika • 44 Soru',
      desc: 'Cebir, ileri matematik, problem çözme & veri analizi ve geometri/trigonometri. Tüm matematik bölümünde dahili Desmos grafik hesap makinesi serbesttir.',
      badge: '200 – 800 Puan',
      color: 'border-purple-200 bg-purple-50/50 text-purple-900'
    }
  ];

  // Kayıt Adımları
  const satSteps = [
    {
      step: '01',
      title: 'College Board Hesabı',
      desc: 'Öğrencinin resmi kimlik bilgileriyle collegeboard.org üzerinde bireysel hesap oluşturulur.'
    },
    {
      step: '02',
      title: 'Sınav Tarihi & Merkez Seçimi',
      desc: 'Türkiye genelindeki yetkili Digital SAT sınav merkezlerinden (İstanbul, Ankara, İzmir vb.) uygun tarih ve okul seçilir.'
    },
    {
      step: '03',
      title: 'Fotoğraf Yükleme & Ödeme',
      desc: 'Sınav güvenlik kurallarına uygun vesikalık fotoğraf yüklenir ve uluslararası sınav harcı kredi kartıyla ödenir.'
    },
    {
      step: '04',
      title: 'Bluebook Uygulaması & Sınav Giriş Belgesi',
      desc: 'College Board\'un resmi Bluebook sınav uygulaması kişisel dizüstü bilgisayara veya tablete indirilerek sınav giriş belgesi (Admission Ticket) alınır.'
    }
  ];

  return (
    <div className="bg-[#FDFDFD] min-h-screen selection:bg-brand-purple selection:text-white font-sans text-slate-900 pb-24">
      
      {/* 6'LI SEKME MENÜSÜ */}
      <InternationalProgramsNav activeId="sat" />

      {/* TOP BREADCRUMB */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-purple transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <Link to="/bno" className="hover:text-brand-purple transition-colors">BNO</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">SAT (Digital SAT – College Board)</span>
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-900 border border-indigo-200 text-[11px] font-black uppercase tracking-wider">
              <Laptop className="w-3.5 h-3.5 text-indigo-700" />
              <span>COLLEGE BOARD • DIGITAL SAT</span>
            </div>

            {/* Başlık ve Kısa Tanım */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight">
                SAT (Digital SAT) Rehberi
              </h1>
              <p className="text-lg sm:text-xl font-bold text-indigo-950 tracking-tight">
                Global Üniversite Başvuruları İçin Standartlaştırılmış Dijital Yeterlilik Sınavı
              </p>
            </div>

            {/* 1. NEDİR? (En fazla 3 cümle) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-700 block mb-1">
                1. Program Tanımı (Nedir?)
              </span>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                SAT (Scholastic Aptitude Test), College Board tarafından sunulan ve üniversiteye hazırlık ile analitik düşünme yeteneğini ölçen standartlaştırılmış dijital bir sınavdır. Reading and Writing ile Math olmak üzere iki bölümden oluşur. Toplam puan 400–1600 arasındadır ve dünya genelindeki üniversiteler tarafından lisans kabulü ve burs kararlarında kullanılır.
              </p>
            </div>

            {/* Hızlı Metrikler */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Format</span>
                <span className="text-sm font-black text-slate-900">Tamamen Dijital (Bluebook)</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Süre</span>
                <span className="text-sm font-black text-indigo-800">2 Saat 14 Dakika</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Puanlama</span>
                <span className="text-sm font-black text-purple-900">400 – 1600 Puan</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Kayıt Yeri</span>
                <span className="text-sm font-black text-brand-orange">collegeboard.org</span>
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
                href="https://satsuite.collegeboard.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-2"
              >
                <span>Resmî SAT Suite Portalı</span>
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
          <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
            <span>Öğrenci Profili</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            2. Kimler SAT Sınavına Girmeli?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-indigo-600">🏛️</span>
              <h3 className="font-black text-slate-900 text-base">ABD & Kanada Üniversiteleri</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Kuzey Amerika lisans programlarına başvuracak ve rekabetçi akademik profiliyle yüksek burs imkânı kazanmak isteyen öğrenciler.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-indigo-600">🌍</span>
              <h3 className="font-black text-slate-900 text-base">Avrupa & Türkiye Vakıf Üniversiteleri</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                İtalya (Bocconi), Hollanda ve Türkiye'deki seçkin vakıf üniversitelerinin (Koç, Sabancı vb.) uluslararası kabul veya muafiyet kontenjanlarını hedefleyenler.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-indigo-600">📊</span>
              <h3 className="font-black text-slate-900 text-base">Analitik Yeteneğini Kanıtlamak İsteyenler</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Lise not ortalamasını uluslararası düzeyde standartlaştırılmış bir sınavla desteklemek ve global akademik hazırlığını kanıtlamak isteyen lise öğrencileri.
              </p>
            </div>
          </div>
        </section>

        {/* 3. SINAV İÇERİĞİ (2 BÖLÜM) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-8">
          <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Sınav Yapısı ve Modülleri</span>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              3. SAT Sınav İçeriği ve Bölümleri
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Digital SAT, çok aşamalı adaptif (multistage adaptive) bir yapıya sahiptir. 1. modüldeki performansınız 2. modülün zorluk seviyesini belirler.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {satSections.map((sec) => (
              <div key={sec.title} className="p-6 rounded-3xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 uppercase">
                    {sec.badge}
                  </span>
                </div>
                <h3 className="font-black text-slate-900 text-lg">{sec.title}</h3>
                <span className="text-xs font-bold text-indigo-900 block">{sec.subtitle}</span>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>

          {/* Sınav Özellikleri Kutusu */}
          <div className="p-5 rounded-2xl bg-indigo-50/40 border border-indigo-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <span className="text-[10px] font-black text-indigo-600 uppercase block mb-1">Hesap Makinesi</span>
              <p className="text-xs text-slate-700 font-medium">Tüm Matematik bölümünde entegre Desmos grafik hesap makinesi serbesttir.</p>
            </div>
            <div>
              <span className="text-[10px] font-black text-indigo-600 uppercase block mb-1">Soru Sayısı & Süre</span>
              <p className="text-xs text-slate-700 font-medium">Toplam 98 soru, 2 saat 14 dakika. Her soru başına ayrılan süre eski formata göre %30 daha fazladır.</p>
            </div>
            <div>
              <span className="text-[10px] font-black text-indigo-600 uppercase block mb-1">Yanlışlar Doğruyu Götürmez</span>
              <p className="text-xs text-slate-700 font-medium">Boş bırakmak yerine tüm soruları yanıtlamak öğrencinin avantajınadır.</p>
            </div>
          </div>
        </section>

        {/* 4. NE ZAMAN BAŞLANMALI? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-brand-orange font-black text-xs uppercase tracking-wider">
            <Calendar className="w-4 h-4" />
            <span>Önerilen Hazırlık Takvimi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            4. SAT Hazırlığına Ne Zaman Başlanmalı?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-indigo-900">10. Sınıf Sonu & 11. Sınıf Başı</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Kelime dağarcığını zenginleştirmek, matematik kavramlarını İngilizce terminolojiyle pekiştirmek ve ilk resmi deneme sınavlarıyla taban puanı görmek için en verimli başlangıç dönemidir.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-indigo-900">11. Sınıf Bahar (Mart/Mayıs) & 12. Sınıf Güz (Ekim)</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Öğrenciler genellikle 11. sınıfın baharında ilk resmi sınava girer. Gerekirse puanı yükseltmek (superscore avantajı için) 12. sınıfın başında ikinci kez sınava girilir.
              </p>
            </div>
          </div>
        </section>

        {/* 5. NASIL KAYIT OLUNUR? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-emerald-700 font-black text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Kayıt Adımları</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            5. Digital SAT Sınavına Nasıl Kayıt Olunur?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {satSteps.map((st) => (
              <div key={st.step} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-lg font-black text-indigo-700">{st.step}</span>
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
            <span>Puanlama Skalası</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            6. SAT Puanlama ve Değerlendirme Sistemi
          </h2>
          <div className="p-6 rounded-2xl bg-indigo-50/60 border border-indigo-200/80 space-y-4">
            <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
              SAT toplam <strong>400 – 1600 puan</strong> arasında değerlendirilir:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white border border-indigo-100">
                <span className="text-[10px] font-black text-indigo-600 uppercase block">Reading & Writing</span>
                <span className="text-lg font-black text-slate-900">200 – 800 Puan</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Metin analizi ve dilbilgisi</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-indigo-100">
                <span className="text-[10px] font-black text-indigo-600 uppercase block">Math</span>
                <span className="text-lg font-black text-slate-900">200 – 800 Puan</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Cebir, ileri geometri ve veri</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-indigo-100">
                <span className="text-[10px] font-black text-indigo-600 uppercase block">Hedef Puanlar</span>
                <span className="text-lg font-black text-slate-900">1450+ Puan</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Ivy League ve üst düzey burslar</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              * Superscore: Çoğu üniversite farklı tarihlerde girdiğiniz sınavlardaki en yüksek Reading & Writing ve Math puanlarınızı birleştirerek değerlendirir.
            </p>
          </div>
        </section>

        {/* 7. ÜNİVERSİTE BAŞVURULARINDAKİ ÖNEMİ */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            <span>Kabul ve Burslar</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            7. SAT Puanının Üniversite Başvurularındaki Önemi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Akademik Başarı Bursları (Merit Scholarships)</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Özellikle ABD üniversitelerinde 1400 ve üzeri SAT skorları, öğrencilere yıllık on binlerce dolarlık akademik başarı bursunun kapısını açar.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Objektif Global Kriter</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Farklı lise müfredatlarından gelen adayları aynı tarafsız cetvelle değerlendiren uluslararası bir referans noktasıdır.
              </p>
            </div>
          </div>
        </section>

        {/* 8. RESMÎ KURUM BAĞLANTISI */}
        <section className="p-6 rounded-2xl bg-slate-100 border border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">8. Resmî Kaynak</span>
            <h4 className="font-black text-slate-900 text-sm">College Board – Digital SAT Suite</h4>
            <p className="text-xs text-slate-600 font-medium">Sınav tarihleri, Bluebook uygulaması ve resmi deneme sınavları.</p>
          </div>
          <a
            href="https://satsuite.collegeboard.org"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-slate-900 text-white font-black text-xs uppercase tracking-wider hover:bg-black transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>satsuite.collegeboard.org</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        {/* SSS ACCORDION */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-4">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">
            Digital SAT Hakkında Merak Edilenler
          </h3>
          <div className="space-y-3">
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleAccordion('faq-1')}
                className="w-full p-4 text-left font-black text-xs text-slate-900 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>Sınava kendi bilgisayarımla mı gireceğim?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions['faq-1'] ? 'rotate-180' : ''}`} />
              </button>
              {openAccordions['faq-1'] && (
                <div className="p-4 text-xs text-slate-600 bg-white font-medium border-t border-slate-100 leading-relaxed">
                  Evet, öğrenciler kişisel dizüstü bilgisayarlarına (Windows, Mac) veya iPad'lerine resmi Bluebook uygulamasını indirerek sınava sınav merkezinde girerler. Cihazı olmayan öğrenciler sınavdan en az 30 gün önce College Board'dan cihaz talep edebilir.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. BNO YÖNLENDİRME ALANI & BAŞVURU FORMU & KURUMSAL SINIRLAR */}
        <InternationalExamApplicationSection
          programName="SAT"
          programKey="sat"
          officialAgency="College Board"
        />

      </div>

    </div>
  );
};

export default SATExamPage;
