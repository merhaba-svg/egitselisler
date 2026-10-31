import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, Brain, Sparkles, ArrowRight, ArrowLeft, RotateCcw, 
  Check, CheckCircle2, AlertCircle, Printer, MessageCircle, Mail, 
  Share2, Award, Heart, Target, Lightbulb, Users, ShieldAlert, X, BookOpen
} from 'lucide-react';
import Logo from '../components/Logo';
import { LeadCrmService } from '../services/leadCrmService';

interface Question {
  id: number;
  text: string;
  dimension: 'interest' | 'strength' | 'style' | 'values' | 'social' | 'creative';
  dimensionLabel: string;
  options: {
    label: string;
    scoreKey: string;
  }[];
}

const TEST_QUESTIONS: Question[] = [
  {
    id: 1,
    dimension: 'interest',
    dimensionLabel: 'İlgi Alanları',
    text: 'Serbest bir günde hangi aktiviteye zaman ayırmak seni daha çok heyecanlandırır?',
    options: [
      { label: 'Bir problemi çözmek, kod yazmak veya mekanik bir şeyi tamir etmek', scoreKey: 'tech_analytical' },
      { label: 'İnsanlarla derin sohbetler etmek, psikoloji veya toplumsal konuları tartışmak', scoreKey: 'social_human' },
      { label: 'Çizim yapmak, video kurgulamak, tasarım veya sanatsal içerik üretmek', scoreKey: 'creative_art' },
      { label: 'Bir kulüp veya etkinliği organize etmek, liderlik yapmak ve iş planı kurmak', scoreKey: 'enterprising_biz' }
    ]
  },
  {
    id: 2,
    dimension: 'strength',
    dimensionLabel: 'Güçlü Yönler',
    text: 'Arkadaşların veya öğretmenlerin senin en çok hangi yönünü takdir eder?',
    options: [
      { label: 'Analitik düşünme, mantıklı çıkarımlar yapma ve detayları fark etme', scoreKey: 'tech_analytical' },
      { label: 'Empati kurma, dinleme ve insanları sakinleştirip motive etme', scoreKey: 'social_human' },
      { label: 'Olaylara farklı ve alışılmadık açılardan bakabilme, özgün fikirler bulma', scoreKey: 'creative_art' },
      { label: 'Hızlı karar alma, insanları harekete geçirme ve sonuç odaklılık', scoreKey: 'enterprising_biz' }
    ]
  },
  {
    id: 3,
    dimension: 'style',
    dimensionLabel: 'Çalışma ve Öğrenme Tercihleri',
    text: 'Yeni ve karmaşık bir konuyu en kolay nasıl kavrarsın?',
    options: [
      { label: 'Şemalar, grafikler ve mantıksal sistem analizi yaparak', scoreKey: 'tech_analytical' },
      { label: 'Grup halinde tartışarak ve bir başkasına anlatarak', scoreKey: 'social_human' },
      { label: 'Kendi başıma hayal edip görselleştirerek veya deneyerek', scoreKey: 'creative_art' },
      { label: 'Gerçek hayattaki pratik uygulamalarını ve getireceği faydayı görerek', scoreKey: 'enterprising_biz' }
    ]
  },
  {
    id: 4,
    dimension: 'values',
    dimensionLabel: 'Kişisel Değerler',
    text: 'Gelecekteki kariyerinde senin için en vazgeçilmez temel değer ne olurdu?',
    options: [
      { label: 'Sürekli yeni bilgi öğrenmek, uzmanlaşmak ve entelektüel derinlik', scoreKey: 'tech_analytical' },
      { label: 'İnsanların hayatına dokunmak ve toplumsal fayda üretmek', scoreKey: 'social_human' },
      { label: 'Özgürlük, özgünlük ve kendi estetik vizyonumu yansıtabilmek', scoreKey: 'creative_art' },
      { label: 'Büyük ölçekli etki yaratmak, liderlik yapmak ve başarıyı somutlaştırmak', scoreKey: 'enterprising_biz' }
    ]
  },
  {
    id: 5,
    dimension: 'social',
    dimensionLabel: 'Sosyal ve Bireysel Tercihler',
    text: 'Bir proje yürütürken çalışma ortamının nasıl olmasını tercih edersin?',
    options: [
      { label: 'Kendi odaklanma alanımda, sessiz ve derinlemesine araştırma yaparak', scoreKey: 'tech_analytical' },
      { label: 'Sürekli iletişim halinde olduğum, sıcak ve işbirlikçi bir ekip içinde', scoreKey: 'social_human' },
      { label: 'Katı kuralları olmayan, esnek ve yaratıcılığı besleyen dinamik bir ortamda', scoreKey: 'creative_art' },
      { label: 'Hedeflerin ve sorumlulukların net olduğu, dinamik ve rekabetçi bir yapıda', scoreKey: 'enterprising_biz' }
    ]
  },
  {
    id: 6,
    dimension: 'creative',
    dimensionLabel: 'Yaratıcılık ve Problem Çözme',
    text: 'Beklenmedik bir engelle karşılaştığında ilk tepkin genellikle ne olur?',
    options: [
      { label: 'Sakin kalıp sorunun kök nedenlerini adım adım analiz ederim.', scoreKey: 'tech_analytical' },
      { label: 'Ekiptekilerin duygularını ve fikirlerini dinleyerek ortak bir çözüm ararım.', scoreKey: 'social_human' },
      { label: 'Kalıpların dışına çıkarak daha önce denenmemiş yaratıcı yollar denerim.', scoreKey: 'creative_art' },
      { label: 'Zaman kaybetmeden inisiyatif alır ve alternatif bir eylem planı başlatırım.', scoreKey: 'enterprising_biz' }
    ]
  },
  {
    id: 7,
    dimension: 'interest',
    dimensionLabel: 'İlgi Alanları & Gelecek Merakı',
    text: 'Hangi alanla ilgili bir belgesel veya seminer seni daha çok içine çeker?',
    options: [
      { label: 'Yapay zeka, uzay araştırmaları, mühendislik veya veri bilimi', scoreKey: 'tech_analytical' },
      { label: 'İnsan psikolojisi, çocuk gelişimi, eğitim reformları veya felsefe', scoreKey: 'social_human' },
      { label: 'Mimari harikalar, çağdaş sanat, sinema ve kullanıcı deneyimi tasarımı', scoreKey: 'creative_art' },
      { label: 'Küresel şirketlerin kuruluş hikâyeleri, ekonomi politikaları ve girişimcilik', scoreKey: 'enterprising_biz' }
    ]
  },
  {
    id: 8,
    dimension: 'strength',
    dimensionLabel: 'Beceriler ve Eğilimler',
    text: 'Lise hayatında kendini en rahat ve üretken hissettiğin ders veya etkinlik hangisi?',
    options: [
      { label: 'Matematik, Fizik, Bilişim veya laboratuvar deneyleri', scoreKey: 'tech_analytical' },
      { label: 'Edebiyat, Tarih, Felsefe tartışmaları veya rehberlik projeleri', scoreKey: 'social_human' },
      { label: 'Görsel sanatlar, Müzik, Tasarım veya kulüp yayınları', scoreKey: 'creative_art' },
      { label: 'Münazara, Öğrenci Meclisi başkanlığı veya okul festivali yönetimi', scoreKey: 'enterprising_biz' }
    ]
  }
];

interface ProfileResult {
  title: string;
  badge: string;
  topInterests: string[];
  skillsToDiscover: string[];
  careerGroups: string[];
  growthQuestions: string[];
  summary: string;
}

const PROFILE_DEFINITIONS: Record<string, ProfileResult> = {
  tech_analytical: {
    title: 'Analitik & Teknoloji Odaklı Kâşif',
    badge: 'Analitik & Sistemik',
    summary: 'Mantıksal neden-sonuç ilişkileri kurmaktan, karmaşık verileri ve sistemleri çözümlemekten keyif alıyorsun. Problem çözme disiplinin ve detay odaklılığın seni teknolojik ve bilimsel sahalarda güçlü kılar.',
    topInterests: [
      'Algoritmik düşünme, yazılım ve veri analitiği',
      'Mühendislik, matematik ve doğa bilimleri',
      'Teknolojik inovasyonlar ve yapay zeka sistemleri'
    ],
    skillsToDiscover: [
      'Büyük resmi görme ve soyut kavramları somutlaştırma',
      'Teknik fikirleri teknik olmayan kişilere etkili sunabilme',
      'Takım çalışması içinde disiplinlerarası iletişim'
    ],
    careerGroups: [
      'Bilgisayar / Yazılım / Yapay Zeka Mühendisliği',
      'Endüstri, Makine veya Biyomedikal Mühendisliği',
      'Veri Bilimi ve Ekonometri',
      'Akademik Araştırmacılık ve Doğa Bilimleri'
    ],
    growthQuestions: [
      'Sadece problemi çözmekle mi ilgileniyorsun, yoksa o çözümün insanlar üzerindeki etkisini de gözlemliyor musun?',
      'Teknik bir fikri en basit ve yalın dille nasıl anlatabilirsin?',
      'Hangi bilimsel problem üzerine yıllarca çalışmaktan sıkılmazsın?'
    ]
  },
  social_human: {
    title: 'İnsan & Toplum Odaklı Rehber',
    badge: 'Sosyal & Empatik',
    summary: 'İnsan davranışlarını anlama, empati kurma ve toplumsal fayda üretme arzun çok yüksek. İletişim becerilerin ve derin kavrayışın seni insan merkezli alanlarda vazgeçilmez kılar.',
    topInterests: [
      'Psikoloji, sosyoloji ve insan ilişkileri',
      'Eğitim, rehberlik ve bireysel gelişim modelleri',
      'Toplumsal adalet, etik ve sivil toplum projeleri'
    ],
    skillsToDiscover: [
      'Empati kurarken duygusal sınırları koruyabilme (Tükenmişliği önleme)',
      'Veriye dayalı analiz ve bilimsel araştırma metodolojisi',
      'Kriz anlarında objektif ve rasyonel karar alabilme'
    ],
    careerGroups: [
      'Psikoloji, Rehberlik ve Psikolojik Danışmanlık (PDR)',
      'Hukuk, İnsan Hakları ve Uluslararası İlişkiler',
      'Tıp, Sağlık Bilimleri ve Sosyal Hizmetler',
      'İnsan Kaynakları Yönetimi ve Eğitim Tasarımı'
    ],
    growthQuestions: [
      'Başkalarına yardım ederken kendi zihinsel ve duygusal dengeni nasıl koruyorsun?',
      'Bireysel sorunlara mı, yoksa toplumsal sistemik problemlere mi odaklanmak seni daha çok motive ediyor?',
      'Farklı düşünen insanlarla uzlaşma zeminini nasıl inşa edebilirsin?'
    ]
  },
  creative_art: {
    title: 'Yaratıcı & Vizyoner Tasarımcı',
    badge: 'Yaratıcı & Estetik',
    summary: 'Özgün fikirler üretmek, estetik ve görsel algıyı harmanlamak ve kalıpların dışına çıkmak senin doğanda var. Standart çözümler yerine kendi imzanı taşıyan yolları keşfetmeyi seviyorsun.',
    topInterests: [
      'Mimarlık, iç mimarlık ve mekan tasarımı',
      'Görsel iletişim, dijital sanat ve animasyon',
      'Yazarlık, hikâye anlatıcılığı ve medya üretimi'
    ],
    skillsToDiscover: [
      'Yaratıcı fikirleri zamanında ve disiplinli bir plana bağlama',
      'Kullanıcı ihtiyaçları ve pazar gerçekleriyle estetiği dengeleme',
      'Geri bildirimleri kişiselleştirmeden gelişime dönüştürebilme'
    ],
    careerGroups: [
      'Mimarlık ve Şehir Planlama',
      'Endüstriyel Tasarım ve Dijital Ürün (UI/UX) Tasarımı',
      'Görsel İletişim, Reklamcılık ve Yeni Medya',
      'Film, Sahne Sanatları ve İçerik Yönetimi'
    ],
    growthQuestions: [
      'Tasarımlarının veya fikirlerinin bir amaca hizmet etmesi senin için ne kadar önemli?',
      'İlham gelmesini beklemeden her gün düzenli üretme disiplinini nasıl kurabilirsin?',
      'Hangi yaratıcı eserin altına gururla imzanı atmak istersin?'
    ]
  },
  enterprising_biz: {
    title: 'Girişimci & Stratejik Lider',
    badge: 'Girişimci & Stratejik',
    summary: 'İnisiyatif alma, insanları ortak bir amaç etrafında toplama ve fikirleri somut projelere dönüştürme enerjin çok yüksek. Dinamik, rekabetçi ve sonuç odaklı ortamlarda parlıyorsun.',
    topInterests: [
      'Girişimcilik, iş modelleri ve start-up ekosistemi',
      'Ekonomi, finans ve küresel piyasalar',
      'Liderlik, stratejik yönetim ve organizasyon'
    ],
    skillsToDiscover: [
      'Aktif dinleme ve ekip üyelerinin fikirlerine alan açma',
      'Uzun vadeli stratejik sabır ve detaylı risk analizi',
      'Başarısızlıklardan sonra esneklikle yeniden plan yapabilme'
    ],
    careerGroups: [
      'İşletme, Ekonomi ve Uluslararası Ticaret',
      'Teknoloji Girişimciliği ve Ürün Yönetimi',
      'Pazarlama Stratejisi ve Kurumsal İletişim',
      'Yönetim Danışmanlığı ve Finansal Analistlik'
    ],
    growthQuestions: [
      'Sadece sonuca ulaşmak mı, yoksa ekibinle birlikte yol almak mı sana daha çok doyum veriyor?',
      'Risk alırken hangi somut verilerden ve içgörülerden besleniyorsun?',
      'Gelecekte çözmek istediğin en büyük küresel iş veya toplum problemi nedir?'
    ]
  }
};

const BNOCareerOrientationTestPage: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'test' | 'result'>('intro');
  const [studentName, setStudentName] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [resultProfile, setResultProfile] = useState<ProfileResult | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [parentPhone, setParentPhone] = useState('');
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);

  const startTest = () => {
    setStep('test');
    setCurrentQuestionIndex(0);
  };

  const handleSelectOption = (scoreKey: string) => {
    const updatedAnswers = {
      ...answers,
      [TEST_QUESTIONS[currentQuestionIndex].id]: scoreKey
    };
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < TEST_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate dominant profile
      const counts: Record<string, number> = {
        tech_analytical: 0,
        social_human: 0,
        creative_art: 0,
        enterprising_biz: 0
      };

      (Object.values(updatedAnswers) as string[]).forEach((key: string) => {
        if (key in counts) {
          counts[key]++;
        }
      });

      let dominantKey = 'tech_analytical';
      let maxCount = -1;
      Object.entries(counts).forEach(([k, val]) => {
        if (val > maxCount) {
          maxCount = val;
          dominantKey = k;
        }
      });

      setResultProfile(PROFILE_DEFINITIONS[dominantKey]);
      setStep('result');
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setResultProfile(null);
    setStep('intro');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentPhone) return;

    try {
      const nameParts = studentName.trim().split(' ');
      const firstName = nameParts[0] || (studentName.trim() || 'Öğrenci');
      const lastName = nameParts.slice(1).join(' ') || '';

      LeadCrmService.createLead({
        studentFirstName: firstName,
        studentLastName: lastName,
        parentName: `${firstName} Velisi`,
        parentRelation: 'Diğer',
        parentPhone: parentPhone.trim(),
        classLevel: 'Lise Mezun' as any,
        studentNeeds: ['Meslek seçimi konusunda kararsız'],
        preferredContactChannel: 'WhatsApp',
        interestedPrograms: ['Kariyer Danışmanlığı', 'Öğrenci Koçluğu'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        lastCallNote: `[BNO MESLEK VE YÖNELİM TESTİ ÖN DEĞERLENDİRME]\nBaskın Keşif Profili: ${resultProfile?.title || 'Genel'}`
      });
    } catch {
      // ignore
    }

    setConsultationSubmitted(true);
  };

  const activeQuestion = TEST_QUESTIONS[currentQuestionIndex];
  const progressPercent = Math.round(((currentQuestionIndex + 1) / TEST_QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link to="/" className="hover:text-brand-purple transition">Ana Sayfa</Link>
          <span>/</span>
          <Link to="/bno" className="hover:text-brand-purple transition">BNO – Büyüyünce Ne Olacaksın?</Link>
          <span>/</span>
          <span className="text-brand-purple">Meslek ve Yönelim Testi</span>
        </div>

        {/* 1. GİRİŞ EKRANI */}
        {step === 'intro' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-brand-purple text-xs font-black uppercase tracking-widest border border-purple-200">
                <Compass className="w-3.5 h-3.5 text-brand-orange" />
                <span>BNO Ön Keşif Çalışması</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Kendini Tanımakla <br />
                <span className="text-brand-purple underline decoration-purple-300">Başla</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
                "İlgi alanların, güçlü yönlerin ve çalışma tercihlerin geleceğini planlarken sana yol gösterebilir. Bu kısa keşif çalışmasıyla kendin hakkında düşünmeye başla."
              </p>
            </div>

            {/* 6 Değerlendirme Alanı Rozetleri */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest block text-center">
                Değerlendirme Alanları
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: 'İlgi Alanları', icon: Target, color: 'text-purple-600 bg-purple-50 border-purple-100' },
                  { label: 'Güçlü Yönler', icon: Award, color: 'text-amber-600 bg-amber-50 border-amber-100' },
                  { label: 'Çalışma ve Öğrenme Tercihleri', icon: BookOpen, color: 'text-blue-600 bg-blue-50 border-blue-100' },
                  { label: 'Kişisel Değerler', icon: Heart, color: 'text-rose-600 bg-rose-50 border-rose-100' },
                  { label: 'Sosyal & Bireysel Çalışma', icon: Users, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
                  { label: 'Yaratıcılık & Problem Çözme', icon: Lightbulb, color: 'text-orange-600 bg-orange-50 border-orange-100' }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className={`p-3.5 rounded-2xl border flex items-center gap-2.5 ${item.color}`}>
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-bold text-slate-800 leading-snug">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Bilimsel Sınır / Ön Keşif Uyarısı */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs leading-relaxed flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-black text-amber-800 mb-0.5">Önemli Şeffaflık Notu:</strong>
                  Bu çalışma bilimsel olarak doğrulanmış bir psikometrik test, klinik tanı veya kesin meslek uygunluğu sonucu üretmez. Sonuçlar yalnızca öğrencinin kendini keşfetmesine ve geleceğini planlarken düşünmesine yardımcı olan bir ön değerlendirme niteliğindedir.
                </div>
              </div>

              {/* Öğrenci Adı (Opsiyonel) & Başlama Butonu */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="w-full sm:w-72">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Adın Soyadın (Opsiyonel)"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Üyelik veya hesap oluşturma gerekmez.</span>
                </div>

                <button
                  type="button"
                  onClick={startTest}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <span>Keşif Çalışmasına Başla</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. TEST SORULARI ADIMI */}
        {step === 'test' && activeQuestion && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-8 animate-in fade-in duration-200">
            {/* Soru Üst Bilgisi & İlerleme Çubuğu */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="text-brand-purple font-black">
                  Soru {currentQuestionIndex + 1} / {TEST_QUESTIONS.length}
                </span>
                <span className="bg-purple-50 text-brand-purple px-2.5 py-0.5 rounded-full border border-purple-100 text-[11px]">
                  {activeQuestion.dimensionLabel}
                </span>
              </div>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-brand-purple to-brand-orange transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Soru Metni */}
            <div className="py-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 leading-snug">
                {activeQuestion.text}
              </h2>
            </div>

            {/* Seçenekler */}
            <div className="space-y-3">
              {activeQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(option.scoreKey)}
                  className="w-full p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-brand-purple hover:bg-purple-50/50 transition-all text-left flex items-start gap-3.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-xl bg-slate-100 group-hover:bg-brand-purple group-hover:text-white flex items-center justify-center font-black text-xs text-slate-600 shrink-0 transition-colors">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-purple-950 leading-relaxed pt-0.5">
                    {option.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Alt Kontroller */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
              {currentQuestionIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
                  className="flex items-center gap-1.5 hover:text-brand-purple transition cursor-pointer font-bold"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Önceki Soru</span>
                </button>
              ) : <div />}

              <button
                type="button"
                onClick={handleRestart}
                className="hover:text-rose-600 transition flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Testi Baştan Başlat</span>
              </button>
            </div>
          </div>
        )}

        {/* 3. SONUÇ EKRANI */}
        {step === 'result' && resultProfile && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Yazdırma Anteti */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-8">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <Logo className="max-w-[200px] h-auto" />
                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-black text-brand-orange uppercase tracking-wider block">
                    BNO Ön Keşif Raporu
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    {studentName ? `${studentName} — Kişisel Keşif Özeti` : 'Öğrenci Yönelim Ön Değerlendirmesi'}
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    Tarih: {new Date().toLocaleDateString('tr-TR')}
                  </span>
                </div>
              </div>

              {/* Baskın Profil Kartı */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-orange-50 border border-purple-200/90 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-brand-purple text-white uppercase tracking-wider">
                    {resultProfile.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-bold">• Ön Keşif Sonucu</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {resultProfile.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {resultProfile.summary}
                </p>
              </div>

              {/* 4 Boyutlu Sonuç Kırılımı */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Öne Çıkan İlgi Alanları */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-purple-700 uppercase tracking-wider">
                    <Target className="w-4 h-4 text-brand-purple" />
                    <span>Öne Çıkan İlgi Alanları</span>
                  </div>
                  <ul className="space-y-2">
                    {resultProfile.topInterests.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-brand-purple shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Keşfedebileceği Beceri Alanları */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-700 uppercase tracking-wider">
                    <Award className="w-4 h-4 text-brand-orange" />
                    <span>Keşfedebileceği Beceri Alanları</span>
                  </div>
                  <ul className="space-y-2">
                    {resultProfile.skillsToDiscover.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Araştırabileceği Meslek Grupları */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-blue-700 uppercase tracking-wider">
                    <Compass className="w-4 h-4 text-blue-600" />
                    <span>Araştırabileceği Meslek Grupları</span>
                  </div>
                  <ul className="space-y-2">
                    {resultProfile.careerGroups.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Kendine Sorabileceği Gelişim Soruları */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-rose-700 uppercase tracking-wider">
                    <Lightbulb className="w-4 h-4 text-rose-600" />
                    <span>Kendine Sorabileceğin Gelişim Soruları</span>
                  </div>
                  <ul className="space-y-2">
                    {resultProfile.growthQuestions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium leading-relaxed">
                        <span className="text-rose-500 font-black shrink-0">?</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Rapor Eylemleri (Yazdır & Paylaş) */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Yeniden Çöz</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-brand-purple" />
                    <span>Raporu Yazdır / PDF</span>
                  </button>
                </div>
              </div>
            </div>

            {/* SONUÇ ALTI RESMİ YÖNLENDİRME & ÖN GÖRÜŞME ÇAĞRISI */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl">
              <div className="space-y-1">
                <span className="text-brand-orange text-xs font-black uppercase tracking-wider">
                  BNO Kariyer Gelişim Programı
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                  "Bu çalışma bir başlangıçtır. İlgi alanlarını ve kariyer seçeneklerini daha kapsamlı değerlendirmek için BNO Kariyer Gelişim Programı kapsamında bireysel görüşme planlayabilirsin."
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[11px] text-slate-400 font-medium">
                  Uzman eğitim koçlarımızla ücretsiz ön değerlendirme randevusu oluşturun.
                </span>

                <button
                  type="button"
                  onClick={() => setIsConsultationModalOpen(true)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>BNO Ön Görüşme Talep Et</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: BNO Ön Görüşme */}
        {isConsultationModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 sm:p-8 relative">
              <button
                type="button"
                onClick={() => { setIsConsultationModalOpen(false); setConsultationSubmitted(false); }}
                className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              {consultationSubmitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Ön Görüşme Talebiniz Alındı!</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Eğitim koordinatörümüz 24 saat içinde sizinle iletişime geçerek bireysel kariyer değerlendirme randevunuzu oluşturacaktır.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setIsConsultationModalOpen(false); setConsultationSubmitted(false); }}
                    className="px-6 py-2.5 rounded-xl bg-brand-purple text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Tamam
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConsultationSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-brand-purple uppercase tracking-wider">
                      BNO Kariyer Gelişim Programı
                    </span>
                    <h3 className="text-xl font-black text-slate-900">
                      BNO Ön Görüşme Talep Et
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Öğrencinin güçlü yönlerini, ilgi alanlarını ve sınav hedeflerini derinlemesine değerlendirmek için ücretsiz randevu planlayın.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Öğrencinin Adı Soyadı
                    </label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Örn: Ece Demir"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      İletişim / Veli Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      required
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    Bireysel Görüşme Randevusu Oluştur
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default BNOCareerOrientationTestPage;
