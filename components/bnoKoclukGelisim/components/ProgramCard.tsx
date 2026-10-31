import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  GraduationCap, 
  Globe, 
  Compass, 
  ChevronRight,
  Sparkles,
  Users
} from 'lucide-react';
import { BnoProgramDefinition } from '../types';

interface Props {
  program: BnoProgramDefinition;
  onViewDetails: (programId: string) => void;
  onApply: (programId: string) => void;
  onRequestConsultation: (programId: string) => void;
  isFeatured?: boolean;
}

export const ProgramCard: React.FC<Props> = ({
  program,
  onViewDetails,
  onApply,
  onRequestConsultation,
  isFeatured = false
}) => {
  const getIcon = () => {
    switch (program.id) {
      case 'bno-lise':
        return <Compass className="w-6 h-6 text-brand-purple" />;
      case 'bno-global':
        return <Globe className="w-6 h-6 text-indigo-600" />;
      case 'bno-lgs':
        return <GraduationCap className="w-6 h-6 text-brand-orange" />;
      default:
        return <Sparkles className="w-6 h-6 text-brand-purple" />;
    }
  };

  const getAccentBorder = () => {
    switch (program.id) {
      case 'bno-lise':
        return 'border-purple-200 hover:border-brand-purple hover:shadow-purple-100 ring-brand-purple/20';
      case 'bno-global':
        return 'border-indigo-200 hover:border-indigo-500 hover:shadow-indigo-100 ring-indigo-500/20';
      case 'bno-lgs':
        return 'border-orange-200 hover:border-brand-orange hover:shadow-orange-100 ring-brand-orange/20';
      default:
        return 'border-slate-200 hover:border-slate-400';
    }
  };

  const getButtonGradient = () => {
    switch (program.id) {
      case 'bno-lise':
        return 'bg-brand-purple hover:bg-brand-purple/90 text-white shadow-md shadow-brand-purple/20';
      case 'bno-global':
        return 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20';
      case 'bno-lgs':
        return 'bg-brand-orange hover:bg-brand-orange/90 text-white shadow-md shadow-brand-orange/20';
      default:
        return 'bg-brand-purple text-white';
    }
  };

  const getThemePill = () => {
    switch (program.id) {
      case 'bno-lise':
        return 'bg-purple-50 text-brand-purple border-purple-200';
      case 'bno-global':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'bno-lgs':
        return 'bg-orange-50 text-brand-orange border-orange-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div 
      className={`relative rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 ${getAccentBorder()} ${
        isFeatured ? 'ring-2' : ''
      }`}
    >
      {/* Top Banner & Soft Glow */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 rounded-full bg-purple-100/40 blur-3xl pointer-events-none"></div>

      <div className="p-6 sm:p-8 space-y-6 relative z-10 flex-grow">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
              {getIcon()}
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-purple block">
                {program.code}
              </span>
              <span className="text-xs text-slate-500 font-bold">
                {program.targetAudience}
              </span>
            </div>
          </div>

          <span className={`text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${getThemePill()}`}>
            {program.targetGrades.join(', ')}
          </span>
        </div>

        {/* Title and Purpose */}
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug">
            {program.title}
          </h3>
          <p className="text-xs sm:text-sm font-bold text-brand-orange mt-1">
            {program.subtitle}
          </p>
          <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-normal">
            {program.purpose}
          </p>
        </div>

        {/* Main Message Pill */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-0.5">
            Program Ana Mesajı
          </span>
          <span className="text-xs sm:text-sm font-bold italic text-slate-900">
            "{program.mainMessage}"
          </span>
        </div>

        {/* Top 5 Content Highlights */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
            Öne Çıkan 5 Temel İçerik:
          </span>
          <ul className="space-y-2 text-xs text-slate-700">
            {program.top5Features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-tight">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium text-slate-700">{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="p-6 sm:p-8 pt-4 border-t border-slate-100 bg-slate-50/80 space-y-2.5 relative z-10">
        <div className="space-y-2">
          {/* Main Inspection Button */}
          <button
            onClick={() => onViewDetails(program.id)}
            className={`w-full py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition shadow-sm flex items-center justify-center gap-2 cursor-pointer ${getButtonGradient()}`}
          >
            {program.id === 'bno-lise' && 'LİSE PROGRAMINI İNCELE'}
            {program.id === 'bno-global' && 'GLOBAL PROGRAMI İNCELE'}
            {program.id === 'bno-lgs' && 'LGS PROGRAMINI İNCELE'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            {/* Ön Görüşme Talep Et */}
            <button
              onClick={() => onRequestConsultation(program.id)}
              className="py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-white hover:bg-slate-100 text-slate-700 transition border border-slate-200 flex items-center justify-center gap-1 cursor-pointer"
            >
              Ön Görüşme
            </button>

            {/* Programa Başvur */}
            <button
              onClick={() => onApply(program.id)}
              className="py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider bg-white hover:bg-purple-50 text-brand-purple transition border border-purple-200 flex items-center justify-center gap-1 cursor-pointer"
            >
              Hemen Başvur
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
