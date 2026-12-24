import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Sparkles, Atom, Globe,
  BookOpen, ShieldCheck, CheckCircle2,
  Phone, X, FileText, GraduationCap, Compass,
  Heart
} from 'lucide-react';
import { LeadCrmService } from '../services/leadCrmService';
import StrategicPartnershipsSection from '../components/bno/StrategicPartnershipsSection';

const BNO: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('BNO Ön Görüşme');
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

  const complementaryModules = [
    {
      title: 'Bilim & STEAM (Nutty Scientists)',
      tag: 'STEAM',
      desc: 'İnteraktif bilim tiyatroları, uygulamalı okul atölyeleri ve yaparak öğrenilen bilim kitleri.',
      link: '/bilim-steam',
      icon: Atom,
      bg: 'bg-purple-100 text-brand-purple',
      badgeBg: 'bg-purple-50 text-brand-purple',
    },
    {
      title: 'Kariyer Atlası',
      tag: 'Rehber',
      desc: 'Üniversite bölümleri, taban puanlar, mezuniyet çıktıları ve mesleki trend analizi.',
      link: '/programlar/bno/kariyer-atlasi',
      icon: BookOpen,
      bg: 'bg-blue-100 text-blue-600',
      badgeBg: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Sınavlar Rehberi',
      tag: 'Sınav',
      desc: 'LGS, YKS ve uluslararası sınav kılavuzları, katsayıları ve hazırlık stratejileri.',
      link: '/programlar/bno/sinavlar-rehberi',
      icon: FileText,
      bg: 'bg-amber-100 text-amber-700',
      badgeBg: 'bg-amber-50 text-amber-700',
    },
    {
      title: 'Yurt Dışı Eğitim & Danışmanlık',
      tag: 'ACADEMIX',
      desc: 'ACADEMIX iş birliğiyle ülke, üniversite, dil okulu ve kabul başvuru takvimi yol haritası.',
      link: '/yurt-disi-egitim',
      icon: Globe,
      bg: 'bg-indigo-100 text-indigo-600',
      badgeBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Uluslararası Programlar & Sınavlar',
      tag: 'AP • IB • SAT • Dil',
      desc: 'AP, IB Diploma, A Level, Digital SAT, IELTS ve TOEFL iBT hazırlık ve strateji rehberleri.',
      link: '/ap-sinavi',
      icon: GraduationCap,
      bg: 'bg-emerald-100 text-emerald-700',
      badgeBg: 'bg-emerald-50 text-emerald-700'
    }
  ];

  const handleOpenConsultation = (customTopic?: string) => {
    setConsultationTopic(customTopic || 'BNO Ön Görüşme');
    setModalForm(prev => ({ ...prev, notes: '' }));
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
        leadTemperature: 'Sıcak',
        lastCallNote: `BNO ön görüşme konusu: ${consultationTopic}${modalForm.notes.trim() ? `\nNotlar: ${modalForm.notes.trim()}` : ''}`
      });
    } catch (err) {
      console.warn('CRM sync notice:', err);
    }

    setIsSubmitted(true);
  };

  return (
    <div className="space-y-0 pb-24 relative selection:bg-brand-purple selection:text-white bg-[#FDFDFD]">
      
      {/* 1. BNO HERO SECTION: SADE VE BELİRTİLEN METİN YAPISI */}
      <section className="relative min-h-[55vh] flex items-center bg-gradient-to-br from-white via-purple-50/60 to-orange-50/70 overflow-hidden border-b border-purple-100">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[3rem] border-orange-100/70 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10 w-full">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,.72fr)] lg:gap-16">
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

          </div>
          <div className="home-hero-art hidden lg:grid" aria-hidden="true">
            <img src="/egitselisler-logo-01.png" alt="" />
          </div>
          </div>
        </div>
      </section>

      {/* 2. 6 ADIMLI PEDAGOJİK GELİŞİM MODELİ */}
      <section id="bno-metodoloji-section" className="py-20 bg-white border-b border-purple-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-brand-purple font-bold uppercase tracking-[0.25em] text-xs">
              METODOLOJİK TEMEL
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              BNO Koçluk Modeli Nasıl Çalışır?
            </h3>
            <p className="text-sm text-slate-600 font-medium">
              BNO gelişim yaklaşımının temelini oluşturan 6 adımlı pedagojik mimari.
            </p>
          </div>

          <ol className="relative mx-auto max-w-5xl border-l-2 border-purple-200 pl-6 sm:pl-10">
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
              <li key={item.step} className="relative border-b border-slate-200 py-6 first:pt-0 last:border-b-0 last:pb-0">
                <span className="absolute -left-[34px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-[5px] border-white bg-brand-purple ring-2 ring-purple-200 sm:-left-[50px]" aria-hidden="true" />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-8">
                  <span className="text-3xl font-black tabular-nums text-brand-purple" aria-label={`${item.step}. adım`}>{item.step}</span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h4 className="text-lg font-black text-slate-900">{item.title}</h4>
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand-purple">{item.tag}</span>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. BNO İÇERİKLERİ VE PROGRAM BAĞLANTILARI */}
      <section id="bno-icerikler-section" className="py-16 md:py-20 bg-purple-50/50 border-b border-purple-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-900">BNO İçerikleri</h2>
            <p className="text-sm text-slate-600">Kariyer keşfi, gelişim rehberleri ve tamamlayıcı eğitim alanlarını inceleyin.</p>
          </div>

          {/* İçeriklere Hızlı Erişim */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white rounded-2xl max-w-4xl mx-auto border border-slate-200 shadow-xs">
            {/* Kariyer Keşif Merkezi */}
            <Link
              to="/bno/kariyer-kesif-merkezi"
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-slate-700 hover:text-brand-purple hover:bg-purple-50/50 border border-slate-200 shadow-2xs"
            >
              <Compass className="w-3.5 h-3.5 text-brand-purple" />
              <span>Kariyer Keşfi</span>
            </Link>

            {/* Atölyeler */}
            <Link
              to="/atolyeler-ve-workshop#bno-atolyeleri"
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-slate-700 hover:text-brand-purple hover:bg-purple-50/50 border border-slate-200 shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
              <span>Atölyeler</span>
            </Link>

            {/* Uluslararası Akademik Programlar ve Sınavlar Sekmesi */}
            <Link
              to="/bno/uluslararasi-programlar"
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-purple-950 bg-purple-50 hover:bg-purple-100 border border-purple-200 shadow-2xs group"
              title="Uluslararası Akademik Programlar ve Sınavlar"
            >
              <Globe className="w-3.5 h-3.5 text-purple-700 group-hover:scale-110 transition-transform" />
              <span>Uluslararası Sınavlar</span>
              <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-purple-200/80 text-purple-950 uppercase">
                6 Program
              </span>
            </Link>

            {/* Aile Rehberi */}
            <Link
              to="/bno/aile-rehberi"
              className="py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer text-slate-700 hover:text-rose-600 hover:bg-rose-50/50 border border-slate-200 shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span>Aile Rehberi</span>
            </Link>

          </div>

          <div className="mx-auto max-w-5xl divide-y divide-slate-200 border-y border-slate-200">
            {complementaryModules.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <Link key={mod.link} to={mod.link}
                  className="group flex items-start gap-4 py-6 transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-brand-purple sm:items-center sm:gap-6 sm:px-4">
                  <span className="hidden w-10 shrink-0 text-xs font-black tabular-nums tracking-widest text-slate-400 sm:block">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${mod.bg}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-base font-black text-slate-900 group-hover:text-brand-purple sm:text-lg">{mod.title}</span>
                      <span className={`text-[10px] font-black uppercase tracking-wider ${mod.badgeBg}`}>{mod.tag}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{mod.desc}</span>
                  </span>
                  <ArrowRight className="mt-3 h-5 w-5 shrink-0 text-brand-purple transition-transform group-hover:translate-x-1 sm:mt-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* BNO rehberleri: İçerikler ayrı sayfalarda açılır */}
      <section className="border-b border-purple-100 bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {[
            {
              title: 'BNO Kariyer Keşif Merkezi',
              subtitle: 'Meslekleri Keşfet, Kendini Tanı, Geleceğini Planla',
              path: '/bno/kariyer-kesif-merkezi'
            },
            {
              title: 'BNO Portfolyo ve Gelişim Rehberi',
              subtitle: 'Notlarının Ötesinde Seni Anlatan Bir Hikâyen Var',
              path: '/bno/portfolyo-rehberi'
            },
            {
              title: 'BNO – Uluslararası Akademik Programlar ve Sınavlar',
              subtitle: 'BNO Global Vizyon • 6 Ana Program',
              path: '/bno/uluslararasi-programlar'
            },
            {
              title: 'BNO Aile Rehberi',
              subtitle: 'Geleceğe Hazırlanırken Yanında Olun',
              path: '/bno/aile-rehberi'
            }
          ].map((item, index) => (
            <Link key={item.path} to={item.path}
              className={`group relative flex min-h-52 flex-col justify-end overflow-hidden rounded-3xl border p-7 transition hover:border-brand-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple sm:p-10 ${index % 2 === 0 ? 'border-purple-100 bg-purple-50/70 hover:bg-purple-100/70' : 'border-orange-100 bg-orange-50/60 hover:bg-orange-100/70'}`}>
              <span className="pointer-events-none absolute -right-5 -top-8 text-[8rem] font-black leading-none text-brand-purple/10" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="text-xs font-black uppercase tracking-widest text-brand-purple">{item.title}</span>
              <h2 className="mt-3 text-2xl font-black text-slate-900 group-hover:text-brand-purple sm:text-3xl">
                {item.subtitle}
                <ArrowRight className="ml-3 inline-block h-6 w-6 align-middle" />
              </h2>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. STRATEJİK İŞBİRLİKLERİMİZ (Fixoku & Academix) */}
      <StrategicPartnershipsSection />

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
              <h4 className="text-sm font-black text-slate-900">Ön görüşme sonrasında ilk adım nedir?</h4>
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
                  Ücretsiz ön görüşme talep ederek öğrencinizin hedeflerine ve seviyesine uygun gelişim yolunu birlikte belirleyin.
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
                onClick={() => handleOpenConsultation()}
                className="px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ön Görüşme Talep Et</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ÖN GÖRÜŞME MODALI */}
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
                    Görüşme Konusu: {consultationTopic}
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
                      <span>BNO Ön Görüşme Formu</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                      {consultationTopic}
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
