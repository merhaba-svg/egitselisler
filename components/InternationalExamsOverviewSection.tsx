import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Globe, BookOpen, ChevronRight, CheckCircle2, 
  ExternalLink, Calendar, GraduationCap, ArrowRight, Info, Check, Sparkles 
} from 'lucide-react';

export type ExamTabKey = 'ap' | 'ib' | 'alevel' | 'sat' | 'ielts' | 'toefl';

interface ExamOverviewData {
  id: ExamTabKey;
  tabLabel: string;
  badge: string;
  badgeColor: string;
  title: string;
  shortDesc: string;
  whatIsIt: string;
  whoIsItFor: string;
  contentSummary: string;
  whenToStart: string;
  howToRegister: string;
  scoringSystem: string;
  universityImportance: string;
  officialUrl: string;
  officialOrg: string;
  detailPath: string;
}

export const EXAMS_DATA: Record<ExamTabKey, ExamOverviewData> = {
  ap: {
    id: 'ap',
    tabLabel: 'AP – Advanced Placement',
    badge: 'College Board',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    title: 'AP (Advanced Placement)',
    shortDesc: 'Lisede Üniversite Seviyesinde Dersler ve Kredi Muafiyeti',
    whatIsIt: 'Advanced Placement (AP), College Board tarafından yürütülen ve lise öğrencilerine üniversite seviyesinde dersler alma imkânı sunan bir programdır. Öğrenciler 38 farklı alanda ders seçerek dünya çapında geçerli merkezi sınavlara katılırlar. Üniversitelerde ders muafiyeti ve kabul üstünlüğü kazandırır.',
    whoIsItFor: 'Yurt dışında prestijli üniversiteleri hedefleyen, akademik olarak kendini geliştirmek ve belirli derslerde uzmanlaşmak isteyen lise öğrencileri. AP her öğrenci için zorunlu değildir.',
    contentSummary: 'Matematik (Calculus, Statistics), Fen (Biology, Chemistry, Physics), Bilgisayar (Computer Science), Ekonomi (Micro/Macro), Sosyal Bilimler (Psychology, History), Sanat ve İngilizce dersleri.',
    whenToStart: '10 veya 11. sınıfın başında hazırlığa başlanmalı; sınavlar her yıl Mayıs ayında yapılır.',
    howToRegister: 'Ders seçimi, yetkili sınav merkezi bulma, College Board hesabı açma, My AP sistemine Join Code girme, koordinatör onayı ve sınav harcı ödeme adımlarıyla kayıt olunur.',
    scoringSystem: '1 – 5 puan aralığında değerlendirilir. 3 geçer, 4 iyi, 5 en üstün başarı derecesidir.',
    universityImportance: 'Öğrencinin lisedeyken üniversite zorluğundaki dersleri başarabildiğini kanıtlar; ABD, Kanada ve Avrupa\'da kredi ve ders muafiyeti sağlar.',
    officialUrl: 'https://apstudents.collegeboard.org',
    officialOrg: 'College Board AP Students',
    detailPath: '/ap-sinavi'
  },
  ib: {
    id: 'ib',
    tabLabel: 'IB – International Baccalaureate',
    badge: 'IB World School',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    title: 'IB (International Baccalaureate DP)',
    shortDesc: '16–19 Yaş İçin 2 Yıllık Küresel Lise Diploması',
    whatIsIt: 'International Baccalaureate (IB), 16–19 yaş için iki yıllık uluslararası diploma programıdır. Altı ders grubu, TOK (Bilgi Kuramı), Extended Essay (4.000 kelimelik tez) ve CAS (Toplumsal Hizmet) bileşenleri bulunur. Toplam 45 puan üzerinden değerlendirilir.',
    whoIsItFor: 'Global üniversiteleri hedefleyen, yoğun okuma, araştırma ve proje yönetimine hazır, çok yönlü akademik ve sosyal gelişime açık lise öğrencileri.',
    contentSummary: '6 Ders Grubu (Dil-Edebiyat, İkinci Dil, Sosyal Bilimler, Fen Bilimleri, Matematik, Sanat/Seçmeli) + 3 Çekirdek (TOK, EE, CAS). En az 3 Yüksek Seviye (HL), 3 Standart Seviye (SL).',
    whenToStart: '11. sınıfta (Year 1) başlar, 12. sınıfın Mayıs ayında bitirme sınavlarıyla tamamlanır. 9 ve 10. sınıfta Pre-IB hazırlığı önerilir.',
    howToRegister: 'IB programı bireysel kayıtla alınamaz; kayıt yetkili bir IB World School (Uluslararası Bakalorya Dünya Okulu) ve okulun koordinatörü aracılığıyla yapılır.',
    scoringSystem: '6 ders x 7 puan = 42 puan; TOK + EE matrisinden +3 puan. Toplam azami 45 puandır (Diploma barajı en az 24 puandır).',
    universityImportance: 'İngiltere (Oxbridge), ABD ve Avrupa\'nın en seçkin kurumlarında doğrudan kabul, hazırlık muafiyeti ve yüksek burs imkânı sağlar.',
    officialUrl: 'https://www.ibo.org',
    officialOrg: 'International Baccalaureate Organization (IBO)',
    detailPath: '/ib-diploma'
  },
  alevel: {
    id: 'alevel',
    tabLabel: 'A Level',
    badge: 'Cambridge / Edexcel',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    title: 'A Level (General Certificate of Education)',
    shortDesc: 'İngiltere Standardı 2 Yıllık Alan Odaklı Akademik Yeterlilik',
    whatIsIt: 'A Level, genellikle iki yıllık, derinlemesine alan odaklı uluslararası bir akademik yeterlilik programıdır. Öğrenciler tüm dersler yerine üniversitede okuyacakları bölüme yönelik çoğunlukla üç ders seçerler. Notlar A*–E aralığındadır ve dünya çapında kabul görür.',
    whoIsItFor: 'Hedef alanı (Mühendislik, Tıp, Hukuk, Ekonomi vb.) netleşmiş ve ilgisiz dersler yerine 3–4 alanda derin uzmanlık hedefleyen lise öğrencileri.',
    contentSummary: 'Mathematics, Further Mathematics, Physics, Chemistry, Biology, Economics, Business, History, Psychology, Computer Science ve English Literature.',
    whenToStart: '11. sınıfın başında (AS Level) başlanır, 12. sınıfın sonunda (A2 Level) nihai sınavlar tamamlanır.',
    howToRegister: 'Kayıt, ilgili okul veya Cambridge Assessment / Pearson Edexcel yetkili sınav merkezi (ya da British Council) aracılığıyla yapılır.',
    scoringSystem: 'A*, A, B, C, D, E harf notlarıyla puanlanır. Üniversiteler AAA, A*AA gibi koşullu kabul teklifleri (conditional offer) sunar.',
    universityImportance: 'Birleşik Krallık üniversitelerine doğrudan 1. sınıftan başlama hakkı tanır; hazırlık (foundation) yılını gereksiz kılar.',
    officialUrl: 'https://www.cambridgeinternational.org',
    officialOrg: 'Cambridge Assessment & Pearson Edexcel',
    detailPath: '/a-level'
  },
  sat: {
    id: 'sat',
    tabLabel: 'SAT',
    badge: 'College Board',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    title: 'Digital SAT',
    shortDesc: 'Standartlaştırılmış Dijital Üniversite Giriş Sınavı',
    whatIsIt: 'SAT, College Board tarafından sunulan, üniversiteye hazırlık ve analitik problem çözme yeteneğini ölçen standartlaştırılmış dijital bir sınavdır. Reading and Writing ile Math bölümlerinden oluşur. Toplam puan 400–1600 arasındadır.',
    whoIsItFor: 'ABD, Kanada, İtalya (Bocconi vb.) ve Türkiye\'deki saygın vakıf üniversitelerine başvuracak ve burs kazanmak isteyen lise öğrencileri.',
    contentSummary: 'Tamamen dijitaldir (Bluebook uygulaması). Reading and Writing (54 soru, 64 dk) ve Math (44 soru, 70 dk, dahili grafik hesap makinesi serbesttir).',
    whenToStart: '10. sınıfın ikinci yarısı veya 11. sınıfın başında başlanmalı; 11. sınıf baharında veya 12. sınıf güzünde resmi sınava girilmelidir.',
    howToRegister: 'Kayıt collegeboard.org hesabı üzerinden yapılır; Türkiye\'deki yetkili sınav merkezi ve tarih seçilerek online harç ödenir.',
    scoringSystem: 'Reading & Writing: 200–800, Math: 200–800 olmak üzere toplam 400–1600 puan aralığındadır. Yanlışlar doğruyu götürmez.',
    universityImportance: 'Akademik yeterliliği standart bir cetvelle belgeler, rekabetçi üniversitelerde burs ve kabul olasılığını katlar.',
    officialUrl: 'https://satsuite.collegeboard.org',
    officialOrg: 'College Board SAT Suite',
    detailPath: '/sat-sinavi'
  },
  ielts: {
    id: 'ielts',
    tabLabel: 'IELTS',
    badge: 'British Council / IDP',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    title: 'IELTS (Academic)',
    shortDesc: 'Uluslararası İngilizce Dil Yeterlilik Standardı',
    whatIsIt: 'IELTS, Listening, Reading, Writing ve Speaking bölümlerinden oluşan ve dünya genelinde en çok tanınan İngilizce yeterlilik sınavıdır. Üniversite başvurularında çoğunlukla IELTS Academic kullanılır. Puanlama 0–9 bandındadır.',
    whoIsItFor: 'İngiltere, Avrupa, Kanada ve Avustralya üniversitelerinde lisans veya lisansüstü eğitim alacak, dil yeterliliğini resmi olarak belgelemek isteyen her öğrenci.',
    contentSummary: 'Dinleme (40 soru, ~30 dk), Akademik Okuma (40 soru, 60 dk), Akademik Yazma (2 görev, 60 dk), Birebir Konuşma Mülakatı (11–14 dk).',
    whenToStart: 'Başvurulardan 6–9 ay önce hazırlığa başlanması önerilir. Sınav skoru 2 yıl geçerlidir, 11 veya 12. sınıfta alınması uygundur.',
    howToRegister: 'British Council veya IDP Türkiye portalları üzerinden sınav türü (bilgisayar veya kağıt) ve şehir seçilerek online kayıt yapılır.',
    scoringSystem: '0–9 bant aralığı. Üniversiteler genelde 6.5 veya 7.0 ortalama ve hiçbir alt bantın 6.0 altına düşmemesini talep eder.',
    universityImportance: 'Doğrudan dil hazırlık sınıfını geçme imkânı sunar, öğrenci vizesi ve üniversite kabul şartlarını eksiksiz karşılar.',
    officialUrl: 'https://www.ielts.org',
    officialOrg: 'IELTS Official (British Council & IDP)',
    detailPath: '/ielts-sinavi'
  },
  toefl: {
    id: 'toefl',
    tabLabel: 'TOEFL iBT',
    badge: 'ETS',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    title: 'TOEFL iBT',
    shortDesc: 'Kuzey Amerika ve Dünya Standartlarında Akademik Dil Sınavı',
    whatIsIt: 'TOEFL iBT, Reading, Listening, Speaking ve Writing becerilerini ölçen bilgisayar tabanlı global bir akademik dil sınavıdır. 21 Ocak 2026\'dan itibaren 1–6 puan ölçeği kullanılmaktadır. Kayıt doğrudan ETS üzerinden yapılır.',
    whoIsItFor: 'Başta ABD ve Kanada olmak üzere, 160\'tan fazla ülkede İngilizce eğitim veren üniversitelere başvuracak ve akademik dil yeterliliğini kanıtlamak isteyen öğrenciler.',
    contentSummary: 'Reading (20 soru, 35 dk), Listening (28 soru, 36 dk), Speaking (4 görev, 16 dk), Writing (2 görev, 29 dk). Toplam süre yaklaşık 2 saat.',
    whenToStart: 'Üniversite başvuru takviminden 6–12 ay önce; 11 veya 12. sınıfta resmi sınava girilmesi önerilir. Puan 2 yıl geçerlidir.',
    howToRegister: 'Kayıt ets.org/toefl adresinde ETS hesabı üzerinden yapılır; Test Center veya Home Edition opsiyonu seçilerek harç ödenir.',
    scoringSystem: '21 Ocak 2026\'dan itibaren 1–6 puan ölçeği kullanılmaktadır. 4 beceri eşit ve standartlaştırılmış kriterlerle değerlendirilir.',
    universityImportance: 'Kuzey Amerika üniversitelerinde altın standarttır; hazırlık sınıfından muafiyet ve doğrudan lisans başlangıcı sağlar.',
    officialUrl: 'https://www.ets.org/toefl',
    officialOrg: 'Educational Testing Service (ETS)',
    detailPath: '/toefl-sinavi'
  }
};

export const InternationalExamsOverviewSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ExamTabKey>('ap');
  const current = EXAMS_DATA[activeTab];

  return (
    <section id="bno-uluslararasi-programlar" className="py-20 bg-white border-b border-slate-200/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Başlık Alanı */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 text-brand-purple border border-purple-200 text-[11px] font-black uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5 text-brand-orange" />
            <span>BNO GLOBAL VİZYON • 6 ANA PROGRAM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight">
            BNO – Uluslararası Akademik Programlar ve Sınavlar
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Yurt dışı üniversite hedeflerinde öğrencinin akademik potansiyelini, alan uzmanlığını ve İngilizce yeterliliğini tescilleyen 6 temel programın karşılaştırmalı rehberi.
          </p>
        </div>

        {/* 1. SEKME YAPISI (6 SEKME) */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {(Object.keys(EXAMS_DATA) as ExamTabKey[]).map((key) => {
            const item = EXAMS_DATA[key];
            const isActive = activeTab === key;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-3 rounded-2xl font-black text-xs transition-all shrink-0 border cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-brand-purple text-white border-brand-purple shadow-lg shadow-brand-purple/20 scale-102'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span>{item.tabLabel}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Aktif Program Bilgi Kartı */}
        <div className="bg-slate-50/70 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8 text-left animate-fade-in">
          
          {/* Üst Başlık & Butonlar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border uppercase ${current.badgeColor}`}>
                  {current.badge}
                </span>
                <span className="text-xs font-bold text-slate-400">Resmî Kılavuz</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-brand-purple">
                {current.shortDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to={current.detailPath}
                className="px-5 py-3 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-sm flex items-center gap-2"
              >
                <span>Ayrıntılı {current.tabLabel.split('–')[0].trim()} Sayfası</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={current.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-wider transition border border-slate-200 flex items-center gap-1.5"
              >
                <span>Resmî Kurum ({current.officialOrg.split(' ')[0]})</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* 8 Temel Bilgi Alanı Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            
            {/* 1. Nedir? */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="text-[10px] font-black text-brand-purple uppercase tracking-wider block">
                1. Nedir?
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {current.whatIsIt}
              </p>
            </div>

            {/* 2. Kimler İçin Uygundur? */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="text-[10px] font-black text-blue-700 uppercase tracking-wider block">
                2. Kimler İçin Uygundur?
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {current.whoIsItFor}
              </p>
            </div>

            {/* 3. Dersler / Sınav İçeriği */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="text-[10px] font-black text-emerald-700 uppercase tracking-wider block">
                3. İçerik ve Dersler
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {current.contentSummary}
              </p>
            </div>

            {/* 4. Ne Zaman Başlanmalı? */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="text-[10px] font-black text-amber-700 uppercase tracking-wider block">
                4. Ne Zaman Başlanmalı?
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {current.whenToStart}
              </p>
            </div>

            {/* 5. Nasıl Kayıt Olunur? */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="text-[10px] font-black text-indigo-700 uppercase tracking-wider block">
                5. Nasıl Kayıt Olunur?
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {current.howToRegister}
              </p>
            </div>

            {/* 6. Puanlama & Üniversite Önemi */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="text-[10px] font-black text-purple-700 uppercase tracking-wider block">
                6 & 7. Puanlama & Üniversite Önemi
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                <strong>Puanlama:</strong> {current.scoringSystem}
              </p>
              <p className="text-xs text-slate-600 font-medium mt-1">
                <strong>Önemi:</strong> {current.universityImportance}
              </p>
            </div>

          </div>

          {/* BNO Yönlendirme Şeridi */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-base font-black text-white">
                Hangi program senin için doğru?
              </h4>
              <p className="text-xs text-purple-200 max-w-2xl font-normal">
                BNO – Büyüyünce Ne Olacaksın? Kariyer Gelişim Programı kapsamında öğrencinin akademik durumunu, ilgi alanlarını, İngilizce seviyesini ve üniversite hedeflerini değerlendirerek kişisel hazırlık yol haritası oluşturmasına yardımcı oluyoruz.
              </p>
            </div>
            <Link
              to={`${current.detailPath}#akademik-hazirlik-formu`}
              className="px-6 py-3.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap shrink-0 shadow-md"
            >
              Akademik Hazırlık Planımı Oluştur
            </Link>
          </div>

          {/* Kurumsal Bilgilendirme */}
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-3">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-[11px] text-amber-900 font-medium leading-relaxed">
              <strong>Kurumsal Sınırlar:</strong> Eğitsel İşler Akademisi; IB, Cambridge, College Board, IELTS veya ETS'nin resmi sınav merkezi ya da temsilcisi değildir. BNO'nun rolü; akademik gelişim, hedef belirleme, sınav seçimi rehberliği ve hazırlık desteği sağlamaktır.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default InternationalExamsOverviewSection;
