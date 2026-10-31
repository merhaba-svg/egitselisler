import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Globe, BookOpen, GraduationCap, CheckCircle2 } from 'lucide-react';

export type InternationalProgramId = 'ap' | 'ib' | 'alevel' | 'sat' | 'ielts' | 'toefl';

interface NavItem {
  id: InternationalProgramId;
  label: string;
  shortName: string;
  subtitle: string;
  path: string;
  badge: string;
  badgeColor: string;
}

export const INTERNATIONAL_PROGRAMS_NAV: NavItem[] = [
  {
    id: 'ap',
    label: 'AP – Advanced Placement',
    shortName: 'AP',
    subtitle: 'College Board Üniversite Dersleri',
    path: '/ap-sinavi',
    badge: 'College Board',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  {
    id: 'ib',
    label: 'IB – International Baccalaureate',
    shortName: 'IB Diploma',
    subtitle: 'Uluslararası Bakalorya (DP)',
    path: '/ib-diploma',
    badge: 'IB World',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  {
    id: 'alevel',
    label: 'A Level',
    shortName: 'A Level',
    subtitle: 'İngiltere & Global Alan Uzmanlığı',
    path: '/a-level',
    badge: 'Cambridge / Edexcel',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200'
  },
  {
    id: 'sat',
    label: 'SAT',
    shortName: 'Digital SAT',
    subtitle: 'Dijital Üniversite Giriş Sınavı',
    path: '/sat-sinavi',
    badge: 'College Board',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200'
  },
  {
    id: 'ielts',
    label: 'IELTS',
    shortName: 'IELTS Academic',
    subtitle: 'Uluslararası İngilizce Dil Yeterliliği',
    path: '/ielts-sinavi',
    badge: 'British Council / IDP',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200'
  },
  {
    id: 'toefl',
    label: 'TOEFL iBT',
    shortName: 'TOEFL iBT',
    subtitle: 'Akademik İngilizce Yeterlilik (ETS)',
    path: '/toefl-sinavi',
    badge: 'ETS',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
  }
];

interface Props {
  activeId: InternationalProgramId;
  onSelectTab?: (id: InternationalProgramId) => void;
  isEmbedded?: boolean;
}

export const InternationalProgramsNav: React.FC<Props> = ({ 
  activeId, 
  onSelectTab,
  isEmbedded = false 
}) => {
  return (
    <div className={`w-full ${isEmbedded ? '' : 'bg-white border-b border-slate-200 shadow-2xs'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Section title if embedded */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse"></span>
            <span className="text-[11px] font-black tracking-widest text-slate-400 uppercase">
              Uluslararası Akademik Programlar ve Sınavlar
            </span>
          </div>
          <span className="text-[11px] font-bold text-slate-500">
            6 Ana Program & Sınav Rehberi
          </span>
        </div>

        {/* 6 Tabs Grid / Scrollable */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-1 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {INTERNATIONAL_PROGRAMS_NAV.map((item) => {
            const isActive = activeId === item.id;
            
            const content = (
              <div className="flex flex-col items-start text-left">
                <div className="flex items-center gap-1.5 w-full">
                  <span className="font-black text-xs tracking-tight whitespace-nowrap">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
                  )}
                </div>
                <span className={`text-[10px] truncate max-w-[190px] font-medium block mt-0.5 ${isActive ? 'text-purple-100' : 'text-slate-500'}`}>
                  {item.subtitle}
                </span>
              </div>
            );

            if (onSelectTab) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`px-4 py-2.5 rounded-2xl shrink-0 transition-all border text-left cursor-pointer ${
                    isActive
                      ? 'bg-brand-purple text-white border-brand-purple shadow-md shadow-brand-purple/20'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  {content}
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                to={item.path}
                className={`px-4 py-2.5 rounded-2xl shrink-0 transition-all border text-left cursor-pointer ${
                  isActive
                    ? 'bg-brand-purple text-white border-brand-purple shadow-md shadow-brand-purple/20'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80 hover:border-slate-300'
                }`}
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default InternationalProgramsNav;
