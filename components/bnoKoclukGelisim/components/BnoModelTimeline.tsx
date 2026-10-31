import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  Target, 
  Calendar, 
  CheckCircle, 
  BarChart3, 
  ChevronRight,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { BNO_ORTAK_GELISIM_MODELI } from '../data';

const iconMap: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Calendar: <Calendar className="w-6 h-6" />,
  CheckCircle: <CheckCircle className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />
};

interface Props {
  onSelectStep?: (stepNumber: number) => void;
  className?: string;
}

export const BnoModelTimeline: React.FC<Props> = ({ onSelectStep, className = '' }) => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const currentStepData = BNO_ORTAK_GELISIM_MODELI.find(s => s.step === activeStep) || BNO_ORTAK_GELISIM_MODELI[0];

  const handleStepClick = (stepNum: number) => {
    setActiveStep(stepNum);
    if (onSelectStep) onSelectStep(stepNum);
  };

  return (
    <div className={`bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm ${className}`}>
      {/* Header section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 text-brand-purple text-xs font-black uppercase tracking-widest mb-3 border border-purple-200">
          <ShieldCheck className="w-4 h-4 text-brand-purple" />
          BNO ORTAK GELİŞİM MODELİ
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
          6 Aşamalı Bilinçli Koçluk Metodolojisi
        </h3>
        <p className="text-slate-600 text-sm sm:text-base mt-2 font-normal">
          Tüm BNO Gelişim programlarımız (Lise, Global, LGS) öğrencimizin durumunu doğru teşhis eden, ölçülebilir ve sürdürülebilir başarı üreten bu ortak omurga üzerinden ilerler.
        </p>
      </div>

      {/* 6 Steps Horizontal / Responsive Grid Timeline */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
        {BNO_ORTAK_GELISIM_MODELI.map((item) => {
          const isSelected = activeStep === item.step;
          return (
            <button
              key={item.step}
              onClick={() => handleStepClick(item.step)}
              className={`relative text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 border flex flex-col justify-between cursor-pointer group ${
                isSelected
                  ? 'bg-brand-purple text-white border-brand-purple shadow-lg shadow-purple-900/20 ring-2 ring-purple-400/40'
                  : 'bg-slate-50 hover:bg-slate-100/80 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                  isSelected ? 'bg-white/20 text-white border border-white/30' : 'bg-white text-slate-500 border border-slate-200'
                }`}>
                  0{item.step}
                </span>
                <div className={`transition-transform duration-300 ${isSelected ? 'text-amber-300 scale-110' : 'text-slate-400 group-hover:text-brand-purple'}`}>
                  {iconMap[item.iconName] || <Sparkles className="w-5 h-5" />}
                </div>
              </div>

              <div>
                <h4 className={`text-base font-black tracking-tight ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                  {item.title}
                </h4>
                <p className={`text-xs mt-0.5 line-clamp-1 font-medium ${isSelected ? 'text-purple-100' : 'text-slate-500'}`}>
                  {item.subtitle}
                </p>
              </div>

              {/* Little active indicator pip */}
              {isSelected && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-brand-orange rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Step Spotlight Banner */}
      <div className="bg-gradient-to-r from-purple-50 via-white to-amber-50/50 rounded-2xl p-6 sm:p-8 border border-purple-200 text-slate-900 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-brand-purple text-xs font-black uppercase tracking-wider px-3 py-1 bg-purple-100/80 rounded-full border border-purple-200">
                Aşama 0{currentStepData.step} / 06
              </span>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                {currentStepData.subtitle}
              </span>
            </div>
            <h4 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight flex items-center gap-3">
              <span className="text-brand-purple">{currentStepData.title}</span>
              <ChevronRight className="w-6 h-6 text-slate-400 hidden sm:inline-block" />
              <span className="text-lg sm:text-xl font-bold text-slate-700">{currentStepData.subtitle}</span>
            </h4>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {currentStepData.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            {activeStep > 1 && (
              <button
                onClick={() => handleStepClick(activeStep - 1)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 transition cursor-pointer border border-slate-200 shadow-xs"
              >
                ← Önceki Adım
              </button>
            )}
            {activeStep < 6 ? (
              <button
                onClick={() => handleStepClick(activeStep + 1)}
                className="px-5 py-2.5 rounded-xl text-xs font-black text-white bg-brand-purple hover:bg-brand-purple/90 transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-purple-900/20"
              >
                Sonraki Adım: {BNO_ORTAK_GELISIM_MODELI[activeStep].title}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => handleStepClick(1)}
                className="px-5 py-2.5 rounded-xl text-xs font-black text-white bg-brand-orange hover:bg-brand-orange/90 transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-orange-900/20"
              >
                Başa Dön (01 TANI)
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
