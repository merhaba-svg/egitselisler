import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Globe, BookOpen, ChevronDown, CheckCircle2, 
  ExternalLink, Calendar, GraduationCap, ArrowRight, Info, Check, Sparkles 
} from 'lucide-react';
import InternationalProgramsNav from '../components/InternationalProgramsNav';
import InternationalExamApplicationSection from '../components/InternationalExamApplicationSection';

export const ALevelPage: React.FC = () => {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'what-is-alevel': true,
    'faq-1': false,
    'faq-2': false
  });

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Popüler A Level Dersleri
  const alevelSubjects = [
    {
      field: 'Matematik & Bilgisayar',
      subjects: ['Mathematics (Saf & Uygulamalı)', 'Further Mathematics', 'Computer Science'],
      desc: 'Mühendislik, Yapay Zekâ ve Veri Bilimi hedefleyenler için kritik temel.',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900',
      badge: 'Sayısal Odak'
    },
    {
      field: 'Fen & Tıp Bilimleri',
      subjects: ['Physics (Fizik)', 'Chemistry (Kimya)', 'Biology (Biyoloji)'],
      desc: 'Tıp, Diş Hekimliği, Biyoteknoloji ve Doğa Bilimleri için zorunlu dersler.',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
      badge: 'Sağlık & Fen'
    },
    {
      field: 'Ekonomi & İşletme',
      subjects: ['Economics (Mikro/Makro)', 'Business Studies', 'Accounting'],
      desc: 'LSE, Oxford, Warwick gibi prestijli ekonomi ve finans fakülteleri için ideal.',
      color: 'border-amber-200 bg-amber-50/50 text-amber-900',
      badge: 'İktisadi İdari'
    },
    {
      field: 'Sosyal Bilimler & Beşeri',
      subjects: ['Psychology (Psikoloji)', 'History (Tarih)', 'Sociology', 'Law'],
      desc: 'Hukuk, Uluslararası İlişkiler ve Sosyoloji başvuruları için analitik yazım gücü.',
      color: 'border-purple-200 bg-purple-50/50 text-purple-900',
      badge: 'Sosyal & Hukuk'
    },
    {
      field: 'Edebiyat & Diller',
      subjects: ['English Literature', 'Modern Diller (Fransızca, İspanyolca vb.)'],
      desc: 'Yüksek düzey eleştirel analiz ve akademik İngilizce kompozisyon kabiliyeti.',
      color: 'border-rose-200 bg-rose-50/50 text-rose-900',
      badge: 'Dil & Edebiyat'
    }
  ];

  // Hedef Bölüme Göre Tipik 3 Ders Kombinasyonları
  const typicalCombinations = [
    {
      major: 'Mühendislik & Bilgisayar',
      recommended: 'Mathematics + Physics + Computer Science / Further Maths',
      importance: 'İngiltere en iyi üniversiteleri (Imperial, Cambridge) Maths & Physics şartı arar.'
    },
    {
      major: 'Tıp & Biyomedikal',
      recommended: 'Chemistry + Biology + Mathematics veya Physics',
      importance: 'Tıp fakültelerinde Chemistry ve Biology neredeyse evrensel zorunluluktur.'
    },
    {
      major: 'Ekonomi & Finans',
      recommended: 'Mathematics + Economics + History / Further Maths',
      importance: 'En iyi ekonomi bölümleri Economics dersinden çok yüksek Mathematics notu talep eder.'
    },
    {
      major: 'Hukuk & Psikoloji',
      recommended: 'History + English Literature / Psychology + Economics',
      importance: 'Argüman geliştirme, vaka inceleme ve analitik metin üretimi kabiliyetini belgeler.'
    }
  ];

  // Kayıt Adımları
  const alevelSteps = [
    {
      step: '01',
      title: 'Hedef Bölüm ve 3 Ders Seçimi',
      desc: 'Üniversitenin kabul şartları doğrultusunda odaklanılacak 3 (veya 4) A Level dersi kesinleştirilir.'
    },
    {
      step: '02',
      title: 'Okul veya Sınav Merkezi Belirleme',
      desc: 'A Level veren bir okulda okuyabilir veya Cambridge/Pearson yetkili sınav merkezlerine bağımsız aday (Private Candidate) olarak başvurabilirsiniz.'
    },
    {
      step: '03',
      title: 'Sınav Kaydı & Sınav Dönemi',
      desc: 'Mayıs/Haziran veya Ekim/Kasım sınav dönemleri için resmi sınav merkezine kayıt ve ders harcı ödenir.'
    },
    {
      step: '04',
      title: 'Sonuçlar & UCAS Üniversite Kabulü',
      desc: 'Ağustos ayında açıklanan A*–E sonuçları UCAS sistemine iletilerek şartlı kabuller kesinleşir.'
    }
  ];

  return (
    <div className="bg-[#FDFDFD] min-h-screen selection:bg-brand-purple selection:text-white font-sans text-slate-900 pb-24">
      
      {/* 6'LI SEKME MENÜSÜ */}
      <InternationalProgramsNav activeId="alevel" />

      {/* TOP BREADCRUMB */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link to="/" className="hover:text-brand-purple transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <Link to="/bno" className="hover:text-brand-purple transition-colors">BNO</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">A Level (General Certificate of Education)</span>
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200 text-[11px] font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-purple-700" />
              <span>CAMBRIDGE & PEARSON EDEXCEL • ADVANCED LEVEL</span>
            </div>

            {/* Başlık ve Kısa Tanım */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight">
                A Level Rehberi
              </h1>
              <p className="text-lg sm:text-xl font-bold text-brand-purple tracking-tight">
                İngiltere ve Dünya Üniversiteleri İçin Alan Odaklı Akademik Yeterlilik
              </p>
            </div>

            {/* 1. NEDİR? (En fazla 3 cümle) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-purple-50/50 border border-purple-100 text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-purple block mb-1">
                1. Program Tanımı (Nedir?)
              </span>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                A Level (Advanced Level), genellikle iki yıllık, derinlemesine alan odaklı uluslararası bir akademik yeterlilik programıdır. Öğrenciler tüm lise derslerini almak yerine hedefledikleri üniversite bölümüne yönelik çoğunlukla 3 veya 4 ders seçerek derinlemesine uzmanlaşırlar. Başta Birleşik Krallık olmak üzere dünya genelindeki prestijli üniversitelere doğrudan lisans kabulü sağlar.
              </p>
            </div>

            {/* Hızlı Metrikler */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Süre</span>
                <span className="text-sm font-black text-slate-900">Genellikle 2 Yıl (AS + A2)</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Ders Sayısı</span>
                <span className="text-sm font-black text-brand-purple">Genellikle 3 Ders</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Not Skalası</span>
                <span className="text-sm font-black text-emerald-700">A* – E Harf Notu</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Kayıt Şekli</span>
                <span className="text-sm font-black text-brand-orange">Okul veya Sınav Merkezi</span>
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
                href="https://www.cambridgeinternational.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-2"
              >
                <span>Cambridge Resmî Portalı</span>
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
            2. Kimler A Level Almalı?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-brand-purple">🎯</span>
              <h3 className="font-black text-slate-900 text-base">Hedef Bölümü Net Olanlar</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Tıp, Makine Mühendisliği veya Ekonomi gibi hedefleri erkenden netleşmiş ve ilgisiz derslerle vakit kaybetmeden sadece bu branşlarda derinleşmek isteyen öğrenciler.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-brand-purple">🇬🇧</span>
              <h3 className="font-black text-slate-900 text-base">İngiltere & Commonwealth Hedefleyenler</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                İngiltere (Russell Group), İrlanda, Avustralya, Singapur ve Kanada'da foundation yılına gerek kalmadan doğrudan 3 yıllık lisans eğitimine başlamak isteyenler.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xl font-black text-brand-purple">📚</span>
              <h3 className="font-black text-slate-900 text-base">Esnek Hazırlık İsteyenler</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Kendi okulunda A Level olmasa bile yetkili sınav merkezleri veya British Council üzerinden bağımsız aday (Private Candidate) olarak ders ders sınava girmek isteyen adaylar.
              </p>
            </div>
          </div>
        </section>

        {/* 3. DERSLER VE SINAV İÇERİĞİ */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-8">
          <div className="flex items-center gap-2 text-purple-700 font-black text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Ders Başlıkları ve Seçimler</span>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              3. A Level Dersleri ve Konu Başlıkları
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Öğrenciler genellikle 3 derse odaklanır. Dersler AS Level (1. seviye) ve A2 Level (tamamlama) olmak üzere iki aşamada değerlendirilir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {alevelSubjects.map((s) => (
              <div key={s.field} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-slate-900 text-sm">{s.field}</h3>
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">{s.badge}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {s.subjects.map(sub => (
                    <span key={sub} className="text-[11px] font-bold px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-800">
                      {sub}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Bölüme Göre Tipik Kombinasyonlar */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400 block">
              Hedef Bölüme Göre Tipik A Level Ders Kombinasyonları
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {typicalCombinations.map((c) => (
                <div key={c.major} className="p-5 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1.5">
                  <span className="text-[10px] font-black text-brand-purple uppercase">{c.major}</span>
                  <h4 className="font-black text-slate-900 text-sm">{c.recommended}</h4>
                  <p className="text-xs text-slate-600 font-medium">{c.importance}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. NE ZAMAN BAŞLANMALI? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-brand-orange font-black text-xs uppercase tracking-wider">
            <Calendar className="w-4 h-4" />
            <span>Önerilen Hazırlık Dönemi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            4. A Level'a Ne Zaman Başlanmalı?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-purple-900">Lise 11. Sınıf (AS Level Yılı)</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                A Level hazırlığı çoğunlukla 11. sınıfın başında (Eylül ayı) başlar. İlk yılın sonunda girilen AS sınavları veya yıl sonu tahminî (predicted) notları, 12. sınıfın başında yapılacak üniversite başvuruları için temel oluşturur.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-purple-900">Lise 12. Sınıf (A2 Level Yılı)</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                İkinci yılda derslerin ileri seviye modülleri (A2) tamamlanır. Mayıs/Haziran aylarında merkezi sınavlara girilir ve Ağustos ayında resmi sonuçlar açıklanarak koşullu teklifler kesin kayda dönüşür.
              </p>
            </div>
          </div>
        </section>

        {/* 5. NASIL KAYIT OLUNUR? */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-emerald-700 font-black text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Kayıt ve Başvuru Adımları</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            5. A Level Sınavlarına Nasıl Kayıt Olunur?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {alevelSteps.map((st) => (
              <div key={st.step} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-lg font-black text-purple-700">{st.step}</span>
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
            <span>Not Skalası</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            6. A Level Puanlama ve Değerlendirme Sistemi
          </h2>
          <div className="p-6 rounded-2xl bg-purple-50/60 border border-purple-200/80 space-y-4">
            <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
              Her ders bağımsız olarak harf notuyla değerlendirilir: <strong>A*, A, B, C, D, E</strong>. E geçer notun tabanıdır. E altı notlar 'U' (Ungraded) olarak adlandırılır.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl bg-white border border-purple-100 text-center">
                <span className="text-xl font-black text-emerald-700 block">A* & A</span>
                <span className="text-[11px] font-bold text-slate-600 mt-1 block">Üst Düzey Başarı</span>
                <span className="text-[10px] text-slate-400">Oxbridge, Imperial, UCL</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-purple-100 text-center">
                <span className="text-xl font-black text-blue-700 block">B</span>
                <span className="text-[11px] font-bold text-slate-600 mt-1 block">Yüksek Başarı</span>
                <span className="text-[10px] text-slate-400">Russell Group Üniversiteleri</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-purple-100 text-center">
                <span className="text-xl font-black text-amber-700 block">C</span>
                <span className="text-[11px] font-bold text-slate-600 mt-1 block">Standart Yeterlilik</span>
                <span className="text-[10px] text-slate-400">Genel Lisans Kabulü</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-purple-100 text-center">
                <span className="text-xl font-black text-slate-700 block">D – E</span>
                <span className="text-[11px] font-bold text-slate-600 mt-1 block">Geçer Düzey</span>
                <span className="text-[10px] text-slate-400">Taban Geçiş Notu</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              * Üniversiteler kabul şartı olarak genelde 3 dersin bileşimini ister (Örn: "AAA", "A*AA", "AAB").
            </p>
          </div>
        </section>

        {/* 7. ÜNİVERSİTE BAŞVURULARINDAKİ ÖNEMİ */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
          <div className="flex items-center gap-2 text-indigo-700 font-black text-xs uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            <span>Kabul ve Avantajlar</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            7. A Level'ın Üniversite Başvurularındaki Önemi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Birleşik Krallık İçin Altın Standart</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                İngiltere'de standart MEB lise diploması ile doğrudan lisansa başlamak mümkün olmazken (1 yıl hazırlık foundation gerekir), 3 geçerli A Level dersi doğrudan 1. sınıfa başlama hakkı sağlar.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-black text-slate-900 text-sm">Küresel Tanınırlık ve Kredi Muafiyeti</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Kanada, Avustralya, Almanya, Hollanda ve ABD'deki üniversiteler A Level notlarına yüksek ders kredisi muafiyeti (Advanced Standing) tanır.
              </p>
            </div>
          </div>
        </section>

        {/* 8. RESMÎ KURUM BAĞLANTILARI */}
        <section className="p-6 rounded-2xl bg-slate-100 border border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">8. Resmî Kaynaklar</span>
            <h4 className="font-black text-slate-900 text-sm">Cambridge Assessment International Education & Pearson Edexcel</h4>
            <p className="text-xs text-slate-600 font-medium">Müfredat kılavuzları, geçmiş sınav soruları ve resmi sınav merkezleri.</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://www.cambridgeinternational.org"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-black text-xs uppercase tracking-wider hover:bg-black transition-colors flex items-center gap-1.5"
            >
              <span>Cambridge</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://qualifications.pearson.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-xs uppercase tracking-wider hover:bg-slate-50 transition-colors flex items-center gap-1.5"
            >
              <span>Pearson Edexcel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* SSS ACCORDION */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-4">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">
            A Level Hakkında Merak Edilenler
          </h3>
          <div className="space-y-3">
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleAccordion('faq-1')}
                className="w-full p-4 text-left font-black text-xs text-slate-900 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>3 dersten fazlasını almak gerekir mi?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAccordions['faq-1'] ? 'rotate-180' : ''}`} />
              </button>
              {openAccordions['faq-1'] && (
                <div className="p-4 text-xs text-slate-600 bg-white font-medium border-t border-slate-100 leading-relaxed">
                  İngiltere üniversitelerinin neredeyse tamamı en fazla 3 A Level dersinin notuna bakar. 4 ders almak yalnızca Further Mathematics gibi özel durumlarda veya aşırı rekabetçi programlarda avantaj sağlar; önemli olan 3 derste en yüksek harf notunu (A* veya A) elde etmektir.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. BNO YÖNLENDİRME ALANI & BAŞVURU FORMU & KURUMSAL SINIRLAR */}
        <InternationalExamApplicationSection
          programName="A Level"
          programKey="alevel"
          officialAgency="Cambridge Assessment International Education & Pearson Edexcel"
        />

      </div>

    </div>
  );
};

export default ALevelPage;
