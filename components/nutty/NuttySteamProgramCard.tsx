import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, Clock, Users, MapPin, 
  ChevronDown, ChevronUp, Beaker, GraduationCap, 
  ShieldCheck, Tag, ArrowRight
} from 'lucide-react';
import { NuttySteamProgram } from '../../data/nuttyProgramsData';

interface NuttySteamProgramCardProps {
  program: NuttySteamProgram;
  onSelectForInquiry: (programShortTitle: string) => void;
}

export const NuttySteamProgramCard: React.FC<NuttySteamProgramCardProps> = ({ 
  program,
  onSelectForInquiry 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      id={`program-${program.id}`}
      className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between group"
    >
      <div>
        {/* Card Top Header */}
        <div className="p-6 sm:p-7 border-b border-slate-100 bg-gradient-to-r from-purple-50/40 via-white to-orange-50/30">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className={`px-3.5 py-1.5 rounded-xl text-xs font-black border shadow-2xs ${program.badgeBg}`}>
              {program.shortTitle}
            </span>
            <span className="px-3 py-1 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-200 shadow-2xs">
              {program.ageGroup}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-brand-orange flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {program.slogan}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-7 space-y-4">
          
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
              {program.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 line-clamp-3">
              {program.description}
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-purple flex-shrink-0" />
              <div className="text-[11px] font-bold text-slate-700 truncate">{program.duration}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-orange flex-shrink-0" />
              <div className="text-[11px] font-bold text-slate-700 truncate">{program.capacity}</div>
            </div>
          </div>

          {/* Program Highlights */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              Öne Çıkan Özellikler:
            </div>
            <ul className="space-y-1.5">
              {program.programHighlights.map((hl, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {program.tags.map((tag, idx) => (
              <span 
                key={idx}
                className="px-2.5 py-0.5 rounded-md bg-purple-50 text-brand-purple font-bold text-[10px] border border-purple-100"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Suitable Venues */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
              <MapPin className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
              <span className="font-bold text-slate-700">Uygun Alanlar:</span>
              <span className="truncate">{program.suitableVenues.join(', ')}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Action Footer & Expandable Section */}
      <div className="px-6 sm:px-7 pb-6 sm:pb-7 space-y-3">
        
        {/* Toggle Details Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs transition-colors flex items-center justify-center gap-1.5"
        >
          <Beaker className="w-3.5 h-3.5 text-brand-purple" />
          <span>{isExpanded ? 'İçerik ve Deneyleri Gizle' : 'Detayları ve Deneyleri İncele'}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
        </button>

        {/* Primary CTA Button for Inquiry */}
        <button
          onClick={() => onSelectForInquiry(program.shortTitle)}
          className="w-full py-3.5 px-4 rounded-2xl bg-brand-purple hover:bg-brand-purple/90 text-white font-black text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:bg-brand-purple"
        >
          <span>{program.ctaButtonText}</span>
          <ArrowRight className="w-4 h-4 text-brand-yellow" />
        </button>

        {/* EXPANDED ACCORDION: Experiments, Learning Outcomes, Inclusions */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-5 text-left animate-fadeIn">
            
            {/* Experiments List */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-black text-slate-900">
                <Beaker className="w-4 h-4 text-brand-purple" />
                <span>Uygulanan Deneyler & İstasyonlar ({program.experiments.length})</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {program.experiments.map((exp, idx) => (
                  <div 
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-slate-800">
                        {idx + 1}. {exp.title}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-slate-600 border border-slate-200">
                        {exp.field}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Outcomes */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-black text-slate-900">
                <GraduationCap className="w-4 h-4 text-brand-purple" />
                <span>STEAM & Pedagojik Kazanımlar</span>
              </div>
              <div className="space-y-1.5">
                {program.learningOutcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 bg-purple-50/50 p-2 rounded-lg border border-purple-100/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple flex-shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Included Services */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-black text-slate-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Dahil Olan Hizmetler</span>
              </div>
              <div className="space-y-1.5">
                {program.includedServices.map((service, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
