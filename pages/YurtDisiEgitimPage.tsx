import React, { useState } from 'react';
import { 
  Globe, GraduationCap, Compass, Plane, FileText, 
  Target, MapPin, Calendar, Award, CheckCircle2, 
  ArrowRight, ChevronDown, Check, Clock, Send, 
  School, Users, BookOpen, Sparkles, Phone, 
  MessageSquare, ShieldCheck, HelpCircle, Briefcase, 
  Languages, ExternalLink, Layers, FileCheck, 
  ArrowDown, Building2, Search, Milestone
} from 'lucide-react';
import Logo from '../components/Logo';
import AcademixLogo from '../components/AcademixLogo';
import { LeadCrmService } from '../services/leadCrmService';

export const YurtDisiEgitimPage: React.FC = () => {
  // Accordion state for FAQs
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form state
  const [formData, setFormData] = useState({
    studentName: '',
    grade: '11. Sınıf',
    age: '17',
    parentName: '',
    phone: '',
    email: '',
    intendedMajor: '',
    intendedCountry: '',
    languageLevel: 'B2 (Orta - İleri)',
    graduationYear: '2026',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const scrollToForm = () => {
    const el = document.getElementById('on-gorusme-formu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const sParts = formData.studentName.trim().split(' ');
      const studentFirstName = sParts[0] || 'Öğrenci';
      const studentLastName = sParts.slice(1).join(' ') || 'Adayı';

      const pParts = formData.parentName.trim().split(' ');
      const parentFirstName = pParts[0] || 'Veli';

      LeadCrmService.createLead({
        studentFirstName,
        studentLastName,
        classLevel: (formData.grade as any) || '11. Sınıf',
        age: parseInt(formData.age, 10) || 17,
        parentName: formData.parentName.trim(),
        parentRelation: 'Anne',
        parentPhone: formData.phone.trim(),
        whatsappPhone: formData.phone.trim(),
        parentEmail: formData.email?.trim() || '',
        preferredContactChannel: 'Telefon',
        interestedPrograms: ['Yurt Dışı Eğitim', 'Yurtdışı Eğitim Danışmanlığı'],
        leadSource: 'Web Sitesi',
        initialContactChannel: 'Web Sitesi Formu',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactTime: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        initialContactInitiator: 'Veli Aradı',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        studentNeeds: ['Kariyer Danışmanlığı' as any, 'Diğer'],
        lastCallNote: `[YURT DIŞI EĞİTİM ÖN GÖRÜŞME TALEBİ] 
Bölüm: ${formData.intendedMajor || 'Belirtilmedi'} | 
Ülke: ${formData.intendedCountry || 'Belirtilmedi'} | 
Dil Seviyesi: ${formData.languageLevel} | 
Mezuniyet Yılı: ${formData.graduationYear} | 
Ek Not: ${formData.notes || 'Yok'}`
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Lead kaydı hatası:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Timeline steps
  const roadmapSteps = [
    {
      step: '01',
      title: 'Kendini Tanı',
      desc: 'İlgi alanlarını, güçlü yönlerini, akademik becerilerini ve kariyer beklentilerini değerlendir.',
      icon: <Compass className="w-5 h-5 text-purple-600" />,
      tag: 'Öz Değerlendirme'
    },
    {
      step: '02',
      title: 'Hedefini Belirle',
      desc: 'Okumak istediğin bölüm ve kariyer alanlarıyla ilgili seçenekleri netleştir.',
      icon: <Target className="w-5 h-5 text-orange-500" />,
      tag: 'Bölüm Seçimi'
    },
    {
      step: '03',
      title: 'Ülke ve Üniversite Araştır',
      desc: 'Akademik hedeflerine, bütçene ve beklentilerine uygun eğitim seçeneklerini karşılaştır.',
      icon: <Globe className="w-5 h-5 text-blue-600" />,
      tag: 'Rotalar & Bütçe'
    },
    {
      step: '04',
      title: 'Giriş Koşullarını Öğren',
      desc: 'Üniversitelerin akademik koşullarını, dil yeterliliklerini ve varsa ek sınav gerekliliklerini kontrol et.',
      icon: <FileCheck className="w-5 h-5 text-emerald-600" />,
      tag: 'Kabul Kriterleri'
    },
    {
      step: '05',
      title: 'Başvuru Takvimini Oluştur',
      desc: 'Sınav, belge ve üniversite başvuru tarihlerini önceden planla.',
      icon: <Calendar className="w-5 h-5 text-amber-500" />,
      tag: 'Zaman Yönetimi'
    },
    {
      step: '06',
      title: 'Belgelerini Hazırla',
      desc: 'Transkript, diploma, dil belgesi, motivasyon mektubu, referans veya portfolyo gibi gerekli belgeleri hazırla.',
      icon: <FileText className="w-5 h-5 text-rose-500" />,
      tag: 'Dosya & Evrak'
    },
    {
      step: '07',
      title: 'Başvurularını Tamamla',
      desc: 'Başvuruları eksiksiz ve zamanında gerçekleştir.',
      icon: <Send className="w-5 h-5 text-indigo-600" />,
      tag: 'Resmi Başvuru'
    },
    {
      step: '08',
      title: 'Kabul Sonrası Süreci Planla',
      desc: 'Kabul sonrası kayıt, konaklama, vize ve seyahat planlamasına geç.',
      icon: <Plane className="w-5 h-5 text-teal-600" />,
      tag: 'Vize & Yerleşim'
    }
  ];

  // Support cards
  const supportCards = [
    {
      title: 'Öğrenci Profil Değerlendirmesi',
      desc: 'Akademik geçmiş, yabancı dil düzeyi ve öğrencinin güçlü yönlerinin analizi.',
      icon: <Users className="w-5 h-5 text-purple-600" />
    },
    {
      title: 'Bölüm ve Kariyer Yönlendirmesi',
      desc: 'Geleceğin meslekleri ve öğrencinin yetenekleriyle örtüşen bölümlerin belirlenmesi.',
      icon: <Compass className="w-5 h-5 text-orange-500" />
    },
    {
      title: 'Ülke Seçeneklerinin Değerlendirilmesi',
      desc: 'Eğitim modeli, yaşam giderleri ve bütçeye en uygun ülke dengesinin kurulması.',
      icon: <Globe className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Üniversite Araştırması',
      desc: 'Bölüm kalitesi, kampüs olanakları ve mezuniyet kazanımlarına göre liste oluşturma.',
      icon: <Building2 className="w-5 h-5 text-emerald-600" />
    },
    {
      title: 'Giriş Koşullarının İncelenmesi',
      desc: 'Akademik not ortalaması, dil puanı ve program şartlarının netleştirilmesi.',
      icon: <FileCheck className="w-5 h-5 text-rose-500" />
    },
    {
      title: 'Başvuru Takvimi Oluşturma',
      desc: 'Erken başvuru, normal dönem ve burs son tarihlerinin adım adım takvimlendirilmesi.',
      icon: <Calendar className="w-5 h-5 text-amber-600" />
    },
    {
      title: 'Belge Sürecinin Planlanması',
      desc: 'Transkript, motivasyon mektubu, CV ve referansların zamanında toparlanması.',
      icon: <FileText className="w-5 h-5 text-teal-600" />
    },
    {
      title: 'Genel Başvuru Yönlendirmesi',
      desc: 'Sürecin her aşamasında doğru adımları atarak stres ve belirsizlikleri ortadan kaldırma.',
      icon: <ShieldCheck className="w-5 h-5 text-indigo-600" />
    }
  ];

  // FAQ items
  const faqs = [
    {
      q: 'Yurt dışında üniversite okumak için ne zaman hazırlanmaya başlamalıyım?',
      a: 'Mümkün olduğunca erken başlamak avantajlıdır. Ancak öğrencinin bulunduğu sınıfa ve hedeflerine göre her aşamada uygun bir plan oluşturulabilir.'
    },
    {
      q: 'Hangi ülkenin benim için uygun olduğunu nasıl belirleyebilirim?',
      a: 'Akademik profil, bütçe, bölüm tercihi, yabancı dil seviyesi ve kariyer hedefleri birlikte değerlendirilmelidir.'
    },
    {
      q: 'Yurt dışında okumak için mutlaka sınava girmek gerekir mi?',
      a: 'Her üniversite ve bölümün koşulları farklıdır. Bazı programlarda yabancı dil yeterliliği veya ek sınavlar gerekebilir.'
    },
    {
      q: 'Bölümümü bilmiyorsam yine de danışmanlık alabilir miyim?',
      a: 'Evet. Sürecin önemli parçalarından biri öğrencinin ilgi alanlarını, güçlü yönlerini ve kariyer seçeneklerini değerlendirmektir.'
    },
    {
      q: 'Üniversite kabulü garanti edilir mi?',
      a: 'Hayır. Kabul kararları üniversitelerin kendi değerlendirme süreçlerine bağlıdır. Danışmanlık hizmeti doğru planlama, araştırma ve başvuru sürecinin yönetilmesini destekler.'
    }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-purple-100 selection:text-purple-900">
      
      {/* ========================================================
          1. HERO ALANI
      ======================================================== */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-slate-100 bg-gradient-to-b from-purple-50/40 via-white to-white overflow-hidden">
        
        {/* Arka plan dekoratif hafif daireler */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none opacity-40">
          <div className="absolute -top-10 left-1/4 w-72 h-72 rounded-full bg-purple-200/50 blur-3xl" />
          <div className="absolute top-10 right-1/4 w-80 h-80 rounded-full bg-orange-200/40 blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
          
          {/* Rozet */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-purple-200/80 shadow-xs text-xs font-semibold text-purple-900">
            <Globe className="w-3.5 h-3.5 text-purple-600" />
            <span>Eğitsel İşler Akademisi • Yurt Dışı Eğitim Yolculuğu</span>
          </div>

          {/* Başlık ve Alt Başlık */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Yurt Dışında Eğitim
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-brand-purple">
              Doğru ülke, doğru bölüm ve doğru üniversite için ilk adımı birlikte atalım.
            </p>
          </div>

          {/* Açıklama */}
          <p className="text-base sm:text-lg text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed">
            Yurt dışında üniversite okumak birçok öğrenci için heyecan verici bir hedef olabilir. Ancak bu süreç yalnızca bir üniversite seçmekten ibaret değildir.
            <br /><br />
            Öğrencinin kendisini tanıması, hedefini belirlemesi, akademik durumunu değerlendirmesi, uygun bölüm ve üniversiteleri araştırması, başvuru koşullarını öğrenmesi ve bütün süreci doğru zamanda planlaması gerekir.
            <br /><br />
            <span className="font-semibold text-slate-900">Eğitsel İşler Akademisi</span> olarak öğrencilerin bu yolculuğa daha bilinçli başlamalarına yardımcı oluyoruz.
          </p>

          {/* CTA Butonları */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={scrollToForm}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-purple hover:bg-purple-800 text-white font-bold text-sm sm:text-base shadow-md shadow-purple-500/20 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Ön Görüşme Talep Et</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Alt Hızlı Özellikler */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-600 font-medium">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/70">
              <GraduationCap className="w-3.5 h-3.5 text-purple-600" />
              Lise ve Üniversite Seviyesi
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/70">
              <Milestone className="w-3.5 h-3.5 text-orange-500" />
              Kişiye Özel Yol Haritası
            </span>
            <a
              href="https://www.academix.com.tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs hover:border-indigo-300 transition-colors"
            >
              <span className="text-[11px] font-semibold text-slate-500">Stratejik Partner:</span>
              <AcademixLogo showSubtitle={false} size="sm" />
            </a>
          </div>

        </div>
      </section>


      {/* ========================================================
          2. NEREDEN BAŞLAMALIYIM? (4 İkonlu Kart)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider">
              <span>İlk Sorular</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Yurt Dışında Eğitim İçin Nereden Başlamalıyım?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              Her öğrencinin akademik durumu, hedefleri, ilgi alanları ve beklentileri farklıdır. Bu nedenle yurt dışı eğitim sürecine başlamadan önce bazı temel soruların cevaplanması gerekir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* Kart 1 */}
            <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-purple-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                1. Ne okumak istiyorum?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Öğrencinin ilgisini çeken bölümler ve kariyer alanları değerlendirilir.
              </p>
            </div>

            {/* Kart 2 */}
            <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-orange-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                2. Nerede okumak istiyorum?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Eğitim sistemi, bütçe, yaşam koşulları ve öğrencinin beklentilerine göre ülke seçenekleri değerlendirilir.
              </p>
            </div>

            {/* Kart 3 */}
            <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-blue-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                3. Akademik profilim ne durumda?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Notlar, ders geçmişi, yabancı dil seviyesi ve varsa sınav sonuçları gözden geçirilir.
              </p>
            </div>

            {/* Kart 4 */}
            <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-emerald-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                4. Hangi üniversiteler bana uygun?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Öğrencinin akademik profiline ve hedeflerine uygun üniversite seçenekleri araştırılır.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          3. YURT DIŞI EĞİTİM YOL HARİTASI (Büyük Timeline)
      ======================================================== */}
      <section className="py-16 sm:py-24 bg-slate-50/60 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-orange-50 text-orange-700 text-xs font-bold uppercase tracking-wider">
              <span>Adım Adım Süreç</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
              Yurt Dışı Eğitim Yolculuğu
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal">
              Fikirden kabule ve kayıt sonrasına kadar izlenen 8 temel aşamalı yol haritası.
            </p>
          </div>

          {/* Timeline Grid / Listesi */}
          <div className="relative">
            {/* Orta Dikey Çizgi (Desktop) */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 -translate-x-1/2" />

            <div className="space-y-6 sm:space-y-8">
              {roadmapSteps.map((item, idx) => {
                const isEven = idx % 2 === 1;
                return (
                  <div key={idx} className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    
                    {/* Kart İçeriği */}
                    <div className="w-full md:w-[45%]">
                      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold text-brand-purple bg-purple-50 px-2.5 py-1 rounded-md">
                            ADIM {item.step}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-400">
                            {item.tag}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                          <span>{item.title}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Merkez Rozet (Desktop) */}
                    <div className="hidden md:flex w-[10%] items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-purple-600 shadow-sm flex items-center justify-center z-10">
                        {item.icon}
                      </div>
                    </div>

                    {/* Karşı boşluk */}
                    <div className="hidden md:block md:w-[45%]" />

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>


      {/* ========================================================
          4. HANGİ KONULARDA DESTEK ALABİLİRSİNİZ? (8 Kart)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Yurt Dışı Eğitim Planlamasında Size Nasıl Destek Oluyoruz?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              Amaç öğrencinin karşısına yüzlerce seçenek çıkarmak değil, kendisine uygun seçenekleri daha bilinçli şekilde değerlendirebilmesini sağlamaktır.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {supportCards.map((card, i) => (
              <div key={i} className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-purple-300 transition-all space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
                  {card.icon}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ========================================================
          5. HANGİ BELGELER GEREKEBİLİR? (Bilgilendirme Kutusu)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-slate-50/50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <span>Evrak Rehberi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Başvuru Sürecinde Hangi Belgeler İstenebilir?
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              Genel olarak üniversiteler öğrencilerden şu belgelerin bazılarını talep edebilir:
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {[
                { title: 'Lise Transkripti', desc: 'Not döküm belgesi' },
                { title: 'Diploma / Öğrenci Belgesi', desc: 'Mezuniyet veya aktif eğitim' },
                { title: 'Yabancı Dil Yeterlilik Belgesi', desc: 'IELTS, TOEFL, Duolingo vb.' },
                { title: 'Motivasyon Mektubu', desc: 'SOP / Statement of Purpose' },
                { title: 'Referans Mektubu', desc: 'Öğretmen tavsiye mektupları' },
                { title: 'Özgeçmiş (CV)', desc: 'Akademik ve sosyal aktiviteler' },
                { title: 'Portfolyo', desc: 'Sanat, tasarım & mimarlık için' },
                { title: 'Sınav Sonuçları', desc: 'Gerekli uluslararası sınavlar' },
                { title: 'Pasaport', desc: 'Geçerlilik süresi uygun kimlik' }
              ].map((doc, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/70 border border-slate-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{doc.title}</h4>
                    <p className="text-[11px] text-slate-500">{doc.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 leading-relaxed text-center font-medium">
              💡 <strong>Not:</strong> Gerekli belgeler ülkeye, üniversiteye ve bölüme göre değişiklik gösterebilir.
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          6. SINAVLAR KONUSUNDA GENEL BİLGİ
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider">
            <span>Sınav Planlaması</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Sınavlara Hazırlık Ne Zaman Planlanmalı?
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Yurt dışındaki üniversitelerin bazıları yabancı dil yeterlilik belgesi veya ek sınav sonuçları isteyebilir. Öğrencinin hangi sınavlara ihtiyaç duyacağı hedeflediği ülke, üniversite ve bölüme göre değişir.
            <br /><br />
            Bu nedenle sınav hazırlığına başlamadan önce hedeflerin belirlenmesi ve üniversite koşullarının incelenmesi önemlidir.
          </p>

          {/* Vurgu Kutusu */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-50 via-white to-orange-50 border border-purple-200/80 space-y-1.5">
            <h4 className="text-base sm:text-lg font-bold text-slate-950">
              Her öğrenci aynı sınavlara girmez.
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Doğru sınav planı, doğru üniversite hedefi belirlendikten sonra oluşturulur.
            </p>
          </div>

        </div>
      </section>


      {/* ========================================================
          7. NE ZAMAN BAŞLAMALIYIM? (3 Kart)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-slate-50/50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Yurt Dışı Eğitim Planlamasına Ne Zaman Başlanmalı?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal">
              Lise dönemlerine göre önerilen stratejik hazırlık adımları.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Kart 1: 9-10 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-md">
                  9.–10. Sınıf
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Keşif ve Hazırlık
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0" />
                  Kendini tanıma
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0" />
                  Bölüm ve kariyer araştırması
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0" />
                  Yabancı dil gelişimi
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0" />
                  Akademik profil oluşturma
                </li>
              </ul>
            </div>

            {/* Kart 2: 11 */}
            <div className="p-6 rounded-3xl bg-white border-2 border-purple-300 shadow-sm space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md">
                  11. Sınıf
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Hedefleri Netleştirme
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange-500 shrink-0" />
                  Ülke ve bölüm seçenekleri
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange-500 shrink-0" />
                  Üniversite araştırması
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange-500 shrink-0" />
                  Gerekli sınavların planlanması
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange-500 shrink-0" />
                  Başvuru takvimi hazırlığı
                </li>
              </ul>
            </div>

            {/* Kart 3: 12 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                  12. Sınıf
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Başvuru Dönemi
                </h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  Üniversite listesinin kesinleştirilmesi
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  Belgelerin hazırlanması
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  Başvuruların tamamlanması
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  Kabul süreçlerinin takip edilmesi
                </li>
              </ul>
            </div>

          </div>

          <p className="text-xs text-center text-slate-500 font-normal">
            💡 <em>Daha geç başlayan öğrenciler için de durum değerlendirmesi yapılarak uygun bir yol haritası oluşturulabilir.</em>
          </p>

        </div>
      </section>


      {/* ========================================================
          8. DOĞRU ÜNİVERSİTE NE DEMEKTİR?
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              En İyi Üniversite Değil, Sana En Uygun Üniversite
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal">
              Üniversite seçiminde yalnızca sıralamalara bakmak yeterli değildir. Doğru seçim yapılırken şu başlıkların birlikte değerlendirilmesi gerekir:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {[
              { title: 'Bölümün İçeriği', icon: <BookOpen className="w-4 h-4 text-purple-600" /> },
              { title: 'Akademik Giriş Koşulları', icon: <FileCheck className="w-4 h-4 text-orange-500" /> },
              { title: 'Öğrencinin Profili', icon: <Users className="w-4 h-4 text-blue-600" /> },
              { title: 'Eğitim Dili', icon: <Languages className="w-4 h-4 text-emerald-600" /> },
              { title: 'Eğitim Maliyeti', icon: <Award className="w-4 h-4 text-amber-600" /> },
              { title: 'Yaşam Koşulları', icon: <MapPin className="w-4 h-4 text-rose-500" /> },
              { title: 'Kariyer Hedefleri', icon: <Target className="w-4 h-4 text-indigo-600" /> },
              { title: 'Mezuniyet Sonrası Planlar', icon: <Briefcase className="w-4 h-4 text-teal-600" /> }
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 text-center space-y-2">
                <div className="w-8 h-8 rounded-lg bg-white shadow-2xs mx-auto flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-800">{item.title}</h4>
              </div>
            ))}
          </div>

          {/* Vurgu */}
          <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-200 text-center">
            <p className="text-sm sm:text-base font-semibold text-purple-950">
              “Amacımız öğrencinin yalnızca bir üniversiteye girmesi değil, kendisine uygun bir eğitim yoluna yönelmesidir.”
            </p>
          </div>

        </div>
      </section>


      {/* ========================================================
          9. ÇÖZÜM ORTAĞIMIZ (ACADEMIX)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="p-8 sm:p-12 rounded-3xl bg-white border-2 border-purple-200/80 shadow-md space-y-6 text-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider">
              <span>Kurumsal İş Birliği</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Yurt Dışı Eğitim Çözüm Ortağımız
              </h2>
              <div className="text-xl font-bold text-purple-700 tracking-wide">
                ACADEMIX Yurtdışı Eğitim Danışmanlık
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
              Yurt dışı eğitim danışmanlığı ve başvuru süreçlerinde çözüm ortağımız <strong>ACADEMIX</strong> ile birlikte çalışıyoruz.
              <br /><br />
              <strong>Eğitsel İşler Akademisi</strong> öğrencinin hedeflerini, bölüm ve kariyer yönelimini anlamaya ve doğru eğitim rotasını oluşturmaya yardımcı olur.
              <br /><br />
              Yurt dışı üniversite, başvuru ve danışmanlık süreçleri ihtiyaç halinde <strong>ACADEMIX</strong> ile koordineli şekilde yürütülür.
            </p>

            <div className="pt-2">
              <a
                href="https://www.academix.com.tr/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-purple-900 hover:bg-purple-950 text-white font-bold text-sm shadow-md transition-all group"
              >
                <span>ACADEMIX'i İncele</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          10. SIK SORULAN SORULAR
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              Yurt dışı eğitim süreci hakkında en çok merak edilen konular.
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
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-slate-900 hover:text-purple-700 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-purple-700' : ''}`} />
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
          11. SON CTA ALANI
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-slate-50 to-purple-50/30 border-b border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
            Yurt Dışında Eğitim Düşünüyorsunuz Ama Nereden Başlayacağınızı Bilmiyor Musunuz?
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            İlk adımda öğrencinin hedeflerini, akademik durumunu ve beklentilerini birlikte değerlendirebiliriz.
            <br /><br />
            Ülke, bölüm ve üniversite seçeneklerini konuşarak öğrenciye uygun bir yol haritası oluşturmaya başlayabiliriz.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={scrollToForm}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-purple hover:bg-purple-800 text-white font-bold text-sm sm:text-base shadow-md shadow-purple-500/20 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Ön Görüşme Talep Et</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================
          12. ÖN GÖRÜŞME FORMU
      ======================================================== */}
      <section id="on-gorusme-formu" className="py-16 sm:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          
          <div className="rounded-3xl bg-white border-2 border-slate-200/90 shadow-xl p-6 sm:p-10 space-y-6">
            
            <div className="text-center space-y-2 pb-2 border-b border-slate-100">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-50 text-brand-purple text-xs font-bold uppercase tracking-wider">
                <span>Ücretsiz Değerlendirme</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Ön Görüşme Talep Formu
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Bilgilerinizi iletin; akademik hedeflerinize ve profilinize uygun yurt dışı eğitim yol haritasını birlikte planlayalım.
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-10 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-emerald-950">
                    Talebiniz Başarıyla Alındı!
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed max-w-md mx-auto">
                    Teşekkür ederiz. Yurt dışı eğitim ön görüşme talebiniz alınmıştır. Sizinle en kısa sürede iletişime geçeceğiz.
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
                
                {/* Öğrenci Adı & Sınıf & Yaş */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Öğrenci Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      placeholder="Örn: Emir Yılmaz"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Sınıf / Seviye *
                    </label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    >
                      <option value="9. Sınıf">9. Sınıf</option>
                      <option value="10. Sınıf">10. Sınıf</option>
                      <option value="11. Sınıf">11. Sınıf</option>
                      <option value="12. Sınıf">12. Sınıf</option>
                      <option value="Mezun">Mezun</option>
                      <option value="Üniversite">Üniversite</option>
                    </select>
                  </div>
                </div>

                {/* Veli Adı & Telefon & E-posta */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Veli Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="Örn: Mehmet Yılmaz"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      E-posta Adresi
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ornek@mail.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Öğrenci Yaşı
                    </label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      placeholder="17"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Düşünülen Bölüm ve Ülke */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Yurt Dışında Okumayı Düşündüğü Bölüm
                    </label>
                    <input
                      type="text"
                      value={formData.intendedMajor}
                      onChange={(e) => setFormData({ ...formData, intendedMajor: e.target.value })}
                      placeholder="Örn: Bilgisayar Mühendisliği, İşletme, Hukuk..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Düşündüğü Ülke (Varsa)
                    </label>
                    <input
                      type="text"
                      value={formData.intendedCountry}
                      onChange={(e) => setFormData({ ...formData, intendedCountry: e.target.value })}
                      placeholder="Örn: Almanya, İtalya, Hollanda, İngiltere, ABD..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Yabancı Dil ve Mezuniyet Yılı */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Yabancı Dil Seviyesi
                    </label>
                    <select
                      value={formData.languageLevel}
                      onChange={(e) => setFormData({ ...formData, languageLevel: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    >
                      <option value="A1 - A2 (Başlangıç)">A1 - A2 (Başlangıç)</option>
                      <option value="B1 (Orta Düzey)">B1 (Orta Düzey)</option>
                      <option value="B2 (Orta - İleri)">B2 (Orta - İleri)</option>
                      <option value="C1 - C2 (İleri / Akıcı)">C1 - C2 (İleri / Akıcı)</option>
                      <option value="IELTS / TOEFL Belgesi Var">IELTS / TOEFL Belgesi Var</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Lise Mezuniyet Yılı
                    </label>
                    <select
                      value={formData.graduationYear}
                      onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    >
                      <option value="2025">2025</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                      <option value="2028">2028</option>
                      <option value="Mezun Oldu">Mezun Oldu</option>
                    </select>
                  </div>
                </div>

                {/* Ek Not */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Ek Not veya Sorularınız (Opsiyonel)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Öğrencinin okul durumu, not ortalaması veya danışmak istediğiniz özel konular..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit Butonu */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-brand-purple hover:bg-purple-800 text-white font-bold text-sm sm:text-base shadow-md shadow-purple-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>İletiliyor...</span>
                    ) : (
                      <>
                        <span>Ön Görüşme Talebi Gönder</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-center text-slate-400 font-normal">
                  Bilgileriniz güvenle saklanır ve yalnızca yurt dışı eğitim rehberliği için kullanılır.
                </p>

              </form>
            )}

          </div>

        </div>
      </section>

      {/* Sade Kapanış */}
      <div className="py-8 bg-slate-50 text-center border-t border-slate-100">
        <p className="text-xs text-slate-500">
          Eğitsel İşler Akademisi • Yurt Dışı Eğitim & Kariyer Rehberliği
        </p>
      </div>

    </div>
  );
};

export default YurtDisiEgitimPage;
