import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Compass, 
  Globe, 
  GraduationCap, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  Users, 
  CheckCircle2, 
  PhoneCall, 
  BookOpen,
  Layers,
  ChevronRight,
  TrendingUp,
  HelpCircle,
  Eye,
  Calendar,
  FileText
} from 'lucide-react';
import { BNO_PROGRAMS } from '../components/bnoKoclukGelisim/data';
import { BnoProgramId } from '../components/bnoKoclukGelisim/types';
import { ProgramCard } from '../components/bnoKoclukGelisim/components/ProgramCard';
import { BnoModelTimeline } from '../components/bnoKoclukGelisim/components/BnoModelTimeline';
import { BnoWorkAreasGrid } from '../components/bnoKoclukGelisim/components/BnoWorkAreasGrid';
import { BnoSpeedReadingSection } from '../components/bnoKoclukGelisim/components/BnoSpeedReadingSection';
import { BnoParentCommunicationSection } from '../components/bnoKoclukGelisim/components/BnoParentCommunicationSection';
import { BnoFaqAccordion } from '../components/bnoKoclukGelisim/components/BnoFaqAccordion';
import { DevelopmentScorecard } from '../components/bnoKoclukGelisim/components/DevelopmentScorecard';
import { ProgramDetailView } from '../components/bnoKoclukGelisim/components/ProgramDetailView';
import { ProgramApplicationModal } from '../components/bnoKoclukGelisim/components/ProgramApplicationModal';
import { getStudentScorecard } from '../components/bnoKoclukGelisim/storage';

export const BNOKoclukGelisim: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const programParam = searchParams.get('program') as BnoProgramId | null;
  const actionParam = searchParams.get('action');

  const [selectedProgramId, setSelectedProgramId] = useState<BnoProgramId | null>(
    programParam && BNO_PROGRAMS[programParam] ? programParam : null
  );

  // Application Modal state
  const [isAppModalOpen, setIsAppModalOpen] = useState<boolean>(false);
  const [modalProgramId, setModalProgramId] = useState<BnoProgramId>('bno-lise');
  const [modalType, setModalType] = useState<'program_application' | 'consultation_request'>('program_application');

  // Handle URL param changes
  useEffect(() => {
    if (programParam && BNO_PROGRAMS[programParam]) {
      setSelectedProgramId(programParam);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setSelectedProgramId(null);
    }
  }, [programParam]);

  // Handle consultation action from nav
  useEffect(() => {
    if (actionParam === 'consultation') {
      setModalType('consultation_request');
      setIsAppModalOpen(true);
    }
  }, [actionParam]);

  const handleOpenDetail = (pId: string) => {
    setSelectedProgramId(pId as BnoProgramId);
    setSearchParams({ program: pId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToOverview = () => {
    setSelectedProgramId(null);
    setSearchParams({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApply = (pId: string) => {
    setModalProgramId(pId as BnoProgramId);
    setModalType('program_application');
    setIsAppModalOpen(true);
  };

  const handleOpenConsultation = (pId: string = 'bno-lise') => {
    setModalProgramId(pId as BnoProgramId);
    setModalType('consultation_request');
    setIsAppModalOpen(true);
  };

  const previewScorecard = getStudentScorecard('bno-demo-student', 'bno-lise');

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-brand-purple selection:text-white font-sans">
      
      {/* If a program detail view is active, render ProgramDetailView */}
      {selectedProgramId && BNO_PROGRAMS[selectedProgramId] ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <ProgramDetailView
            program={BNO_PROGRAMS[selectedProgramId]}
            onBack={handleBackToOverview}
            onApply={handleOpenApply}
            onRequestConsultation={handleOpenConsultation}
          />
        </div>
      ) : (
        /* Main Landing Overview */
        <div className="space-y-20 pb-28">
          
          {/* 1. HERO SECTION */}
          <section className="relative overflow-hidden pt-10 pb-16 sm:pt-20 sm:pb-24 border-b border-slate-100 bg-gradient-to-b from-purple-50/40 via-white to-white">
            {/* Ambient Background Accents */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-purple-100/50 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="absolute top-1/3 left-10 w-[400px] h-[250px] bg-orange-100/40 blur-[90px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-purple-200 text-xs font-black uppercase tracking-widest text-brand-purple shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                EĞİTSEL İŞLER AKADEMİSİ • BNO EĞİTİM VE GELİŞİM
              </div>

              {/* Requested Title: BNO KOÇLUK VE GELİŞİM */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-950 tracking-tight leading-none max-w-5xl mx-auto">
                BNO KOÇLUK <br />
                <span className="text-brand-purple">
                  VE GELİŞİM
                </span>
              </h1>

              {/* Exact Requested Subtitle */}
              <div className="text-lg sm:text-2xl font-bold text-brand-orange tracking-wide">
                Kendini Tanı • Hedefini Belirle • Geleceğini Planla
              </div>

              {/* Exact Requested Description */}
              <div className="max-w-3xl mx-auto space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                <p>
                  BNO Koçluk Programları; öğrencinin akademik gelişimini, çalışma alışkanlıklarını, güçlü yönlerini, meslek ve bölüm tercihlerini ve gelecek hedeflerini birlikte ele alan kişiye özel gelişim programlarıdır.
                </p>
                <p className="text-slate-500 text-xs sm:text-sm">
                  Amacımız öğrenci adına karar vermek değil; öğrencinin kendini tanımasını, doğru hedefler oluşturmasını ve kendi gelişim sürecinin sorumluluğunu almasını desteklemektir.
                </p>
              </div>

              {/* Exact Requested Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <a
                  href="#programlar"
                  className="px-8 py-4 rounded-2xl bg-brand-purple hover:bg-brand-purple/90 text-white font-black uppercase tracking-wider text-xs transition shadow-lg shadow-brand-purple/25 flex items-center gap-2 cursor-pointer"
                >
                  PROGRAMLARI İNCELE
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => handleOpenConsultation('bno-lise')}
                  className="px-8 py-4 rounded-2xl bg-white hover:bg-orange-50 text-brand-orange font-black uppercase tracking-wider text-xs transition border-2 border-brand-orange flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <PhoneCall className="w-4 h-4 text-brand-orange" />
                  ÖN GÖRÜŞME TALEP ET
                </button>
              </div>

              {/* Metric Highlights Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto pt-10 text-left">
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
                  <span className="text-2xl sm:text-3xl font-black text-brand-purple">3</span>
                  <p className="text-xs text-slate-500 font-medium mt-1">Özel Tasarlanmış Ana Program</p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
                  <span className="text-2xl sm:text-3xl font-black text-brand-orange">6 Adım</span>
                  <p className="text-xs text-slate-500 font-medium mt-1">BNO Ortak Gelişim Modeli</p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
                  <span className="text-2xl sm:text-3xl font-black text-indigo-600">11 Boyut</span>
                  <p className="text-xs text-slate-500 font-medium mt-1">Öğrenci Gelişim Karnesi</p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
                  <span className="text-2xl sm:text-3xl font-black text-emerald-600">Birebir</span>
                  <p className="text-xs text-slate-500 font-medium mt-1">Haftalık Takip & Veli Raporu</p>
                </div>
              </div>

            </div>
          </section>

          {/* 2. BNO KOÇLUK NASIL ÇALIŞIR? (6-STEP TIMELINE) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <span className="text-brand-orange font-bold uppercase tracking-[0.3em] text-xs">
                METODOLOJİ
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                BNO Koçluk Nasıl Çalışır?
              </h2>
              <p className="text-slate-500 text-sm">
                Tüm BNO koçluk süreçlerinin omurgasını oluşturan 6 adımlı pedagojik mimari.
              </p>
            </div>

            <BnoModelTimeline />
          </section>

          {/* 3. BNO'DA NELER ÜZERİNDE ÇALIŞIYORUZ? (16 WORK AREAS) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BnoWorkAreasGrid />
          </section>

          {/* 4. PROGRAMLARIMIZ (3 CARDS: LISE, GLOBAL, LGS) */}
          <section id="programlar" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-brand-orange font-bold uppercase tracking-[0.3em] text-xs">
                KOÇLUK PROGRAMLARI
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Programlarımız
              </h2>
              <p className="text-slate-500 text-sm sm:text-base">
                Lise kariyer yolculuğundan global üniversite kabullerine ve LGS hazırlık ritmine kadar 3 güçlü uzmanlık alanı.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.values(BNO_PROGRAMS).map(prog => (
                <ProgramCard
                  key={prog.id}
                  program={prog}
                  onViewDetails={handleOpenDetail}
                  onApply={handleOpenApply}
                  onRequestConsultation={handleOpenConsultation}
                  isFeatured={prog.id === 'bno-lise'}
                />
              ))}
            </div>
          </section>

          {/* 5. PROGRAM KARŞILAŞTIRMA (HANGİ BNO PROGRAMI SİZE UYGUN?) */}
          <section id="karsilastirma" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <span className="text-brand-orange font-bold uppercase tracking-[0.3em] text-xs">
                PROGRAM KARŞILAŞTIRMA
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                HANGİ BNO PROGRAMI SİZE UYGUN?
              </h2>
              <p className="text-slate-500 text-sm">
                Öğrencinin yaşı, sınıfı ve gelecek hedeflerine göre doğru programı seçin.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-black uppercase tracking-wider">
                    <tr>
                      <th className="p-4 sm:p-5">Program</th>
                      <th className="p-4 sm:p-5">Hedef Kitle</th>
                      <th className="p-4 sm:p-5">Kapsam & Temel Odak</th>
                      <th className="p-4 sm:p-5 text-center">İncele</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    {/* Row 1: BNO Lise */}
                    <tr className="hover:bg-purple-50/30 transition-colors">
                      <td className="p-4 sm:p-5 font-black text-slate-950">
                        <div className="flex items-center gap-2">
                          <Compass className="w-5 h-5 text-brand-purple" />
                          <span className="text-sm font-black">BNO LİSE</span>
                        </div>
                        <span className="text-[10px] text-brand-purple font-bold block mt-0.5">
                          Üniversite ve Gelecek Hazırlık
                        </span>
                      </td>
                      <td className="p-4 sm:p-5">
                        <span className="px-2.5 py-1 rounded-full bg-purple-50 text-brand-purple border border-purple-200 text-xs font-bold">
                          9–12. sınıf & Mezun
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-600">
                        Akademik gelişim + meslek + bölüm + üniversite hazırlığı + Fixoku hızlı okuma
                      </td>
                      <td className="p-4 sm:p-5 text-center">
                        <button
                          onClick={() => handleOpenDetail('bno-lise')}
                          className="px-4 py-2 rounded-xl bg-brand-purple hover:bg-brand-purple/90 text-white text-xs font-black uppercase tracking-wider transition inline-flex items-center gap-1 cursor-pointer shadow-sm shadow-purple-900/10"
                        >
                          DETAYLARI GÖR
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>

                    {/* Row 2: BNO Global */}
                    <tr className="hover:bg-indigo-50/30 transition-colors">
                      <td className="p-4 sm:p-5 font-black text-slate-950">
                        <div className="flex items-center gap-2">
                          <Globe className="w-5 h-5 text-indigo-600" />
                          <span className="text-sm font-black">BNO GLOBAL</span>
                        </div>
                        <span className="text-[10px] text-indigo-600 font-bold block mt-0.5">
                          Yurt Dışında Üniversite Hazırlığı
                        </span>
                      </td>
                      <td className="p-4 sm:p-5">
                        <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold">
                          9–12. sınıf
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-600">
                        Koçluk + yurt dışı üniversite hazırlığı + İngilizce planı + portfolyo & başvuru
                      </td>
                      <td className="p-4 sm:p-5 text-center">
                        <button
                          onClick={() => handleOpenDetail('bno-global')}
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-wider transition inline-flex items-center gap-1 cursor-pointer shadow-sm shadow-indigo-900/10"
                        >
                          DETAYLARI GÖR
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>

                    {/* Row 3: BNO LGS */}
                    <tr className="hover:bg-orange-50/30 transition-colors">
                      <td className="p-4 sm:p-5 font-black text-slate-950">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-5 h-5 text-brand-orange" />
                          <span className="text-sm font-black">BNO LGS</span>
                        </div>
                        <span className="text-[10px] text-brand-orange font-bold block mt-0.5">
                          Ortaokul Akademik Gelişim
                        </span>
                      </td>
                      <td className="p-4 sm:p-5">
                        <span className="px-2.5 py-1 rounded-full bg-orange-50 text-brand-orange border border-orange-200 text-xs font-bold">
                          6–8. sınıf
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-600">
                        Akademik gelişim + LGS hazırlığı + Fixoku paragraf & okuma + deneme sınav analizi
                      </td>
                      <td className="p-4 sm:p-5 text-center">
                        <button
                          onClick={() => handleOpenDetail('bno-lgs')}
                          className="px-4 py-2 rounded-xl bg-brand-orange hover:bg-brand-orange/90 text-white text-xs font-black uppercase tracking-wider transition inline-flex items-center gap-1 cursor-pointer shadow-sm shadow-orange-900/10"
                        >
                          DETAYLARI GÖR
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 6. BNO ÖĞRENCİ GELİŞİM KARNESİ */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-brand-orange font-bold uppercase tracking-[0.3em] text-xs">
                ÖLÇÜMLEME & ŞEFFAFLIK
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                BNO ÖĞRENCİ GELİŞİM KARNESİ
              </h2>
              <p className="text-slate-700 text-base font-semibold">
                Öğrencinin gelişimini yalnızca okul notlarıyla değerlendirmiyoruz.
              </p>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Düzenli olarak ölçtüğümüz 8 temel boyut: Akademik Performans, Öz Disiplin, Zaman Yönetimi, Motivasyon, Dikkat, Hedef Netliği, Sorumluluk ve Kendini Tanıma. Ayrıca Global programında İngilizce Gelişimi ve Yurt Dışı Hazırlık Seviyesi; Lise programında ise Meslek ve Bölüm Farkındalığı karnelendirilir.
              </p>
            </div>

            {/* Scorecard Display */}
            <div className="rounded-3xl overflow-hidden shadow-sm">
              <DevelopmentScorecard
                scorecard={previewScorecard}
                studentName="Örnek Öğrenci"
                isEditable={false}
              />
            </div>
          </section>

          {/* 7. HIZLI OKUMA VE ODAKLANMA (SPECIAL SECTION) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BnoSpeedReadingSection />
          </section>

          {/* 8. VELİ İLETİŞİMİ (SPECIAL SECTION) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BnoParentCommunicationSection />
          </section>

          {/* 9. SIK SORULAN SORULAR */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BnoFaqAccordion />
          </section>

          {/* 10. CTA (SON ÇAĞRI) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-r from-purple-50 via-white to-orange-50 p-8 sm:p-14 border border-purple-200/80 text-center space-y-6 shadow-md relative overflow-hidden">
              <div className="max-w-3xl mx-auto space-y-3 relative z-10">
                <span className="text-brand-orange font-bold uppercase tracking-[0.3em] text-xs">
                  BİRLİKTE BAŞARALIM
                </span>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  ÖĞRENCİNİZ İÇİN DOĞRU PROGRAMI BİRLİKTE BELİRLEYELİM
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  Kısa bir ön görüşmeyle öğrencinin ihtiyaçlarını değerlendirelim ve uygun BNO Koçluk Programını birlikte seçelim.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 relative z-10 pt-2">
                <button
                  onClick={() => handleOpenConsultation('bno-lise')}
                  className="px-8 py-4 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition shadow-lg shadow-purple-900/20 flex items-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  ÖN GÖRÜŞME TALEP ET
                </button>
                <a
                  href="#karsilastirma"
                  className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest transition border border-slate-300 cursor-pointer shadow-xs"
                >
                  PROGRAMLARI KARŞILAŞTIR
                </a>
              </div>
            </div>
          </section>

        </div>
      )}

      {/* Program Application / Consultation Modal */}
      <ProgramApplicationModal
        isOpen={isAppModalOpen}
        onClose={() => setIsAppModalOpen(false)}
        defaultProgramId={modalProgramId}
        defaultType={modalType}
      />

    </div>
  );
};
export default BNOKoclukGelisim;
