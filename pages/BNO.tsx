import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Sparkles, Zap, Atom, Globe, 
  BookOpen, ShieldCheck, Theater, CheckCircle2,
  Check, Phone, X, Star, FileText, Award, GraduationCap, Compass,
  Heart, Target
} from 'lucide-react';
import Logo from '../components/Logo';
import { saveProgramApplication } from '../components/bnoKoclukGelisim/storage';
import { LeadCrmService } from '../services/leadCrmService';
import InternationalExamsOverviewSection from '../components/InternationalExamsOverviewSection';
import CareerOrientationTestSection from '../components/CareerOrientationTestSection';
import CareerDiscoveryCenter from '../components/bno/CareerDiscoveryCenter';
import PersonalRoadmapSection from '../components/bno/PersonalRoadmapSection';
import WorkshopsExperiencesSection from '../components/bno/WorkshopsExperiencesSection';
import PortfolioGuideSection from '../components/bno/PortfolioGuideSection';
import FamilyGuideSection from '../components/bno/FamilyGuideSection';
import StrategicPartnershipsSection from '../components/bno/StrategicPartnershipsSection';

interface PackageItem {
  id: string;
  category: 'coaching' | 'special';
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  price: string;
  period: string;
  recommended?: boolean;
  features: string[];
  detailLink: string;
}

const BNO: React.FC = () => {
  const [activeBNOTab, setActiveBNOTab] = useState<'coaching' | 'special' | 'other'>('coaching');
  
  // Application Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [modalForm, setModalForm] = useState({
    studentName: '',
    studentGrade: '9. Sınıf',
    studentSchool: '',
    parentName: '',
    parentPhone: '',
    studentEmail: '',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }
  }, []);

  // Packages list defined across BNO
  const packages: PackageItem[] = [
    // 1. BNO Koçluk Program Paketleri
    {
      id: 'bno-lise',
      category: 'coaching',
      title: 'BNO Lise Koçluk Paketi',
      subtitle: 'Üniversite ve Gelecek Hazırlık (Meslek & Kariyer Keşfi Dahil)',
      badge: '9-12. SINIF',
      badgeColor: 'bg-blue-100 text-blue-700 border-blue-200',
      price: '₺4.500',
      period: '/ Ay',
      recommended: true,
      features: [
        'Kapsamlı Mizaç, Karakter ve Yetenek Analiz Raporu',
        'BNO Meslek ve Kariyer Keşfi (Kariyer Atlası Entegrasyonu)',
        'Bölüm Müfredatı Araştırması ve Üniversite Eşleşmesi',
        'Haftalık Kişiselleştirilmiş Çalışma ve Soru Çözüm Takibi',
        'Deneme Sınavı Hata Analizi ve Net Artışı Stratejisi',
        'Öğrenci Gelişim Karnesi ve Aylık Veli Raporu'
      ],
      detailLink: '/bno-kocluk-gelisim?program=bno-lise'
    },
    {
      id: 'bno-global',
      category: 'coaching',
      title: 'BNO Global Üniversite Paketi',
      subtitle: 'Yurt Dışında Üniversiteye Hazırlık & Başvuru Yol Haritası',
      badge: 'GLOBAL KABUL',
      badgeColor: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      price: '₺6.500',
      period: '/ Ay',
      features: [
        'Ülke, Üniversite ve Bölüm Stratejisi (ACADEMIX Partnerliği)',
        'Uluslararası CV, Portfolyo ve Sosyal Sorumluluk İnşası',
        'Niyet ve Motivasyon Mektubu (SOP/Personal Statement) Koçluğu',
        'AP (Advanced Placement), SAT, IELTS ve Sınav Takvimi Planlama',
        'Haftalık Birebir Takip ve Kabul Stratejisi Yönetimi',
        'Öğrenci Gelişim Karnesi ve Veli Süreç Raporu'
      ],
      detailLink: '/bno-kocluk-gelisim?program=bno-global'
    },
    {
      id: 'bno-lgs',
      category: 'coaching',
      title: 'BNO LGS Başarı Paketi',
      subtitle: 'Ortaokul Akademik Disiplin & LGS Hazırlık Ritmi',
      badge: '6-8. SINIF',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      price: '₺4.000',
      period: '/ Ay',
      features: [
        'Haftalık Birebir Koçluk ve Masa Başı Çalışma Sürekliliği',
        'Bilişsel Temel Beceriler ve Fixoku Hızlı Okuma Takibi',
        '5 Aşamalı Çalışma Bloğu ve Haftalık Soru Kotası Yönetimi',
        'Her LGS Denemesinde 4 Boyutlu Hata Analizi (Bilgi/Dikkat/Süre)',
        'Sınav Kaygısı, Zaman ve Motivasyon Yönetimi',
        'Öğrenci Gelişim Karnesi ve Düzenli Veli İletişimi'
      ],
      detailLink: '/bno-kocluk-gelisim?program=bno-lgs'
    },
    // 2. Özel Kariyer & Zenginleştirme Paketleri
    {
      id: 'kariyer-paketi',
      category: 'special',
      title: 'BNO Kariyer Paketi',
      subtitle: 'Kapsamlı Karakter & Yetenek Analizi ve Gelecek Tasarımı',
      badge: 'EN ÇOK TERCİH EDİLEN',
      badgeColor: 'bg-orange-100 text-brand-orange border-orange-200',
      price: '₺4.250',
      period: '/ Ay',
      recommended: true,
      features: [
        'Birebir Tanışma ve Değerlendirme Seansı (Online)',
        'Kapsamlı Karakter & Yetenek Analiz Raporu',
        'Detaylı Potansiyel Haritası Tasarımı',
        'NLP Temelli Motivasyon ve Hedef Belirleme Çalışması',
        'Toplam 3 Canlı Danışmanlık Görüşmesi',
        'Öğrenci Portalı & Haftalık Takip Erişimi'
      ],
      detailLink: '/bno-kocluk-gelisim'
    },
    {
      id: 'tanisma-paketi',
      category: 'special',
      title: 'BNO Tanışma Paketi',
      subtitle: 'Birebir Tanışma, Ön Değerlendirme & Rota Belirleme',
      badge: 'BAŞLANGIÇ',
      badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
      price: '₺1.800',
      period: '/ Tek Sefer',
      features: [
        'Birebir Tanışma Seansı (Online)',
        'Akademik Karakter Analiz Testi',
        'BNO Ön Değerlendirme Raporu',
        'Gelişim & Rota Belirleme Rehberliği',
        '1 Canlı Değerlendirme Görüşmesi'
      ],
      detailLink: '/bno-kocluk-gelisim?action=consultation'
    },
    {
      id: 'lgs-fixoku-paketi',
      category: 'special',
      title: 'LGS + Fixoku Hibrit Koçluk',
      subtitle: 'LGS Sınav Koçluğu + Fixoku Yapay Zekâ Hızlı Okuma',
      badge: 'LGS + FIXOKU',
      badgeColor: 'bg-yellow-100 text-amber-900 border-yellow-200',
      price: '₺3.850',
      period: '/ Ay (Dönemlik ₺13.500)',
      features: [
        'Haftada 1 Birebir Koçluk Görüşmesi (40–50 Dk)',
        'Fixoku Yapay Zekâ Destekli Okuma, Anlama ve Odaklanma',
        '5 Aşamalı Çalışma Bloğu & Kişiye Özel Soru Kotası',
        'Her LGS Denemesinde 4 Boyutlu Hata Analizi',
        'Aylık Veli Bilgilendirme ve Gelişim Raporu',
        'Dönemlik Pakette Tercih Danışmanlığı Hediyesi'
      ],
      detailLink: '/programlar/lgs-fixoku-kocluk'
    },
    {
      id: 'hizli-okuma-paketi',
      category: 'special',
      title: 'Hızlı Okuma & Odaklanma',
      subtitle: 'Fixoku Altyapılı Bireysel Hızlı Okuma ve Anlama Paketi',
      badge: 'FİXOKU LİSANSLI',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      price: '₺8.400',
      period: '/ Paket',
      features: [
        'Göz Kası ve Esneklik Koordinasyon Eğitimi',
        'Paragraf Sorularında 2X Hız & Yüksek Kavrama',
        'Dikkat ve Odaklanma Hatalarını %80 Azaltma Formülü',
        'Haftalık Dijital Egzersiz & Eğitmen Takibi',
        'Fixoku Dijital Takip Lisansı ve Uygulama Kitabı Dahil'
      ],
      detailLink: '/hizli-okuma-fixoku'
    }
  ];

  const complementaryModules = [
    {
      title: 'Hızlı Okuma & Fixoku',
      tag: 'Fixoku',
      desc: 'AI destekli yazılım, basılı kitap ve bireysel eğitmen takibiyle okuma ve anlama hızında 2-3 kat artış.',
      link: '/hizli-okuma-fixoku',
      icon: Zap,
      bg: 'bg-orange-100 text-brand-orange',
      badgeBg: 'bg-orange-50 text-brand-orange',
      hoverBorder: 'hover:border-orange-300'
    },
    {
      title: 'Bilim & STEAM (Nutty Scientists)',
      tag: 'STEAM',
      desc: 'İnteraktif bilim tiyatroları, uygulamalı okul atölyeleri ve yaparak öğrenilen bilim kitleri.',
      link: '/bilim-steam',
      icon: Atom,
      bg: 'bg-purple-100 text-brand-purple',
      badgeBg: 'bg-purple-50 text-brand-purple',
      hoverBorder: 'hover:border-purple-300'
    },
    {
      title: 'Kariyer Atlası',
      tag: 'Rehber',
      desc: 'Üniversite bölümleri, taban puanlar, mezuniyet çıktıları ve mesleki trend analizi.',
      link: '/programlar/bno/kariyer-atlasi',
      icon: BookOpen,
      bg: 'bg-blue-100 text-blue-600',
      badgeBg: 'bg-blue-50 text-blue-600',
      hoverBorder: 'hover:border-blue-300'
    },
    {
      title: 'Sınavlar Rehberi',
      tag: 'Sınav',
      desc: 'LGS, YKS ve uluslararası sınav kılavuzları, katsayıları ve hazırlık stratejileri.',
      link: '/programlar/bno/sinavlar-rehberi',
      icon: FileText,
      bg: 'bg-amber-100 text-amber-700',
      badgeBg: 'bg-amber-50 text-amber-700',
      hoverBorder: 'hover:border-amber-300'
    },
    {
      title: 'Yurt Dışı Eğitim & Danışmanlık',
      tag: 'ACADEMIX',
      desc: 'ACADEMIX iş birliğiyle ülke, üniversite, dil okulu ve kabul başvuru takvimi yol haritası.',
      link: '/yurt-disi-egitim',
      icon: Globe,
      bg: 'bg-indigo-100 text-indigo-600',
      badgeBg: 'bg-indigo-50 text-indigo-600',
      hoverBorder: 'hover:border-indigo-300'
    },
    {
      title: 'Uluslararası Programlar & Sınavlar',
      tag: 'AP • IB • SAT • Dil',
      desc: 'AP, IB Diploma, A Level, Digital SAT, IELTS ve TOEFL iBT hazırlık ve strateji rehberleri.',
      link: '/ap-sinavi',
      icon: GraduationCap,
      bg: 'bg-emerald-100 text-emerald-700',
      badgeBg: 'bg-emerald-50 text-emerald-700',
      hoverBorder: 'hover:border-emerald-300'
    },
    {
      title: 'Meslek Sahnesi (Drama)',
      tag: 'Atölye',
      desc: 'Rol yaparak meslekleri ve sosyal becerileri sahnede canlandırma atölyesi.',
      link: '/programlar/bno/drama-atolyeleri',
      icon: Theater,
      bg: 'bg-pink-100 text-pink-600',
      badgeBg: 'bg-pink-50 text-pink-600',
      hoverBorder: 'hover:border-pink-300'
    }
  ];

  const handleOpenModal = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    setIsSubmitted(false);
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const handleOpenConsultation = (customTopic?: string) => {
    if (customTopic) {
      setSelectedPackage({
        id: 'bno-kisisel-plan',
        category: 'coaching',
        title: `BNO Kişisel Planlama (${customTopic})`,
        subtitle: 'Bireysel akademik ve kariyer yol haritası ön görüşmesi',
        badge: 'ÖN GÖRÜŞME',
        badgeColor: 'bg-purple-100 text-brand-purple border-purple-200',
        price: 'Ücretsiz',
        period: 'Ön Görüşme',
        features: [
          'Birebir Uzman Danışmanlık',
          'Öğrenci Akademik Durum Değerlendirmesi',
          'Kişisel Hazırlık Yol Haritası Planlaması'
        ],
        detailLink: '/bno-kocluk-gelisim'
      });
      setModalForm(prev => ({
        ...prev,
        notes: `İlgilenilen Alan / Konu: ${customTopic}`
      }));
    } else {
      setSelectedPackage(packages[0]);
    }
    setIsSubmitted(false);
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsSubmitted(false);
    setErrorMessage('');
  };

  const handleSubmitModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalForm.studentName.trim()) {
      setErrorMessage('Lütfen öğrencinin adını ve soyadını girin.');
      return;
    }
    if (!modalForm.parentPhone.trim() || modalForm.parentPhone.trim().length < 10) {
      setErrorMessage('Lütfen geçerli bir veli iletişim telefon numarası girin.');
      return;
    }

    const pkgName = selectedPackage?.title || 'BNO Koçluk Paketi';

    try {
      saveProgramApplication({
        id: 'app-' + Date.now(),
        programId: (selectedPackage?.id as any) || 'bno-lise',
        programTitle: pkgName,
        studentName: modalForm.studentName.trim(),
        studentGrade: modalForm.studentGrade,
        studentSchool: modalForm.studentSchool.trim(),
        parentName: modalForm.parentName.trim() || 'Veli',
        parentPhone: modalForm.parentPhone.trim(),
        studentEmail: modalForm.studentEmail.trim(),
        type: 'program_application',
        currentChallenges: modalForm.notes.trim() || `Seçilen Paket: ${pkgName} (${selectedPackage?.price || ''})`,
        status: 'Yeni',
        createdAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Storage save notice:', err);
    }

    try {
      LeadCrmService.createLead({
        studentFirstName: modalForm.studentName.trim().split(' ')[0] || modalForm.studentName.trim(),
        studentLastName: modalForm.studentName.trim().split(' ').slice(1).join(' ') || '',
        classLevel: (modalForm.studentGrade.includes('9') ? '9. Sınıf' : modalForm.studentGrade.includes('8') ? '8. Sınıf' : modalForm.studentGrade.includes('10') ? '10. Sınıf' : modalForm.studentGrade.includes('11') ? '11. Sınıf' : modalForm.studentGrade.includes('12') ? '12. Sınıf' : modalForm.studentGrade.includes('7') ? '7. Sınıf' : modalForm.studentGrade.includes('6') ? '6. Sınıf' : 'Diğer') as any,
        school: modalForm.studentSchool.trim(),
        city: 'İstanbul',
        district: '',
        parentName: modalForm.parentName.trim() || 'Veli',
        parentRelation: 'Diğer',
        parentPhone: modalForm.parentPhone.trim(),
        whatsappPhone: modalForm.parentPhone.trim(),
        parentEmail: modalForm.studentEmail.trim(),
        preferredContactChannel: 'Telefon',
        interestedPrograms: ['Öğrenci Koçluğu', 'Diğer'],
        studentNeeds: ['Diğer'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak'
      });
    } catch (err) {
      console.warn('CRM sync notice:', err);
    }

    setIsSubmitted(true);
  };

  const filteredPackages = packages.filter(pkg => {
    if (activeBNOTab === 'coaching') return pkg.category === 'coaching';
    if (activeBNOTab === 'special') return pkg.category === 'special';
    return true;
  });

  return (
    <div className="space-y-0 pb-24 relative selection:bg-brand-purple selection:text-white bg-[#FDFDFD]">
      
      {/* 1. BNO HERO SECTION: SADE VE BELİRTİLEN METİN YAPISI */}
      <section className="relative min-h-[55vh] flex items-center bg-white overflow-hidden border-b border-slate-100">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-purple-50/30 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10 w-full">
          <div className="max-w-4xl space-y-6">
            
            {/* Başlık ve Alt Başlık */}
            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-brand-purple leading-none">
                BNO
              </h1>
              <div className="text-2xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-orange-500 via-amber-500 to-purple-600 bg-clip-text text-transparent tracking-tight">
                Büyüyünce Ne Olacaksın?
              </div>
            </div>

            {/* Slogan */}
            <div className="text-lg md:text-2xl font-bold text-slate-800 tracking-tight">
              Kendini Tanı • Hedefini Belirle • Geleceğini Planla
            </div>

            {/* Açıklama Metni (sistem vurgulu) */}
            <p className="text-base md:text-lg text-slate-600 max-w-3xl leading-relaxed border-l-4 border-brand-orange/40 pl-6 font-medium">
              BNO (Büyüyünce Ne Olacaksın) Programları; öğrencinin akademik gelişimini, çalışma alışkanlıklarını, mizaç ve güçlü yönlerini, meslek ve bölüm tercihlerini ve üniversite hedeflerini tek bir gelişim planında birleştiren tescilli gelişim sistemidir.
            </p>

            {/* Hızlı Yönlendirme Butonları */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('bno-paketler-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition shadow-lg shadow-brand-purple/20 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Paketleri İncele</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="#kariyer-kesif-merkezi"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('kariyer-kesif-merkezi');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-3 rounded-2xl bg-white hover:bg-purple-50 text-slate-800 hover:text-brand-purple font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-brand-purple" />
                <span>Kariyer Keşfi ↓</span>
              </a>

              <a
                href="#kisisel-yol-haritam"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('kisisel-yol-haritam');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-3 rounded-2xl bg-white hover:bg-orange-50 text-slate-800 hover:text-brand-orange font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Target className="w-3.5 h-3.5 text-brand-orange" />
                <span>Yol Haritam ↓</span>
              </a>

              <a
                href="#atolyeler-ve-deneyimler"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('atolyeler-ve-deneyimler');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-3 rounded-2xl bg-white hover:bg-purple-50 text-slate-800 hover:text-brand-purple font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
                <span>Atölyeler ↓</span>
              </a>

              <a
                href="#portfolyo-rehberi"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('portfolyo-rehberi');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-3 rounded-2xl bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-700 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>Portfolyo ↓</span>
              </a>

              <a
                href="#bno-uluslararasi-programlar"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('bno-uluslararasi-programlar');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-950 font-bold text-xs uppercase tracking-wider transition border border-purple-200 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-purple-700" />
                <span>Uluslararası Sınavlar ↓</span>
              </a>

              <a
                href="#aile-rehberi"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('aile-rehberi');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-3 rounded-2xl bg-white hover:bg-rose-50 text-slate-800 hover:text-rose-700 font-bold text-xs uppercase tracking-wider transition border border-slate-200 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 text-rose-500" />
                <span>Aile Rehberi ↓</span>
              </a>

              <a
                href="#meslek-ve-ogrenci-yonelim-testi"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('meslek-ve-ogrenci-yonelim-testi');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-xs uppercase tracking-wider transition border border-amber-300 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-amber-600" />
                <span>Meslek & Yönelim Testi ↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALTTTA PAKETLER DURSUN: TEMİZ VE DOĞRUDAN PAKET SEÇENEKLERİ */}
      <section id="bno-paketler-section" className="py-16 md:py-20 bg-slate-50/70 border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Paket Sekme Butonları */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white rounded-2xl max-w-4xl mx-auto border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveBNOTab('coaching')}
              className={`py-2.5 px-5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                activeBNOTab === 'coaching'
                  ? 'bg-brand-purple text-white shadow-xs'
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>1. BNO Koçluk Paketleri</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveBNOTab('special')}
              className={`py-2.5 px-5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                activeBNOTab === 'special'
                  ? 'bg-brand-orange text-white shadow-xs'
                  : 'text-slate-600 hover:text-brand-orange hover:bg-slate-50'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span>2. Kariyer & Özel Paketler</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveBNOTab('other')}
              className={`py-2.5 px-5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                activeBNOTab === 'other'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>3. Tamamlayıcı BNO Modülleri</span>
            </button>

            {/* Kariyer Keşif Merkezi */}
            <a
              href="#kariyer-kesif-merkezi"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('kariyer-kesif-merkezi');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-slate-700 hover:text-brand-purple hover:bg-purple-50/50 border border-slate-200 shadow-2xs"
            >
              <Compass className="w-3.5 h-3.5 text-brand-purple" />
              <span>Kariyer Keşfi</span>
            </a>

            {/* Kişisel Yol Haritam */}
            <a
              href="#kisisel-yol-haritam"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('kisisel-yol-haritam');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-slate-700 hover:text-brand-orange hover:bg-orange-50/50 border border-slate-200 shadow-2xs"
            >
              <Target className="w-3.5 h-3.5 text-brand-orange" />
              <span>Yol Haritam</span>
            </a>

            {/* Atölyeler */}
            <a
              href="#atolyeler-ve-deneyimler"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('atolyeler-ve-deneyimler');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-slate-700 hover:text-brand-purple hover:bg-purple-50/50 border border-slate-200 shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
              <span>Atölyeler</span>
            </a>

            {/* Uluslararası Akademik Programlar ve Sınavlar Sekmesi */}
            <a
              href="#bno-uluslararasi-programlar"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('bno-uluslararasi-programlar');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-purple-950 bg-purple-50 hover:bg-purple-100 border border-purple-200 shadow-2xs group"
              title="Uluslararası Akademik Programlar ve Sınavlar"
            >
              <Globe className="w-3.5 h-3.5 text-purple-700 group-hover:scale-110 transition-transform" />
              <span>Uluslararası Sınavlar</span>
              <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-purple-200/80 text-purple-950 uppercase">
                6 Program
              </span>
            </a>

            {/* Aile Rehberi */}
            <a
              href="#aile-rehberi"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('aile-rehberi');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-slate-700 hover:text-rose-600 hover:bg-rose-50/50 border border-slate-200 shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span>Aile Rehberi</span>
            </a>

            {/* 5. Meslek ve Öğrenci Yönelimleri Testi Sekmesi */}
            <a
              href="#meslek-ve-ogrenci-yonelim-testi"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('meslek-ve-ogrenci-yonelim-testi');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 shadow-2xs group"
              title="Meslek ve Öğrenci Yönelimleri Testi"
            >
              <Compass className="w-3.5 h-3.5 text-amber-600 group-hover:scale-110 transition-transform" />
              <span>Meslek & Yönelim Testi</span>
              <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-200/90 text-amber-950 uppercase">
                Test ↓
              </span>
            </a>
          </div>

          {/* Paket Kartları Grid */}
          {activeBNOTab !== 'other' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`bg-white rounded-3xl p-6 sm:p-8 border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group ${
                    pkg.recommended
                      ? 'border-brand-purple ring-2 ring-purple-100 shadow-purple-500/5'
                      : 'border-slate-200/90 hover:border-brand-purple/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${pkg.badgeColor}`}>
                        {pkg.badge}
                      </span>
                      {pkg.recommended && (
                        <span className="text-[10px] font-black text-brand-purple bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-brand-orange" />
                          Önerilen
                        </span>
                      )}
                    </div>

                    <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2 group-hover:text-brand-purple transition-colors">
                      {pkg.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">
                      {pkg.subtitle}
                    </p>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 mb-6 flex items-baseline justify-between">
                      <div>
                        <span className="text-3xl font-black text-slate-950 tracking-tight">
                          {pkg.price}
                        </span>
                        <span className="text-xs font-bold text-slate-500 ml-1.5 uppercase tracking-wider">
                          {pkg.period}
                        </span>
                      </div>
                      <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
                        Resmi BNO Programı
                      </span>
                    </div>

                    <div className="space-y-2.5 mb-8">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">
                        Pakete Dahil Olanlar
                      </span>
                      {pkg.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium leading-snug">
                          <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-slate-100 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleOpenModal(pkg)}
                      className={`w-full py-3.5 px-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                        pkg.recommended
                          ? 'bg-brand-purple hover:bg-purple-700 text-white shadow-purple-500/20'
                          : 'bg-slate-900 hover:bg-brand-purple text-white'
                      }`}
                    >
                      <span>Paketi Seç & Başvur</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <Link
                      to={pkg.detailLink}
                      className="w-full py-2 px-3 text-center text-xs font-bold text-slate-600 hover:text-brand-purple transition block"
                    >
                      Program Detaylarını İncele →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {complementaryModules.map((mod, idx) => {
                const Icon = mod.icon;
                return (
                  <Link
                    key={idx}
                    to={mod.link}
                    className={`bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md ${mod.hoverBorder} transition-all duration-200 block group`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-8 h-8 rounded-lg ${mod.bg} flex items-center justify-center`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded ${mod.badgeBg}`}>
                        {mod.tag}
                      </span>
                    </div>
                    <h4 className="text-sm font-black text-slate-900 group-hover:text-brand-purple transition-colors">
                      {mod.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {mod.desc}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 2. BNO KARİYER KEŞİF MERKEZİ */}
      <CareerDiscoveryCenter onOpenConsultation={handleOpenConsultation} />

      {/* 3. BNO KİŞİSEL YOL HARİTAM */}
      <PersonalRoadmapSection onOpenConsultation={handleOpenConsultation} />

      {/* 4. BNO ATÖLYELER VE DENEYİMLER */}
      <WorkshopsExperiencesSection onOpenConsultation={handleOpenConsultation} />

      {/* 5. BNO PORTFOLYO VE GELİŞİM REHBERİ */}
      <PortfolioGuideSection onOpenConsultation={() => handleOpenConsultation('Portfolyo ve Kişisel Gelişim')} />

      {/* ULUSLARARASI AKADEMİK PROGRAMLAR VE SINAVLAR (6 SEKME) */}
      <InternationalExamsOverviewSection />

      {/* 6. BNO AİLE REHBERİ */}
      <FamilyGuideSection onOpenConsultation={() => handleOpenConsultation('Veli Bilgilendirme Seansı')} />

      {/* 7. STRATEJİK İŞBİRLİKLERİMİZ (Fixoku & Academix) */}
      <StrategicPartnershipsSection />

      {/* 3. 6 ADIMLI PEDAGOJİK GELİŞİM MODELİ */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-brand-purple font-bold uppercase tracking-[0.25em] text-xs">
              METODOLOJİK TEMEL
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              BNO Koçluk Modeli Nasıl Çalışır?
            </h3>
            <p className="text-sm text-slate-600 font-medium">
              Tüm BNO program paketlerimizin ortak omurgasını oluşturan 6 adımlı pedagojik mimari.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Öğrenci & Veli Analizi',
                desc: 'Mevcut ders başarısı, çalışma alışkanlıkları, erteleme dinamikleri ve aile beklentilerinin derinlemesine tespiti.',
                tag: 'Tanıma'
              },
              {
                step: '02',
                title: 'Mizaç, Karakter & Yetenek',
                desc: 'Güçlü yönler, öğrenme kanalları, bilişsel eğilimler ve potansiyel haritasının bilimsel ölçeklerle çıkarılması.',
                tag: 'Farkındalık'
              },
              {
                step: '03',
                title: 'Meslek & Kariyer Keşfi',
                desc: 'Kariyer Atlası entegrasyonuyla geleceğin meslekleri, iş rutinleri ve öğrencinin tutkularıyla eşleşen alanlar.',
                tag: 'Kariyer'
              },
              {
                step: '04',
                title: 'Bölüm & Üniversite Tasarımı',
                desc: 'Yurt içi (YKS) ve yurt dışı üniversite alternatifleri, lisans müfredatları, taban puanlar ve kabul koşulları.',
                tag: 'Yol Haritası'
              },
              {
                step: '05',
                title: 'Haftalık Plan & Deneme Analizi',
                desc: 'Kişiselleştirilmiş soru kotaları, masa başı çalışma disiplini ve her denemede 4 boyutlu hata analizi.',
                tag: 'Uygulama'
              },
              {
                step: '06',
                title: 'Gelişim Karnesi & Veli Raporu',
                desc: 'Gelişimin dönem başı ve dönem sonu objektif olarak ölçülmesi, düzenli veli geri bildirimi ve sürekli motivasyon.',
                tag: 'Ölçümleme'
              }
            ].map((item) => (
              <div key={item.step} className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs space-y-3 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-brand-purple">{item.step}</span>
                  <span className="text-[10px] font-black px-2.5 py-1 rounded bg-purple-100 text-brand-purple border border-purple-200 uppercase">
                    {item.tag}
                  </span>
                </div>
                <h4 className="text-base font-black text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIKÇA SORULAN SORULAR & DESTEK BÖLÜMÜ */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-brand-orange font-bold uppercase tracking-[0.25em] text-xs">
              SÜREÇ & MERAK EDİLENLER
            </span>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">
              BNO Koçluk Süreci Hakkında Sıkça Sorulanlar
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <h4 className="text-sm font-black text-slate-900">Koçluk seansları nasıl yürütülür?</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Seanslar haftalık olarak 40–50 dakikalık periyotlarla online veya yüz yüze gerçekleştirilir. Her seans öncesinde öğrencinin haftalık çalışma ve deneme verileri incelenir.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <h4 className="text-sm font-black text-slate-900">Veli bilgilendirmesi ne sıklıkla yapılır?</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Aylık düzenli gelişim karnesi ve raporları veliyle paylaşılır; ayrıca acil durumlarda koçumuz veliyle doğrudan iletişim halinde kalır.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <h4 className="text-sm font-black text-slate-900">Öğrenci koçluğu ile rehberlik arasındaki fark nedir?</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Koçluk genel tavsiyelerin ötesinde; kişiye özel planlama, mizaç analizi, deneme net artışı takibi ve karneyle somut yetkinlik kazandırmayı amaçlar.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <h4 className="text-sm font-black text-slate-900">Paket seçimi sonrasında ilk adım nedir?</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Başvurunuzun ardından eğitim koordinatörümüz 24 saat içinde sizinle iletişime geçer ve ilk tanışma seansı için randevu takvimi oluşturulur.
              </p>
            </div>
          </div>

          {/* Alt Bilgi & Hızlı Destek Çubuğu */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <ShieldCheck className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <h4 className="text-base font-black text-white">
                  Öğrencinize Uygun BNO Programını Birlikte Belirleyelim
                </h4>
                <p className="text-xs text-slate-300 font-medium mt-0.5">
                  Ücretsiz ön görüşme talep ederek öğrencinizin hedeflerine ve seviyesine en uygun koçluk paketini keşfedin.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/ogrenci-portali"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition border border-white/20"
              >
                Öğrenci Portalı
              </Link>
              <button
                type="button"
                onClick={() => handleOpenModal(packages[0])}
                className="px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ön Görüşme Talep Et</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BNO MESLEK VE ÖĞRENCİ YÖNELİMLERİ TESTİ (EN ALTA YERLEŞTİRİLDİ) */}
      <CareerOrientationTestSection />

      {/* PAKET BAŞVURU VE ÖN GÖRÜŞME MODALI */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl p-6 sm:p-8 relative my-8"
            >
              <button
                type="button"
                onClick={handleCloseModal}
                className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-700 rounded-xl transition cursor-pointer"
                title="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              {isSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">
                    Başvurunuz Başarıyla Alındı!
                  </h3>
                  <div className="p-4 rounded-2xl bg-purple-50 text-brand-purple text-xs font-bold max-w-md mx-auto">
                    Seçilen Paket: {selectedPackage?.title} ({selectedPackage?.price})
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Eğitim koordinatörümüz ve uzman koçumuz en kısa süre içinde (en geç 24 saat içinde) sizinle iletişime geçerek tanışma ve program planlamasını gerçekleştirecektir.
                  </p>
                  <div className="pt-4 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-6 py-3 rounded-xl bg-brand-purple text-white font-bold text-xs uppercase tracking-wider hover:bg-purple-700 transition cursor-pointer"
                    >
                      Tamam
                    </button>
                    <a
                      href="https://wa.me/905321112233"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-emerald-700 transition flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>WhatsApp'tan Yaz</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitModal} className="space-y-5 text-left">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-brand-purple text-[10px] font-black uppercase tracking-wider mb-2">
                      <Sparkles className="w-3 h-3 text-brand-orange" />
                      <span>BNO Paket Başvuru & Ön Görüşme Formu</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                      {selectedPackage ? selectedPackage.title : 'BNO Paketi Seçimi'}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      Öğrencinizin hedeflerine en uygun gelişim sürecini başlatmak için formu doldurun.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                      İlgilenilen Program / Paket
                    </label>
                    <select
                      value={selectedPackage?.id || ''}
                      onChange={(e) => {
                        const found = packages.find(p => p.id === e.target.value);
                        if (found) setSelectedPackage(found);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                    >
                      {packages.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.title} - {p.price} {p.period} ({p.badge})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        Öğrencinin Adı Soyadı *
                      </label>
                      <input
                        type="text"
                        required
                        value={modalForm.studentName}
                        onChange={(e) => setModalForm(prev => ({ ...prev, studentName: e.target.value }))}
                        placeholder="Örn: Ali Yılmaz"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        Sınıf Seviyesi
                      </label>
                      <select
                        value={modalForm.studentGrade}
                        onChange={(e) => setModalForm(prev => ({ ...prev, studentGrade: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                      >
                        <option value="6. Sınıf">6. Sınıf</option>
                        <option value="7. Sınıf">7. Sınıf</option>
                        <option value="8. Sınıf (LGS Hazırlık)">8. Sınıf (LGS Hazırlık)</option>
                        <option value="9. Sınıf">9. Sınıf</option>
                        <option value="10. Sınıf">10. Sınıf</option>
                        <option value="11. Sınıf">11. Sınıf</option>
                        <option value="12. Sınıf (YKS Hazırlık)">12. Sınıf (YKS Hazırlık)</option>
                        <option value="Mezun">Mezun</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        Veli Adı Soyadı
                      </label>
                      <input
                        type="text"
                        value={modalForm.parentName}
                        onChange={(e) => setModalForm(prev => ({ ...prev, parentName: e.target.value }))}
                        placeholder="Örn: Ayşe Yılmaz"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        Veli İletişim Telefonu *
                      </label>
                      <input
                        type="tel"
                        required
                        value={modalForm.parentPhone}
                        onChange={(e) => setModalForm(prev => ({ ...prev, parentPhone: e.target.value }))}
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                      Öğrencinin İhtiyaçları veya Belirtmek İstedikleriniz (Opsiyonel)
                    </label>
                    <textarea
                      rows={2}
                      value={modalForm.notes}
                      onChange={(e) => setModalForm(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Örn: Paragraf sorularında süre sorunu, meslek kararsızlığı, çalışma düzeni..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none resize-none"
                    ></textarea>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs transition cursor-pointer"
                    >
                      Vazgeç
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition shadow-md shadow-brand-purple/20 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Başvuruyu Tamamla</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default BNO;
