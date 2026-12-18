import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, Compass, Users, Clock, Award, Target, BookOpen, 
  ArrowRight, CheckCircle2, Calendar, Check, X, Phone, User, MessageCircle 
} from 'lucide-react';
import { LeadCrmService } from '../services/leadCrmService';

interface BNOWorkshopItem {
  id: string;
  title: string;
  desc: string;
  targetGroup: string;
  format: string;
  skills: string[];
  status: string;
}

interface CareerWorkshopItem {
  id: string;
  title: string;
  field: string;
  desc: string;
  targetGroup: string;
  format: string;
  dailyRoutine: string;
  keySkills: string[];
  status: string;
}

const BNO_WORKSHOPS: BNOWorkshopItem[] = [
  {
    id: 'bno-kesif',
    title: 'BNO – Büyüyünce Ne Olacaksın? Meslek Keşif Atölyesi',
    desc: 'Öğrencilerin ilgi alanlarını, güçlü yönlerini ve farklı meslek seçeneklerini keşfetmeye yönelik çevrim içi grup çalışması.',
    targetGroup: '8-12. Sınıf Öğrencileri',
    format: 'Çevrim İçi İnteraktif Grup Atölyesi',
    skills: ['Mizaç Farkındalığı', 'Kariyer Haritalama', 'Geleceğin Becerileri'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'kendini-ifade',
    title: 'Kendini İfade Atölyesi',
    desc: 'İletişim, sunum, kendini ifade etme ve özgüven becerilerini geliştirmeye yönelik çalışmalar.',
    targetGroup: 'Ortaokul ve Lise Grupları',
    format: 'İnteraktif Pratik ve Sahne Çalışması',
    skills: ['Topluluk Önünde Konuşma', 'Beden Dili', 'Özgüven & Diksiyon'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'zaman-yonetimi',
    title: 'Zaman Yönetimi ve Verimli Öğrenme Atölyesi',
    desc: 'Öncelik belirleme, çalışma planı hazırlama, dikkat ve odaklanma becerileri.',
    targetGroup: 'LGS ve YKS Hazırlık Grupları',
    format: 'Metodolojik Uygulama & Takip',
    skills: ['Pomodoro & Blok Çalışma', 'Ertelemeyi Yenme', 'Dikkat Yönetimi'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'portfolyo-proje',
    title: 'Portfolyo ve Kişisel Proje Atölyesi',
    desc: 'Öğrencilerin ilgi alanlarına uygun kişisel, sosyal ve akademik projeler geliştirmelerine yönelik çalışmalar.',
    targetGroup: '9-12. Sınıf Lise Öğrencileri',
    format: 'Proje Mentörlüğü & Arşivleme',
    skills: ['Fikir Tasarımı', 'Sosyal Sorumluluk', 'Yansıtıcı Yazarlık'],
    status: 'Ön Başvuru Açık'
  }
];

const CAREER_WORKSHOPS: CareerWorkshopItem[] = [
  {
    id: 'bir-gun-mimar',
    title: 'Bir Gün Mimar',
    field: 'Mimarlık & Mekan Tasarımı',
    desc: 'Eskizden 3D modellemeye, şantiye ziyaretinden sürdürülebilir yapılara kadar mimarlık dünyasını bir günlüğüne deneyimleme.',
    targetGroup: '9-12. Sınıf Öğrencileri',
    format: 'Atölye ve Vaka İncelemesi',
    dailyRoutine: 'Konsept geliştirme, eskiz çizimi, malzeme seçimi, müşteri sunumları ve şantiye koordinasyonu.',
    keySkills: ['Mekansal Algı', '3D Tasarım', 'Estetik ve Fonksiyon Dengesi'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'bir-gun-psikolog',
    title: 'Bir Gün Psikolog',
    field: 'İnsan Davranışı & Ruh Sağlığı',
    desc: 'İnsan davranışlarını anlama, aktif dinleme teknikleri, bilişsel süreçler ve klinik/sosyal psikoloji alanlarının pratiklerini keşfetme.',
    targetGroup: '9-12. Sınıf Öğrencileri',
    format: 'Rol Canlandırma & Vaka Analizi',
    dailyRoutine: 'Danışan görüşmeleri, psikolojik test uygulamaları, araştırma raporlama ve seminerler.',
    keySkills: ['Empati & Sınır Yönetimi', 'Analitik Dinleme', 'Etik İlkeler'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'bir-gun-girisimci',
    title: 'Bir Gün Girişimci',
    field: 'İnovasyon & İş Geliştirme',
    desc: 'Bir problemi tespit edip çözüm üreten iş modeli tasarlama, pitch deck (yatırımcı sunumu) hazırlama ve start-up dinamiklerini yaşama.',
    targetGroup: '8-12. Sınıf Öğrencileri',
    format: 'Mini Hackathon & Fikir Sunumu',
    dailyRoutine: 'Müşteri görüşmeleri, ürün prototipi testi, ekip yönetimi ve yatırımcı toplantıları.',
    keySkills: ['İnisiyatif Alma', 'Hızlı Problem Çözme', 'Sunum & İkna'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'bir-gun-tasarimci',
    title: 'Bir Gün Tasarımcı',
    field: 'Grafik & Dijital Ürün (UI/UX)',
    desc: 'Kullanıcı deneyimi araştırması, dijital arayüz prototipleme ve görsel marka kimliği inşa etme serüveni.',
    targetGroup: '9-12. Sınıf Öğrencileri',
    format: 'Uygulamalı Dijital Atölye',
    dailyRoutine: 'Kullanıcı testi, wireframe çizimi, tipografi ve renk hiyerarşisi oluşturma.',
    keySkills: ['Görsel Hiyerarşi', 'Kullanıcı Odaklılık', 'Figma & Tasarım Araçları'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'bir-gun-muhendis',
    title: 'Bir Gün Mühendis',
    field: 'Sistem & Teknoloji Geliştirme',
    desc: 'Algoritmik düşünme, donanım/yazılım entegrasyonu ve karmaşık sistemleri optimize etme pratikleri.',
    targetGroup: '8-12. Sınıf Öğrencileri',
    format: 'Mühendislik Problemi Çözme Seansı',
    dailyRoutine: 'Sistem modelleme, kod yazımı veya devre analizi, test süreçleri ve hata ayıklama.',
    keySkills: ['Sistemik Düşünme', 'Matematiksel Modelleme', 'Hata Analizi'],
    status: 'Ön Başvuru Açık'
  },
  {
    id: 'bir-gun-iletisimci',
    title: 'Bir Gün İletişimci',
    field: 'Medya, Gazetecilik & Halkla İlişkiler',
    desc: 'Haber yazımı, kriz iletişimi yönetimi, sosyal medya stratejisi ve ikna edici mesaj kurgulama.',
    targetGroup: '9-12. Sınıf Öğrencileri',
    format: 'Medya Odası Simülasyonu',
    dailyRoutine: 'Gündem takibi, basın bülteni hazırlama, röportaj yapma ve içerik yayını yönetimi.',
    keySkills: ['Hikâye Anlatımı', 'Kriz Yönetimi', 'Dili Etkili Kullanma'],
    status: 'Ön Başvuru Açık'
  }
];

const AtolyelerWorkshopPage: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [location.hash]);
  const [selectedWorkshop, setSelectedWorkshop] = useState<CareerWorkshopItem | BNOWorkshopItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleOpenModal = (workshop: CareerWorkshopItem | BNOWorkshopItem) => {
    setSelectedWorkshop(workshop);
    setIsModalOpen(true);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !parentPhone) return;

    try {
      const nameParts = studentName.trim().split(' ');
      const firstName = nameParts[0] || studentName.trim();
      const lastName = nameParts.slice(1).join(' ') || '';

      LeadCrmService.createLead({
        studentFirstName: firstName,
        studentLastName: lastName,
        parentName: `${firstName} Velisi`,
        parentRelation: 'Diğer',
        parentPhone: parentPhone.trim(),
        classLevel: 'Lise Mezun' as any,
        studentNeeds: ['Diğer'],
        preferredContactChannel: 'WhatsApp',
        interestedPrograms: ['Oku Düşün Konuş Atölyesi', 'Kariyer Danışmanlığı'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        lastCallNote: `Atölye Ön Başvuru: ${selectedWorkshop?.title || 'Atölye'}`
      });
    } catch {
      // ignore
    }

    setSubmitted(true);
  };

  return (
    <div className="space-y-20 pb-24 pt-20">
      
      {/* 1. HERO BÖLÜMÜ */}
      <section className="relative py-20 bg-gradient-to-br from-purple-950 via-brand-purple to-slate-900 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-15">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover" 
            alt="Atölye ve Seminer Salonu" 
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-300 text-xs font-black uppercase tracking-widest border border-orange-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Eğitsel İşler Akademisi • Etkinlik & Deneyim Merkezi</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            Atölye Çalışmaları ve <span className="text-brand-yellow">Workshoplar</span>
          </h1>

          <p className="text-base sm:text-xl text-purple-100 max-w-2xl mx-auto font-light leading-relaxed">
            Bilgiyi deneyime, merakı beceriye dönüştüren; öğrencilerin meslekleri, kendilerini ve geleceği bizzat deneyimledikleri atölyelerle tanışın.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a 
              href="#bno-atolyeleri" 
              className="px-5 py-2.5 rounded-xl bg-white text-brand-purple font-black text-xs uppercase tracking-wider hover:bg-slate-100 transition shadow-md"
            >
              BNO Atölyeleri ↓
            </a>
            <a 
              href="#bir-gun-bir-meslek" 
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition shadow-md"
            >
              Bir Gün Bir Meslek ↓
            </a>
            <a 
              href="#mevcut-etkinlikler" 
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition border border-white/20"
            >
              Seminer Takvimi & Kulüpler ↓
            </a>
          </div>
        </div>
      </section>

      {/* 2. BÖLÜM A: BNO ATÖLYELERİ */}
      <section id="bno-atolyeleri" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-brand-purple font-bold uppercase tracking-[0.25em] text-xs">
            BÖLÜM A • ÖZEL GELİŞİM GRUPLARI
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            BNO Atölyeleri
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Öğrencilerin içsel potansiyellerini açığa çıkaran, odaklanma, ifade ve proje üretme kaslarını güçlendiren modüller.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BNO_WORKSHOPS.map((workshop) => (
            <div
              key={workshop.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all p-6 sm:p-8 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-purple-100 text-brand-purple border border-purple-200">
                    {workshop.status}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {workshop.targetGroup}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-brand-purple transition-colors">
                  {workshop.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {workshop.desc}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                    Kazanılacak Beceriler:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {workshop.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold">
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  Biçim: <strong>{workshop.format}</strong>
                </span>

                <button
                  type="button"
                  onClick={() => handleOpenModal(workshop)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 group-hover:bg-brand-purple text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>Detayları İncele</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BÖLÜM B: KARİYER KEŞFİ ATÖLYELERİ – BİR GÜN BİR MESLEK */}
      <section id="bir-gun-bir-meslek" className="bg-slate-100/70 py-20 border-y border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-brand-orange text-xs font-black uppercase tracking-wider border border-orange-200">
              <Compass className="w-3.5 h-3.5" />
              <span>BÖLÜM B • KARİYER KEŞFİ ATÖLYELERİ</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Bir Gün Bir Meslek
            </h2>

            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
              "Bir mesleği tanımanın en iyi yollarından biri, o mesleğin dünyasına kısa bir yolculuk yapmaktır."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAREER_WORKSHOPS.map((workshop) => (
              <div
                key={workshop.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all p-6 sm:p-7 flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                      {workshop.field}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {workshop.targetGroup}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 group-hover:text-brand-orange transition-colors">
                    {workshop.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {workshop.desc}
                  </p>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 space-y-1">
                    <strong className="block text-slate-800 font-bold">Günlük Uygulama:</strong>
                    <p className="line-clamp-2">{workshop.dailyRoutine}</p>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                      Gerekli Temel Beceriler:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {workshop.keySkills.map((sk, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-purple-50 text-brand-purple text-[10px] font-bold">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-100">
                    Ön Başvuru
                  </span>

                  <button
                    type="button"
                    onClick={() => handleOpenModal(workshop)}
                    className="px-4 py-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Detayları İncele</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEVCUT ETKİNLİKLER: Oku • Düşün • Konuş & Seminer Takvimi (KORUNDU) */}
      <section id="mevcut-etkinlikler" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Featured Workshop: Oku • Düşün • Konuş */}
        <div className="bg-gradient-to-br from-purple-950 via-brand-purple to-orange-900 rounded-[2.5rem] p-8 sm:p-12 text-white shadow-2xl border-2 border-amber-400/30 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black uppercase tracking-widest border border-amber-400/30">
                <span>📚 Sürekli Program</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                Oku <span className="text-orange-400">•</span> Düşün <span className="text-amber-400">•</span> Konuş
              </h2>
              <p className="text-lg font-bold text-amber-200">
                Ortaokul ve Lise Öğrencileri İçin Kitap & Fikir Kulübü
              </p>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-2xl">
                Gençlerimizin düzenli okuma alışkanlığı kazanmalarını, karakterleri ve fikirleri sorgulamalarını, topluluk önünde rahatça konuşabilmelerini sağlayan 3 aylık interaktif kulüp programı.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['6.–8. Sınıf Ortaokul Grubu', '9.–12. Sınıf Lise Grubu', 'Okuma Pasaportu', 'Genç Moderatör'].map((tag, i) => (
                  <span key={i} className="px-3 py-1 rounded-xl bg-white/10 text-white text-xs font-bold border border-white/15">
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center space-y-4">
              <Link
                to="/oku-dusun-konus"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-purple-950 font-black text-sm uppercase tracking-wider transition-all shadow-xl shadow-orange-500/20 text-center"
              >
                Kulüp Sayfasını İncele →
              </Link>
            </div>
          </div>
        </div>

        {/* Yaklaşan Seminerler Listesi (Mevcut Seminerler Korundu) */}
        <div>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Yaklaşan Seminer ve Etkinlikler</h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">Takviminize eklemeyi unutmayın!</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Kariyer Farkındalığı ve Yeni Nesil Meslekler',
                date: 'Dönemsel Oturumlar',
                type: 'Seminer',
                audience: 'Öğrenciler & Veliler',
                desc: 'Yapay zeka çağında hangi yetkinlikler ön plana çıkacak? Geleceğin dünyasında yerinizi nasıl alırsınız?',
                icon: '🎤'
              },
              {
                title: 'NLP ile Etkili Ebeveynlik Atölyesi',
                date: 'Haftalık Gruplar',
                type: 'Workshop',
                audience: 'Veliler',
                desc: 'Çocuğunuzla çatışmak yerine uzlaşmayı sağlayan pratik dil kalıpları ve iletişim teknikleri.',
                icon: '🧩'
              },
              {
                title: 'Sınav Kaygısını Yönetme ve Odaklanma',
                date: 'Aylık Takvim',
                type: 'Workshop',
                audience: 'Öğrenciler',
                desc: 'Zihinsel çapa teknikleri ve nefes egzersizleri ile sınav anında maksimum performans.',
                icon: '⚡'
              }
            ].map((event, idx) => (
              <div key={idx} className="bg-white rounded-3xl border border-slate-200 shadow-2xs hover:shadow-lg transition-all p-6 sm:p-7 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="text-3xl">{event.icon}</div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-brand-purple">
                    {event.type}
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900">{event.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">{event.desc}</p>
                <div className="text-[11px] font-bold text-brand-purple bg-purple-50 inline-block px-3 py-1 rounded-lg">
                  Hedef Kitle: {event.audience}
                </div>
                <Link to="/iletisim" className="block w-full text-center py-2.5 bg-slate-900 hover:bg-brand-purple text-white text-xs font-bold uppercase tracking-wider rounded-xl transition">
                  Kayıt Ol / Bilgi Al
                </Link>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Modal: Atölye Ön Kayıt */}
      {isModalOpen && selectedWorkshop && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => { setIsModalOpen(false); setSubmitted(false); }}
              className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Ön Başvurunuz Alındı!</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>{selectedWorkshop.title}</strong> atölyesi için ön kaydınız oluşturuldu. Program takvimi ve kontenjan detayları netleştiğinde eğitim koordinatörümüz sizinle iletişime geçecektir.
                </p>
                <button
                  type="button"
                  onClick={() => { setIsModalOpen(false); setSubmitted(false); }}
                  className="px-6 py-2.5 rounded-xl bg-brand-purple text-white text-xs font-bold uppercase tracking-wider"
                >
                  Tamam
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-brand-orange uppercase tracking-wider">
                    Atölye Ön Başvuru & Bilgi Formu
                  </span>
                  <h3 className="text-xl font-black text-slate-900">
                    {selectedWorkshop.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Hedef Grup: {selectedWorkshop.targetGroup} • Katılım: {selectedWorkshop.format}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-purple-50 text-xs text-purple-900 font-medium leading-relaxed">
                  {selectedWorkshop.desc}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Öğrencinin Adı Soyadı *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Örn: Yağmur Çelik"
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

                <div className="text-[11px] text-slate-400">
                  * Kesin tarih ve kontenjan bilgisi ön kayıt sırasına göre bildirilecektir.
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  Ön Kayıt Talebini Gönder
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default AtolyelerWorkshopPage;
