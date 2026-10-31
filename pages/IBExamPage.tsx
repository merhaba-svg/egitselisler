import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Globe, BookOpen, ChevronDown, CheckCircle2, 
  ExternalLink, Calendar, GraduationCap, ArrowRight, Info, Check, ShieldCheck 
} from 'lucide-react';
import InternationalProgramsNav from '../components/InternationalProgramsNav';
import InternationalExamApplicationSection from '../components/InternationalExamApplicationSection';

export const IBExamPage: React.FC = () => {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'what-is-ib': true,
    'who-should-take': false,
    'hl-vs-sl': false,
    'core-components': false,
    'faq-1': false,
    'faq-2': false
  });

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // 6 Ders Grubu
  const ibGroups = [
    {
      group: 'Grup 1',
      title: 'Dil ve Edebiyat Çalışmaları',
      desc: 'Öğrencinin ana dili (Türkçe A Edebiyat veya Dil ve Edebiyat). Eleştirel metin tahlili ve yazım becerileri.',
      badge: 'Zorunlu',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900'
    },
    {
      group: 'Grup 2',
      title: 'Dil Edinimi (Yabancı Dil)',
      desc: 'İkinci dil yeterliliği (English B HL/SL, Fransızca, Almanca, İspanyolca vb.). Küresel iletişim yetkinliği.',
      badge: 'Zorunlu',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-900'
    },
    {
      group: 'Grup 3',
      title: 'Bireyler ve Toplumlar',
      desc: 'Ekonomi, İşletme Yönetimi, Psikoloji, Tarih, Felsefe, Küresel Politika ve Çevre Sistemleri.',
      badge: 'Sosyal Bilimler',
      color: 'border-amber-200 bg-amber-50/50 text-amber-900'
    },
    {
      group: 'Grup 4',
      title: 'Fen Bilimleri',
      desc: 'Biyoloji, Kimya, Fizik, Bilgisayar Bilimi ve Spor Egzersiz Bilimleri. Deneysel laboratuvar çalışmaları.',
      badge: 'Doğa Bilimleri',
      color: 'border-teal-200 bg-teal-50/50 text-teal-900'
    },
    {
      group: 'Grup 5',
      title: 'Matematik',
      desc: 'Mathematics: Analysis & Approaches (AA) veya Applications & Interpretation (AI) (HL veya SL düzeyinde).',
      badge: 'Sayısal Analiz',
      color: 'border-purple-200 bg-purple-50/50 text-purple-900'
    },
    {
      group: 'Grup 6',
      title: 'Sanat veya Seçmeli Ders',
      desc: 'Görsel Sanatlar, Tiyatro, Müzik veya Grup 1-4 arasından fazladan bir fen, dil ya da sosyal bilim dersi.',
      badge: 'Seçmeli / Sanat',
      color: 'border-rose-200 bg-rose-50/50 text-rose-900'
    }
  ];

  // 3 Çekirdek Bileşen
  const coreComponents = [
    {
      title: 'TOK (Theory of Knowledge)',
      subtitle: 'Bilgi Kuramı',
      desc: 'Öğrencilerin bilginin doğasını, doğruluğunu ve farklı disiplinlerde nasıl üretildiğini sorguladığı felsefi düşünme dersidir. 1.600 kelimelik makale ve sergi ile değerlendirilir.',
      badge: '3 Çekirdek Puanı'
    },
    {
      title: 'EE (Extended Essay)',
      subtitle: '4.000 Kelimelik Bitirme Tezi',
      desc: 'Öğrencinin seçtiği bir alanda bağımsız bir araştırma yürüterek yazdığı üniversite düzeyinde akademik araştırma tezidir. Akademik yazım metodolojisini öğretir.',
      badge: 'Araştırma & Tez'
    },
    {
      title: 'CAS (Creativity, Activity, Service)',
      subtitle: 'Yaratıcılık, Etkinlik, Toplumsal Hizmet',
      desc: 'Öğrencinin sanat, spor ve sosyal sorumluluk projeleriyle 150 saatlik toplumsal katkı ve kişisel gelişim deneyimi gerçekleştirmesidir. Puanlanmaz ancak diploma için zorunludur.',
      badge: 'Sosyal Sorumluluk'
    }
  ];

  // Kayıt Adımları
  const ibSteps = [
    {
      step: '01',
      title: 'Yetkili IB World School Seçimi',
      desc: 'IB Diploma Programı bağımsız olarak dışarıdan alınamaz; öğrencinin yetkili bir IB Dünya Okuluna kayıtlı olması gerekir.'
    },
    {
      step: '02',
      title: 'Ders ve Düzey Seçimi (HL & SL)',
      desc: 'Üniversite hedefi ve güçlü alanlara göre en az 3 Yüksek Seviye (HL) ve 3 Standart Seviye (SL) dersi kararlaştırılır.'
    },
    {
      step: '03',
      title: 'IB Koordinatörü ile Kayıt',
      desc: 'Okulun IB Koordinatörü öğrenciyi resmi IBO (International Baccalaureate Organization) sistemine kaydeder.'
    },
    {
      step: '04',
      title: 'İki Yıllık Akademik Süreç & Bitirme Sınavları',
      desc: '11 ve 12. sınıflarda iç değerlendirmeler (IA), bitirme tezi (EE) ve Mayıs ayındaki merkezi yazılı sınavlar tamamlanır.'
    }
  ];

  return (
    <div className="bg-[#FDFDFD] min-h-screen selection:bg-brand-purple selection:text-white font-sans text-slate-900 pb-24">
      
      {/* 6'LI SEKME MENÜSÜ */}
      <InternationalProgramsNav activeId="ib" />

      {/* TOP BREADCRUMB */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-purple transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <Link to="/bno" className="hover:text-brand-purple transition-colors">BNO</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">IB – International Baccalaureate (DP)</span>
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-900 border border-blue-200 text-[11px] font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-blue-700" />
              <span>IBO • INTERNATIONAL BACCALAUREATE DIPLOMA PROGRAMME</span>
            </div>

            {/* Başlık ve Kısa Tanım */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight">
                IB – International Baccalaureate
              </h1>
              <p className="text-lg sm:text-xl font-bold text-blue-900 tracking-tight">
                Dünya Çapında Tanınan 2 Yıllık Prestijli Uluslararası Lise Diploması
              </p>
            </div>

            {/* 1. NEDİR? (En fazla 3 cümle) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-blue-50/50 border border-blue-100 text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-700 block mb-1">
                1. Program Tanımı (Nedir?)
              </span>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                International Baccalaureate (IB) Diploma Programı, 16–19 yaş arası öğrenciler için tasarlanmış iki yıllık uluslararası bir lise bitirme ve diploma programıdır. Altı ders grubu ile TOK, Extended Essay ve CAS bileşenlerini bütünleştiren çok yönlü bir akademik müfredat sunar. Dünya genelindeki en seçkin üniversiteler tarafından akademik derinliğin ve eleştirel düşünmenin altın standardı kabul edilir.
              </p>
            </div>

            {/* Hızlı Metrikler */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Yaş Grubu</span>
                <span className="text-sm font-black text-slate-900">16 – 19 Yaş (11-12. Sınıf)</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Süre</span>
                <span className="text-sm font-black text-blue-800">2 Yıllık Program</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Puanlama</span>
                <span className="text-sm font-black text-purple-900">Toplam 45 Puan</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Kayıt Türü</span>
                <span className="text-sm font-black text-brand-orange">Yetkili IB World School</span>
              </div>
            </div>

            {/* Eylemler */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#akademik-hazirlik-formu"
                className="px-6 py-3.5 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-brand-purple/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Akademik Hazırlık Planımı Oluştur</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://www.ibo.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-2"
              >
                <span>Resmî IBO Portalı</span>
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
          <div className="flex items-center gap-2 text-brand-purple font-black text-xs uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
            <span>Öğrenci Profili</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            2. Kimler IB Diploma Programı Almalı?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-black text-sm">
                01
              </div>
              <h3 className="font-black text-slate-900 text-base">Global Üniversite Hedefleyenler</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                İngiltere (Oxbridge, Russell Group), ABD (Ivy League), Avrupa ve Kanada'nın en seçkin üniversitelerine doğrudan lisans başvurusu yapmayı planlayan öğrenciler.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-black text-sm">
                02
              </div>
              <h3 className="font-black text-slate-900 text-base">Akademik Disiplini ve Okuma Alışkanlığı Olanlar</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Yalnızca test çözmeye değil; derin okuma yapmaya, araştırma raporu yazmaya, laboratuvar deneyleri kurgulamaya ve eleştirel tartışmaya açık öğrenciler.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-sm">
                03
              </div>
              <h3 className="font-black text-slate-900 text-base">Çok Yönlü Gelişime Açık Olanlar</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Derslerin yanı sıra sanat, spor, yaratıcılık ve sosyal sorumluluk (CAS) projeleriyle toplumsal farkındalık geliştirmek isteyen 16–19 yaş lise adayları.
              </p>
            </div>
          </div>
        </section>

        {/* 3. DERSLER VE İÇERİK (6 DERS GRUBU + 3 ÇEKİRDEK BİLEŞEN) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-8">
          <div className="flex items-center gap-2 text-blue-700 font-black text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Müfredat ve Ders Grupları</span>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              3. IB Dersleri ve Sınav İçeriği
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              IB öğrencisi 6 ders grubunun her birinden bir ders seçer; en az 3 dersi Yüksek Seviye (HL), geri kalanları Standart Seviye (SL) olarak alır.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ibGroups.map((g) => (
              <div key={g.group} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">{g.group}</span>
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">{g.badge}</span>
                </div>
                <h3 className="font-black text-slate-900 text-sm">{g.title}</h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>

          {/* 3 Çekirdek Bileşen */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-brand-purple">
                IB Çekirdek Bileşenleri (The Core)
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {coreComponents.map((c) => (
                <div key={c.title} className="p-5 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-purple-200/80 text-purple-900 uppercase">
                      {c.badge}
                    </span>
                  </div>
                  <h4 className="font-black text-purple-950 text-sm">{c.title}</h4>
                  <span className="text-[11px] font-bold text-brand-purple block">{c.subtitle}</span>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. NE ZAMAN BAŞLANMALI? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-brand-orange font-black text-xs uppercase tracking-wider">
            <Calendar className="w-4 h-4" />
            <span>Zamanlama ve Hazırlık Dönemi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            4. IB Hazırlığına Ne Zaman Başlanmalı?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900">9. ve 10. Sınıf (Pre-IB Dönemi)</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                İngilizce akademik okuma-yazma altyapısını güçlendirmek, matematik temelini sağlamlaştırmak ve öğrencinin hangi alanda uzmanlaşacağını (Fen, Sosyal veya Matematik) keşfetmek için ideal dönemdir.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-blue-900">11. ve 12. Sınıf (IB DP Yılları)</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Resmi diploma programı 11. sınıfta (Year 1) başlar. 11. sınıf boyunca IA (İç Değerlendirme) çalışmaları ve Extended Essay taslağı oluşturulur. 12. sınıfın Mayıs ayında IBO merkezi bitirme sınavlarına girilir.
              </p>
            </div>
          </div>
        </section>

        {/* 5. NASIL KAYIT OLUNUR? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-emerald-700 font-black text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Kayıt Süreci</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            5. IB Programına Nasıl Kayıt Olunur?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ibSteps.map((st) => (
              <div key={st.step} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-lg font-black text-blue-700">{st.step}</span>
                <h4 className="font-black text-slate-900 text-sm">{st.title}</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. PUANLAMA VE DEĞERLENDİRME */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-purple-700 font-black text-xs uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Değerlendirme Sistemi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            6. IB Puanlama ve Değerlendirme Sistemi
          </h2>
          <div className="p-6 rounded-2xl bg-purple-50/60 border border-purple-200/80 space-y-4">
            <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
              IB diploması toplam <strong>45 puan</strong> üzerinden değerlendirilir:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white border border-purple-100">
                <span className="text-[10px] font-black text-purple-600 uppercase block">6 Akademik Ders</span>
                <span className="text-lg font-black text-slate-900">42 Puan</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Her ders 1–7 puan arası</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-purple-100">
                <span className="text-[10px] font-black text-purple-600 uppercase block">TOK + Extended Essay</span>
                <span className="text-lg font-black text-slate-900">+3 Puan</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Ortak matris üzerinden eklenir</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-purple-100">
                <span className="text-[10px] font-black text-purple-600 uppercase block">Diploma Barajı</span>
                <span className="text-lg font-black text-slate-900">En Az 24 Puan</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">CAS zorunluluğu tamamlanmalıdır</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              * Dünya genelinde 38+ puan alan adaylar en prestijli üniversiteler (Oxford, Cambridge, LSE, Harvard, Toronto vb.) için güçlü aday konumuna yükselir.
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
            7. IB Diplomasının Üniversite Başvurularındaki Önemi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Doğrudan Lisans Kabulü ve Öncelik</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                İngiltere ve Avrupa'da lise diploması doğrudan kabul için yeterli görülmezken, IB diploması doğrudan 1. sınıfa (Foundation yılı okumadan) başlama imkânı tanır.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Üniversite Kredi Muafiyeti</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Kuzey Amerika üniversitelerinde Yüksek Seviye (HL) derslerden 5, 6 veya 7 alan öğrenciler üniversitede ilgili derslerden muaf tutulup erken mezuniyet hakkı kazanabilir.
              </p>
            </div>
          </div>
        </section>

        {/* 8. RESMÎ KURUM BAĞLANTISI */}
        <section className="p-6 rounded-2xl bg-slate-100 border border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">8. Resmî Kaynak</span>
            <h4 className="font-black text-slate-900 text-sm">International Baccalaureate Organization (IBO)</h4>
            <p className="text-xs text-slate-600 font-medium">Yetkili okullar listesi, sınav takvimi ve resmi kılavuzlar.</p>
          </div>
          <a
            href="https://www.ibo.org"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-slate-900 text-white font-black text-xs uppercase tracking-wider hover:bg-black transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>ibo.org Ziyaret Et</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        {/* SIKÇA SORULAN SORULAR ACCORDION */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-4">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">
            IB Diploma Programı Hakkında Merak Edilenler
          </h3>
          <div className="space-y-3">
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleAccordion('faq-1')}
                className="w-full p-4 text-left font-black text-xs text-slate-900 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>IB ve AP arasındaki temel fark nedir?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions['faq-1'] ? 'rotate-180' : ''}`} />
              </button>
              {openAccordions['faq-1'] && (
                <div className="p-4 text-xs text-slate-600 bg-white font-medium border-t border-slate-100 leading-relaxed">
                  IB iki yıllık bütünleşik bir diploma programıdır; 6 ders, tez (EE) ve sosyal sorumluluk (CAS) zorunludur. AP ise ders bazlıdır; öğrenci istediği sayıda dersten bağımsız olarak sınava girebilir ve kendi lisesi AP okulu olmasa da dışarıdan sınava katılabilir.
                </div>
              )}
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleAccordion('faq-2')}
                className="w-full p-4 text-left font-black text-xs text-slate-900 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>IB öğrencisi aynı zamanda YKS'ye hazırlanabilir mi?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions['faq-2'] ? 'rotate-180' : ''}`} />
              </button>
              {openAccordions['faq-2'] && (
                <div className="p-4 text-xs text-slate-600 bg-white font-medium border-t border-slate-100 leading-relaxed">
                  IB oldukça yoğun bir akademik iş yükü gerektirir. BNO koçluk programımız kapsamında öğrencinin Türkiye ve yurt dışı öncelikleri netleştirilerek dengeli bir haftalık çalışma planlaması yapılır.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. BNO YÖNLENDİRME ALANI & BAŞVURU FORMU & KURUMSAL SINIRLAR */}
        <InternationalExamApplicationSection
          programName="IB – International Baccalaureate"
          programKey="ib"
          officialAgency="International Baccalaureate Organization (IBO)"
        />

      </div>

    </div>
  );
};

export default IBExamPage;
