import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Target, 
  Users, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  Award, 
  ChevronRight, 
  Layers,
  ArrowRight,
  Compass,
  Globe,
  GraduationCap,
  FileCheck
} from 'lucide-react';
import { BnoProgramDefinition, BnoProgramId } from '../types';
import { DevelopmentScorecard } from './DevelopmentScorecard';
import { getStudentScorecard } from '../storage';

interface Props {
  program: BnoProgramDefinition;
  onBack: () => void;
  onApply: (programId: BnoProgramId) => void;
  onRequestConsultation: (programId: BnoProgramId) => void;
}

export const ProgramDetailView: React.FC<Props> = ({
  program,
  onBack,
  onApply,
  onRequestConsultation
}) => {
  const [activeModuleTab, setActiveModuleTab] = useState<number>(1);
  const sampleScorecard = getStudentScorecard('demo-sample-student', program.id);

  const getHeroIcon = () => {
    switch (program.id) {
      case 'bno-lise':
        return <Compass className="w-10 h-10 text-brand-purple" />;
      case 'bno-global':
        return <Globe className="w-10 h-10 text-indigo-600" />;
      case 'bno-lgs':
        return <GraduationCap className="w-10 h-10 text-brand-orange" />;
      default:
        return <Sparkles className="w-10 h-10 text-brand-purple" />;
    }
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. HERO ALANI */}
      <section className="relative rounded-3xl bg-white text-slate-900 p-8 sm:p-14 border border-slate-200 shadow-sm overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/40 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-6 max-w-4xl">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-950 transition cursor-pointer px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            Tüm BNO Programlarına Dön
          </button>

          <div className="flex items-center gap-3">
            <span className="p-3 bg-purple-50 rounded-2xl border border-purple-100">
              {getHeroIcon()}
            </span>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-brand-purple block">
                {program.code} • BNO EĞİTİM VE GELİŞİM
              </span>
              <span className="text-sm text-brand-orange font-bold">
                {program.subtitle}
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            {program.title}
          </h1>

          <div className="inline-block p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
              ANA MESAJ
            </span>
            <p className="text-lg sm:text-xl font-bold italic text-slate-900">
              "{program.mainMessage}"
            </p>
          </div>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            {program.purpose}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onApply(program.id)}
              className="px-6 py-3.5 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-xl text-xs font-black uppercase tracking-wider transition shadow-md shadow-purple-900/20 flex items-center gap-2 cursor-pointer"
            >
              Programa Başvur
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onRequestConsultation(program.id)}
              className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider transition border border-slate-200 flex items-center gap-2 cursor-pointer shadow-xs"
            >
              Ücretsiz Ön Görüşme Talep Et
            </button>
          </div>
        </div>
      </section>

      {/* 2 & 3. PROGRAMIN AMACI & KİMLER İÇİN? */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-50 text-brand-purple border border-purple-100">
              <Target className="w-5 h-5" />
            </span>
            <h3 className="text-xs font-black uppercase tracking-widest text-brand-purple">
              BÖLÜM 02 • PROGRAMIN AMACI
            </h3>
          </div>
          <h4 className="text-2xl font-black text-slate-950 tracking-tight">
            Neyi ve Nasıl Hedefliyoruz?
          </h4>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {program.purpose}
          </p>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <span className="text-xs font-bold text-slate-900 block">Süreç Çıktıları:</span>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-purple"></span>
                Günübirlik ödev baskısı yerine kalıcı çalışma alışkanlığı
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-purple"></span>
                Ezbere tercih yerine derinlemesine yetenek ve karakter keşfi
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-purple"></span>
                Koç ve veli arasındaki şeffaf, ölçülebilir periyodik raporlama
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-50 text-brand-orange border border-orange-100">
              <Users className="w-5 h-5" />
            </span>
            <h3 className="text-xs font-black uppercase tracking-widest text-brand-orange">
              BÖLÜM 03 • KİMLER İÇİN?
            </h3>
          </div>
          <h4 className="text-2xl font-black text-slate-950 tracking-tight">
            Hedef Kitle ve Sınıf Seviyeleri
          </h4>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Bu program, <strong className="text-slate-900">{program.targetAudience}</strong> için özel olarak tasarlanmıştır.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {program.targetGrades.map(g => (
              <span key={g} className="px-4 py-2 rounded-xl bg-purple-50 border border-purple-200 text-brand-purple text-xs font-black">
                ✓ {g}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 font-medium">
            * Öğrencinin akademik geçmişi, çalışma temposu ve hedeflerine göre koçluk planı birebir kişiselleştirilir.
          </p>
        </div>
      </section>

      {/* 4. PROGRAM İÇERİĞİ (Modüller) */}
      <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 rounded-xl bg-purple-50 text-brand-purple border border-purple-100">
              <Layers className="w-5 h-5" />
            </span>
            <h3 className="text-xs font-black uppercase tracking-widest text-brand-purple">
              BÖLÜM 04 • KAPSAMLI PROGRAM İÇERİĞİ
            </h3>
          </div>
          <h2 className="text-3xl font-black text-slate-950 tracking-tight">
            Tüm Boyutlarıyla Modüller
          </h2>
          <p className="text-slate-600 text-sm font-normal mt-1">
            Program süresince adım adım işlenen konular, kazanımlar ve pratik çalışmalar.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {program.modules.map(mod => (
            <div 
              key={mod.number}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-brand-purple/40 hover:bg-white hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-purple-100 text-brand-purple border border-purple-200 font-black text-xs flex items-center justify-center">
                    0{mod.number}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Modül
                  </span>
                </div>
                <h4 className="text-base font-black text-slate-900">
                  {mod.title}
                </h4>
                <p className="text-xs text-slate-600 font-normal">
                  {mod.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80">
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {mod.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-brand-purple font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SINIF BAZLI YOL HARİTASI */}
      <section className="bg-white text-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
        <div className="max-w-3xl">
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple block mb-1">
            BÖLÜM 05 • SINIF BAZLI YOL HARİTASI
          </span>
          <h2 className="text-3xl font-black text-slate-950 tracking-tight">
            Her Sınıfta Doğru Odak
          </h2>
          <p className="text-slate-600 text-sm font-normal mt-1">
            Öğrencinin yaşına, gelişim dönemine ve sınav takvimine uygun adım adım ilerleme.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {program.gradeRoadmap.map((item, idx) => (
            <div 
              key={idx}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4 hover:border-brand-purple/40 hover:bg-white hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-purple-100 text-brand-purple text-xs font-black rounded-full border border-purple-200">
                  {item.grade}
                </span>
                <span className="text-[10px] font-bold text-slate-400">Adım {idx + 1}</span>
              </div>

              <h4 className="text-base font-black text-slate-900">
                {item.title}
              </h4>

              <ul className="space-y-2 text-xs text-slate-700">
                {item.focusItems.map((fi, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{fi}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. ÖĞRENCİYE KAZANDIRIR */}
      <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
        <div className="max-w-3xl">
          <span className="text-xs font-black uppercase tracking-widest text-emerald-700 block mb-1">
            BÖLÜM 06 • KAZANIMLAR
          </span>
          <h2 className="text-3xl font-black text-slate-950 tracking-tight">
            Bu Program Öğrenciye Ne Kazandırır?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {program.studentGains.map((gain, i) => (
            <div key={i} className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-200/80 flex items-start gap-3">
              <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                ✓
              </span>
              <div>
                <h4 className="text-sm font-black text-emerald-950">{gain}</h4>
                <p className="text-xs text-emerald-800/80 mt-1 font-medium">BNO bütünsel koçluk omurgasıyla kalıcı içsel beceri haline gelir.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7 & 8. GÖRÜŞME & TAKİP SİSTEMİ + VELİ DESTEĞİ */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-50 text-brand-purple border border-purple-100">
              <Calendar className="w-5 h-5" />
            </span>
            <h3 className="text-xs font-black uppercase tracking-widest text-brand-purple">
              BÖLÜM 07 • GÖRÜŞME & TAKİP SİSTEMİ
            </h3>
          </div>
          <h4 className="text-2xl font-black text-slate-950 tracking-tight">
            Düzenli Birebir Seans Rutini
          </h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            {program.meetingSystemSummary}
          </p>
          <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
              <strong>Her hafta:</strong> Tamamlanan ve tamamlanmayan ödev analizi
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
              <strong>Koç Notu:</strong> Öğrenci profiline işlenen özel seans günlüğü
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
              <strong>Sonraki Hedef:</strong> Bir sonraki seansa kadar somut aksiyon adımları
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-50 text-brand-orange border border-orange-100">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h3 className="text-xs font-black uppercase tracking-widest text-brand-orange">
              BÖLÜM 08 • VELİ DESTEĞİ & RAPORLAMA
            </h3>
          </div>
          <h4 className="text-2xl font-black text-slate-950 tracking-tight">
            Şeffaf Veli İletişimi
          </h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            {program.parentSupportSummary}
          </p>
          <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
              <strong>Aylık Veli Görüşmesi:</strong> Gelişim seyri ve ev içi destek stratejisi
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
              <strong>Resmi Veli Raporu:</strong> PDF olarak yazdırılabilen 11 boyutlu karne
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
              <strong>Öncelik Planı:</strong> Bir sonraki ayın odaklanılacak ders ve alışkanlıkları
            </div>
          </div>
        </div>
      </section>

      {/* 9. ÖĞRENCİ GELİŞİM KARNESİ ÖNİZLEMESİ */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-purple-50 text-brand-purple border border-purple-100">
            <Award className="w-5 h-5" />
          </span>
          <h3 className="text-xs font-black uppercase tracking-widest text-brand-purple">
            BÖLÜM 09 • ÖĞRENCİ GELİŞİM KARNESİ
          </h3>
        </div>
        <DevelopmentScorecard 
          scorecard={sampleScorecard}
          studentName="Örnek Öğrenci Profili"
          isEditable={false}
        />
      </section>

      {/* 10. BAŞVURU / İLETİŞİM BUTONLARI CALL TO ACTION */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-amber-50/60 text-slate-900 rounded-3xl p-8 sm:p-12 text-center space-y-6 border border-purple-200 shadow-sm">
        <div className="max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple">
            BÖLÜM 10 • BAŞVURU & İLETİŞİM
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            {program.title} ile Geleceği Birlikte İnşa Edelim
          </h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Öğrencinizin güçlü yönlerini keşfetmek, hedef lise veya üniversiteye güvenle hazırlanmasını sağlamak için hemen başvurun veya ücretsiz ön değerlendirme seansı talep edin.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => onApply(program.id)}
            className="px-8 py-4 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition shadow-md shadow-purple-900/20 flex items-center gap-2 cursor-pointer"
          >
            Programa Başvur
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onRequestConsultation(program.id)}
            className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 rounded-2xl text-xs font-black uppercase tracking-widest transition border border-slate-200 cursor-pointer shadow-xs"
          >
            Ücretsiz Ön Görüşme Talep Et
          </button>
        </div>
      </section>

    </div>
  );
};
