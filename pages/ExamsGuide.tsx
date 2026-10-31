
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface Exam {
  title: string;
  desc: string;
  format: string;
  duration: string;
  why: string;
  category: string;
}

const ExamsGuide: React.FC = () => {
  const exams: Record<string, Exam> = {
    IELTS: {
      title: 'IELTS (International English Language Testing System)',
      desc: 'Dünya çapında en çok kabul gören İngilizce dil yeterlilik sınavıdır. Akademik (Eğitim için) ve General Training (Göçmenlik için) olmak üzere iki türü vardır.',
      format: 'Listening (30 dk), Reading (60 dk), Writing (60 dk), Speaking (11-14 dk).',
      duration: '2 Saat 45 Dakika',
      why: 'Avrupa, Avustralya, Kanada ve İngiltere üniversiteleri için altın standarttır.',
      category: 'Dil Yeterlilik'
    },
    TOEFL: {
      title: 'TOEFL iBT (Test of English as a Foreign Language)',
      desc: 'Özellikle Kuzey Amerika üniversite başvurularında tercih edilen, akademik İngilizce kullanımını internet üzerinden (iBT) ölçen sınavdır.',
      format: 'Reading, Listening, Speaking ve Writing olmak üzere 4 bölümden oluşur.',
      duration: 'Yaklaşık 2 Saat',
      why: 'Akademik ortamdaki İngilizceyi anlama ve kullanma becerinizi en kapsamlı şekilde belgeler.',
      category: 'Dil Yeterlilik'
    },
    DUOLINGO: {
      title: 'Duolingo English Test (DET)',
      desc: 'Hızlı, uygun maliyetli ve evden girilebilen modern bir dil sınavıdır. Son yıllarda binlerce kurum tarafından kabul edilmeye başlanmıştır.',
      format: 'Bilgisayar uyumlu (Computer Adaptive) soru tipleri ve kısa görüntülü mülakat.',
      duration: '1 Saat',
      why: 'Hızlı sonuç (48 saat) ve düşük maliyet arayan öğrenciler için etkili bir alternatiftir.',
      category: 'Dil Yeterlilik'
    },
    SAT: {
      title: 'SAT (Scholastic Aptitude Test)',
      desc: 'ABD ve dünya genelindeki prestijli üniversitelerin lisans kabulu için gereken yetenek ve akademik bilgi ölçme sınavıdır.',
      format: 'Okuma, Yazma-Dil ve Matematik bölümlerinden oluşur. Dijital formata geçmiştir (Digital SAT).',
      duration: '2 Saat 14 Dakika',
      why: 'Analitik düşünme ve matematik becerilerinizi global düzeyde kanıtlayarak burs imkanlarını artırır.',
      category: 'Lisans Kabul'
    },
    ACT: {
      title: 'ACT (American College Testing)',
      desc: 'SAT sınavının alternatifi olup, öğrencilerin lise müfredatındaki bilgilerini (Fen dahil) ölçen bir üniversite giriş sınavıdır.',
      format: 'English, Math, Reading ve Science bölümleri vardır. Writing opsiyoneldir.',
      duration: '2 Saat 55 Dakika (Writing hariç)',
      why: 'Özellikle fen bilimlerine yatkın öğrenciler için SAT yerine tercih edilebilir bir stratejik seçenektir.',
      category: 'Lisans Kabul'
    },
    AP: {
      title: 'AP (Advanced Placement)',
      desc: 'Lisedeyken üniversite seviyesindeki dersleri alıp sınavlarına girmeyi sağlar. Kolej seviyesindeki akademik yetkinliği belgeler.',
      format: 'Ders odaklı çoktan seçmeli ve açık uçlu sorulardan oluşan detaylı sınavlar.',
      duration: 'Her ders için 2-3 Saat',
      why: 'Üniversiteye girişte kabul avantajı sağlar ve girilen derslerden muafiyet (kredi transferi) hakkı verir.',
      category: 'Akademik Programlar'
    },
    IB: {
      title: 'IB (International Baccalaureate)',
      desc: 'Uluslararası Bakalorya, dünya genelinde en prestijli lise bitirme programıdır. Sınavları global olarak merkezi sistemle yapılır.',
      format: '6 ana ders grubu, Bitirme Tezi (EE), TOK ve CAS sosyal sorumluluk projeleri.',
      duration: '2 Yıllık Süreç / Final Sınavları',
      why: 'Dünyanın en iyi üniversitelerinde (Oxford, MIT, Harvard vb.) doğrudan kabulün anahtarıdır.',
      category: 'Akademik Programlar'
    },
    'CEnT-S': {
      title: 'CEnT-S (Competency & Education Network Test)',
      desc: 'İtalya\'daki prestijli özel üniversitelere (Universita Cattolica, Luiss, San Raffaele vb.) tıp, ekonomi ve işletme gibi alanlarda kabul almak isteyen uluslararası öğrenciler için tasarlanmış akademik yeterlilik sınavıdır.',
      format: 'Mantıksal Akıl Yürütme (Logic), Matematik ve Okuduğunu Anlama bölümlerinden oluşan çoktan seçmeli test yapısı.',
      duration: '90 Dakika',
      why: 'İtalya\'daki en iyi özel üniversitelerde İngilizce eğitim almak isteyen adaylar için SAT/ACT sınavlarına alternatif veya tamamlayıcı en kritik kabul kriteridir.',
      category: 'Özel Alan Sınavları'
    },
    GRE: {
      title: 'GRE (Graduate Record Examination)',
      desc: 'Yurt dışındaki yüksek lisans ve doktora başvuruları için adayların sözel, sayısal ve analitik yazma becerilerini ölçer.',
      format: 'Verbal Reasoning, Quantitative Reasoning ve Analytical Writing.',
      duration: '1 Saat 58 Dakika (Kısaltılmış versiyon)',
      why: 'Mühendislik ve sosyal bilimler alanında lisansüstü eğitim için zorunlu bir kriterdir.',
      category: 'Lisansüstü Kabul'
    },
    GMAT: {
      title: 'GMAT (Graduate Management Admission Test)',
      desc: 'Dünya çapındaki MBA ve İşletme yüksek lisans programlarına kabul için kullanılan standartlaştırılmış sınavdır.',
      format: 'Quantitative, Verbal ve Data Insights bölümlerinden oluşur (Focus Edition).',
      duration: '2 Saat 15 Dakika',
      why: 'Üst düzey işletme okullarında yönetim ve analitik becerilerinizi tesciller.',
      category: 'Lisansüstü Kabul'
    },
    IMAT: {
      title: 'IMAT (International Medical Admissions Test)',
      desc: 'İtalya\'daki devlet üniversitelerinde İngilizce tıp ve diş hekimliği okumak isteyen adaylar için yapılan sınavdır.',
      format: 'Genel Kültür, Mantıksal Akıl Yürütme, Biyoloji, Kimya, Fizik ve Matematik.',
      duration: '100 Dakika',
      why: 'İtalya\'da düşük maliyetli ve kaliteli tıp eğitimi almanın kapısını açar.',
      category: 'Özel Alan Sınavları'
    }
  };

  const [selectedExamKey, setSelectedExamKey] = useState<string>('IELTS');
  const [activeCategory, setActiveCategory] = useState<string>('Tümü');

  const categories = ['Tümü', 'Dil Yeterlilik', 'Lisans Kabul', 'Akademik Programlar', 'Lisansüstü Kabul', 'Özel Alan Sınavları'];

  const filteredExamKeys = Object.keys(exams).filter(key => 
    activeCategory === 'Tümü' || exams[key].category === activeCategory
  );

  const selectedExam = exams[selectedExamKey];

  return (
    <div className="py-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Link to="/bno-basari-akademisi" className="text-slate-400 font-bold text-[10px] tracking-[0.4em] hover:text-purple-600 transition-colors mb-4 inline-flex items-center gap-2 group uppercase">
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            BNO'YA DÖN (BÜYÜYÜNCE NE OLACAKSIN?)
          </Link>
          <h1 className="text-4xl md:text-5xl font-medium text-purple-950 mb-2 tracking-tighter uppercase">ULUSLARARASI SINAV REHBERİ</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-xs font-black uppercase tracking-[0.4em]">Global Kabul Standartları ve Stratejik Hazırlık</p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                activeCategory === cat 
                ? 'bg-purple-950 text-white border-purple-950 shadow-xl' 
                : 'bg-white text-slate-500 border-slate-200 hover:border-orange-500 hover:text-orange-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Exam List Sidebar */}
          <div className="lg:w-1/3 space-y-3 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredExamKeys.map((key) => (
              <button
                key={key}
                onClick={() => setSelectedExamKey(key)}
                className={`w-full p-6 rounded-2xl text-left transition-all border-2 flex justify-between items-center group ${
                  selectedExamKey === key 
                  ? 'bg-white border-purple-600 shadow-lg' 
                  : 'bg-white border-transparent hover:border-purple-200'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-black uppercase tracking-widest block mb-1 ${selectedExamKey === key ? 'text-orange-500' : 'text-purple-400'}`}>{exams[key].category}</span>
                  <h3 className="font-black text-purple-950 text-lg tracking-tight">{key}</h3>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  selectedExamKey === key ? 'bg-purple-600 text-white shadow-md shadow-purple-200' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                }`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                </div>
              </button>
            ))}
          </div>

          {/* Detailed Content View */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-[2.5rem] border border-purple-100 shadow-2xl p-8 md:p-14 relative overflow-hidden animate-fade-in-up">
              {/* Decorative Watermark */}
              <div className="absolute top-10 right-10 opacity-[0.03] pointer-events-none select-none text-8xl font-medium text-purple-900">{selectedExamKey}</div>
              
              <div className="relative z-10">
                <div className="inline-block bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-purple-100">
                  {selectedExam.category}
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-purple-950 mb-6 tracking-tight">{selectedExam.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-10 font-medium">{selectedExam.desc}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  <div className="bg-purple-50/50 p-8 rounded-3xl border border-purple-100 hover:border-orange-200 transition-colors group">
                    <span className="text-purple-400 font-black text-[10px] uppercase tracking-widest block mb-4 group-hover:text-orange-500">Sınav Yapısı</span>
                    <p className="text-purple-950 font-bold leading-relaxed">{selectedExam.format}</p>
                  </div>
                  <div className="bg-purple-50/50 p-8 rounded-3xl border border-purple-100 hover:border-orange-200 transition-colors group">
                    <span className="text-purple-400 font-black text-[10px] uppercase tracking-widest block mb-4 group-hover:text-orange-500">Sınav Süresi</span>
                    <p className="text-purple-950 font-bold leading-relaxed">{selectedExam.duration}</p>
                  </div>
                </div>

                <div className="bg-purple-900 text-white p-10 rounded-[2rem] shadow-xl relative overflow-hidden group border-b-8 border-yellow-400">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <span className="text-yellow-400 font-medium text-[10px] uppercase tracking-[0.3em] block mb-4">Stratejik Kabul Avantajı</span>
                  <p className="text-purple-50 text-xl font-medium leading-relaxed">
                    "{selectedExam.why}"
                  </p>
                </div>

                {selectedExamKey === 'AP' && (
                  <div className="mt-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                    <div className="space-y-1">
                      <span className="text-xs font-black text-emerald-950 uppercase tracking-wide block">Özel AP Sınavı Bilgi Sayfası</span>
                      <p className="text-xs text-emerald-800 font-medium">Bölümlere göre AP ders seçimi, College Board kayıt adımları ve BNO hazırlık planı.</p>
                    </div>
                    <Link
                      to="/ap-sinavi"
                      className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-black text-xs uppercase tracking-wider hover:bg-emerald-800 transition whitespace-nowrap shrink-0 flex items-center gap-2 shadow-sm"
                    >
                      <span>AP Sınav Sayfasını Aç →</span>
                    </Link>
                  </div>
                )}

                {selectedExamKey === 'IB' && (
                  <div className="mt-8 p-6 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                    <div className="space-y-1">
                      <span className="text-xs font-black text-blue-950 uppercase tracking-wide block">Özel IB Diploma Rehberi</span>
                      <p className="text-xs text-blue-800 font-medium">6 ders grubu, TOK, Extended Essay, CAS ve IB World School kayıt süreci.</p>
                    </div>
                    <Link
                      to="/ib-diploma"
                      className="px-6 py-3 rounded-xl bg-blue-700 text-white font-black text-xs uppercase tracking-wider hover:bg-blue-800 transition whitespace-nowrap shrink-0 flex items-center gap-2 shadow-sm"
                    >
                      <span>IB Sayfasını Aç →</span>
                    </Link>
                  </div>
                )}

                {selectedExamKey === 'SAT' && (
                  <div className="mt-8 p-6 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                    <div className="space-y-1">
                      <span className="text-xs font-black text-indigo-950 uppercase tracking-wide block">Digital SAT Bilgi ve Kayıt Rehberi</span>
                      <p className="text-xs text-indigo-800 font-medium">Reading, Writing ve Math modülleri, Bluebook uygulaması ve College Board sınav kaydı.</p>
                    </div>
                    <Link
                      to="/sat-sinavi"
                      className="px-6 py-3 rounded-xl bg-indigo-700 text-white font-black text-xs uppercase tracking-wider hover:bg-indigo-800 transition whitespace-nowrap shrink-0 flex items-center gap-2 shadow-sm"
                    >
                      <span>SAT Sayfasını Aç →</span>
                    </Link>
                  </div>
                )}

                {selectedExamKey === 'IELTS' && (
                  <div className="mt-8 p-6 rounded-2xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                    <div className="space-y-1">
                      <span className="text-xs font-black text-rose-950 uppercase tracking-wide block">IELTS Academic Rehberi</span>
                      <p className="text-xs text-rose-800 font-medium">Listening, Reading, Writing, Speaking bölümleri, bant puanlama ve British Council/IDP kaydı.</p>
                    </div>
                    <Link
                      to="/ielts-sinavi"
                      className="px-6 py-3 rounded-xl bg-rose-700 text-white font-black text-xs uppercase tracking-wider hover:bg-rose-800 transition whitespace-nowrap shrink-0 flex items-center gap-2 shadow-sm"
                    >
                      <span>IELTS Sayfasını Aç →</span>
                    </Link>
                  </div>
                )}

                {selectedExamKey === 'TOEFL' && (
                  <div className="mt-8 p-6 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                    <div className="space-y-1">
                      <span className="text-xs font-black text-amber-950 uppercase tracking-wide block">TOEFL iBT Bilgi ve Hazırlık Rehberi</span>
                      <p className="text-xs text-amber-800 font-medium">21 Ocak 2026 1–6 puan ölçeği, 4 beceri formatı ve ETS kayıt adımları.</p>
                    </div>
                    <Link
                      to="/toefl-sinavi"
                      className="px-6 py-3 rounded-xl bg-amber-700 text-white font-black text-xs uppercase tracking-wider hover:bg-amber-800 transition whitespace-nowrap shrink-0 flex items-center gap-2 shadow-sm"
                    >
                      <span>TOEFL Sayfasını Aç →</span>
                    </Link>
                  </div>
                )}

                <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-purple-100 pt-10">
                  <div className="text-center md:text-left">
                    <p className="text-purple-950 font-black text-lg">Bu sınav için özel bir hazırlık rotası oluşturun.</p>
                    <p className="text-slate-400 text-sm mt-1 font-medium">YUKA analizi ile sınav hedeflerinizi optimize edelim.</p>
                  </div>
                  <Link to="/iletisim" className="bg-orange-500 text-white px-12 py-5 rounded-2xl font-black text-sm tracking-widest hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-95 uppercase">
                    DANIŞMANLIK RANDEVUSU AL
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamsGuide;
