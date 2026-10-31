import React, { useState } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Compass, 
  TrendingUp, 
  Sparkles, 
  Heart, 
  Zap, 
  BookOpen, 
  Target, 
  Clock, 
  Flame, 
  ShieldCheck, 
  Award, 
  Globe, 
  Plane, 
  Building2,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { BNO_WORK_AREAS, BnoWorkArea } from '../data';

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Clock: <Clock className="w-5 h-5" />,
  Flame: <Flame className="w-5 h-5" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Globe: <Globe className="w-5 h-5" />,
  Plane: <Plane className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />
};

export const BnoWorkAreasGrid: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'akademik' | 'kariyer' | 'kisisel' | 'sinav_global'>('all');

  const filteredAreas = selectedFilter === 'all' 
    ? BNO_WORK_AREAS 
    : BNO_WORK_AREAS.filter(area => area.category === selectedFilter);

  const filters = [
    { id: 'all', label: 'Tüm Alanlar (16)' },
    { id: 'akademik', label: 'Akademik Başarı & Okuma' },
    { id: 'kariyer', label: 'Meslek & Kariyer Keşfi' },
    { id: 'kisisel', label: 'Öz Farkındalık & Disiplin' },
    { id: 'sinav_global', label: 'Sınav & Yurt Dışı' }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-brand-purple text-xs font-black uppercase tracking-widest">
          <Layers className="w-3.5 h-3.5 text-brand-purple" />
          KAPSAMLI GELİŞİM ÇERÇEVESİ
        </div>
        <h3 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
          BNO'da Neler Üzerinde Çalışıyoruz?
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Öğrencinin potansiyelini tek bir test skoruna indirgemeden; bilişsel becerilerden kariyer vizyonuna, okuma hızından öz disipline kadar 16 temel boyutta çalışıyoruz.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {filters.map(filter => (
          <button
            key={filter.id}
            onClick={() => setSelectedFilter(filter.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === filter.id
                ? 'bg-brand-purple text-white font-black shadow-md shadow-purple-900/20'
                : 'bg-white text-slate-600 hover:text-slate-950 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* 16 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredAreas.map(area => (
          <div 
            key={area.id}
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-purple/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-md group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-brand-purple flex items-center justify-center border border-purple-100 group-hover:scale-110 group-hover:bg-purple-100 transition-all">
                  {iconMap[area.icon] || <Sparkles className="w-5 h-5 text-brand-purple" />}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {area.id.padStart(2, '0')}
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900 group-hover:text-brand-purple transition-colors">
                  {area.title}
                </h4>
                <p className="text-xs text-slate-600 font-normal leading-relaxed mt-1.5">
                  {area.desc}
                </p>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5 text-brand-purple font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" />
                Birebir Koçluk
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-400">
                {area.category === 'akademik' ? 'Akademik' : area.category === 'kariyer' ? 'Kariyer' : area.category === 'kisisel' ? 'Gelişim' : 'Global / Sınav'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
