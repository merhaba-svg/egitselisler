import React, { useState } from 'react';
import { 
  Sparkles, Cake, Tent, Compass, Drama, 
  ChevronDown, ChevronUp, CheckCircle2, Clock, 
  Users, Tag, ArrowRight, ShieldCheck, FileText,
  Mail, MessageSquare, Info
} from 'lucide-react';
import { NuttyProgram, NuttyPackage, TargetCustomerTag } from '../../types/nuttyPricingTypes';
import { NuttyPricingService } from '../../services/nuttyPricingService';
import { NuttyPackageTable } from './NuttyPackageTable';

interface NuttyProgramCardProps {
  program: NuttyProgram;
  isAdminView: boolean;
  onOpenProposal: (program: NuttyProgram, pkg: NuttyPackage) => void;
  onOpenEditPricing?: (program: NuttyProgram, pkg: NuttyPackage) => void;
  selectedTag?: TargetCustomerTag | 'all';
  defaultExpanded?: boolean;
}

export const NuttyProgramCard: React.FC<NuttyProgramCardProps> = ({
  program,
  isAdminView,
  onOpenProposal,
  onOpenEditPricing,
  selectedTag = 'all',
  defaultExpanded = true
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);

  // Pick appropriate Lucide Icon
  const getIcon = () => {
    switch (program.iconName) {
      case 'Cake': return <Cake className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Drama': return <Drama className="w-6 h-6" />;
      case 'Tent': return <Tent className="w-6 h-6" />;
      case 'Compass': return <Compass className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  const startingPriceFormatted = NuttyPricingService.formatTLWithKdv(program.startingPrice);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden transition-all hover:shadow-md">
      {/* Header Bar */}
      <div className="p-6 sm:p-7 border-b border-slate-100">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          
          {/* Title & Slogan */}
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.gradient} text-white flex items-center justify-center shadow-md flex-shrink-0 mt-0.5`}>
              {getIcon()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {program.name}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-purple-100 text-brand-purple border border-purple-200">
                  Nutty Scientists Global STEAM
                </span>
              </div>
              <p className="text-sm font-bold text-brand-orange">
                {program.subtitle}
              </p>
              {program.description && (
                <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  {program.description}
                </p>
              )}
            </div>
          </div>

          {/* Action Box / Status (No Public Price) */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 bg-purple-50/50 p-4 rounded-2xl border border-purple-100/80 flex-shrink-0">
            {isAdminView ? (
              <div>
                <div className="text-[10px] font-black uppercase tracking-wider text-rose-600 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Yönetici Başlangıç</span>
                </div>
                <div className="text-lg sm:text-xl font-black text-slate-900">
                  {startingPriceFormatted}
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  (+%20 Kâr Marjı ile)
                </div>
              </div>
            ) : (
              <div>
                <div className="text-[10px] font-black uppercase tracking-wider text-brand-purple flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Kuruma & Etkinliğe Özel</span>
                </div>
                <div className="text-base sm:text-lg font-black text-slate-900">
                  Özel Program Planlaması
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  Kişi sayısı ve mekana göre teklif alın
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => onOpenProposal(program, program.packages[0])}
                className="px-4 py-2 rounded-xl bg-brand-purple text-white hover:bg-brand-purple/90 font-bold text-xs transition-all shadow-xs flex items-center gap-1.5 justify-center flex-1 sm:flex-initial"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Bilgi & Teklif İste</span>
              </button>
              
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs transition-all flex items-center gap-1"
                aria-label="Paket Ayrıntılarını Göster"
              >
                <span>{isExpanded ? 'Gizle' : 'Program Detayı'}</span>
                {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

        </div>

        {/* Target Customers Tags */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 text-slate-400 text-xs font-bold mr-1">
            <Tag className="w-3.5 h-3.5" />
            <span>Uygun Alanlar & Yaş Grupları:</span>
          </div>
          {program.targetTags.map((tag) => {
            const isMatch = selectedTag === tag;
            return (
              <span
                key={tag}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  isMatch
                    ? 'bg-brand-purple text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tag}
              </span>
            );
          })}
        </div>
      </div>

      {/* Expanded Details & Package Table */}
      {isExpanded && (
        <div className="p-6 sm:p-7 bg-slate-50/50 space-y-6">
          
          {/* Key Features & Includes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Pakete Dahil Olanlar */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/70 shadow-2xs">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Program İçeriği & Dahil Olanlar</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {program.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Program Özellikleri & Avantajlar */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/70 shadow-2xs">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-orange" />
                <span>Eğitsel Kazanımlar & Standartlar</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {program.features.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-1.5 flex-shrink-0" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Package Options Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-purple" />
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
                  {isAdminView ? 'Paket Seçenekleri & Fiyatlandırma' : 'Seans & Uygulama Formatı Seçenekleri'}
                </h4>
              </div>
              <span className="text-[11px] font-bold text-slate-500">
                {isAdminView ? '* Tüm fiyatlar KDV hariçtir.' : '* Kurumunuza özel tarih ve kişi sayısına göre planlanır.'}
              </span>
            </div>

            <NuttyPackageTable
              program={program}
              isAdminView={isAdminView}
              onOpenProposal={onOpenProposal}
              onOpenEditPricing={onOpenEditPricing}
            />
          </div>

        </div>
      )}
    </div>
  );
};
