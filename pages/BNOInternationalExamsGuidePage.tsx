import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Globe, ArrowRight, ShieldCheck, CheckCircle2, BookOpen } from 'lucide-react';
import { InternationalExamsOverviewSection } from '../components/InternationalExamsOverviewSection';
import AcademixLogo from '../components/AcademixLogo';

const BNOInternationalExamsGuidePage: React.FC = () => {
  const examLinks = [
    { name: 'AP – Advanced Placement', path: '/ap-sinavi', badge: 'College Board', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    { name: 'IB – International Baccalaureate', path: '/ib-diploma', badge: 'IB World School', color: 'bg-blue-50 text-blue-800 border-blue-200' },
    { name: 'A Level (Cambridge & Edexcel)', path: '/a-level', badge: 'İngiltere & Global', color: 'bg-amber-50 text-amber-800 border-amber-200' },
    { name: 'SAT (Dijital Sınav)', path: '/sat-sinavi', badge: 'College Board', color: 'bg-purple-50 text-purple-800 border-purple-200' },
    { name: 'IELTS Academic', path: '/ielts-sinavi', badge: 'British Council & IDP', color: 'bg-rose-50 text-rose-800 border-rose-200' },
    { name: 'TOEFL iBT', path: '/toefl-sinavi', badge: 'ETS', color: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link to="/" className="hover:text-brand-purple transition">Ana Sayfa</Link>
          <span>/</span>
          <Link to="/bno" className="hover:text-brand-purple transition">BNO – Büyüyünce Ne Olacaksın?</Link>
          <span>/</span>
          <span className="text-brand-purple">Uluslararası Akademik Programlar ve Sınav Rehberi</span>
        </div>

        {/* Hızlı Erişim Kartları */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-black text-brand-purple uppercase tracking-widest block mb-1">
                Kapsamlı Sınav Sayfaları
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Uluslararası Program ve Sınav Detayları
              </h2>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
              <span>Yurt Dışı Kabul Partneri:</span>
              <AcademixLogo size="sm" showSubtitle={false} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {examLinks.map((exam) => (
              <Link
                key={exam.path}
                to={exam.path}
                className="p-4 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200 hover:border-brand-purple transition-all group flex items-center justify-between"
              >
                <div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${exam.color}`}>
                    {exam.badge}
                  </span>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-brand-purple transition-colors mt-2">
                    {exam.name}
                  </h4>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-purple group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>

        {/* 6 Sekmeli İnteraktif Karşılaştırma ve Rehber Bileşeni */}
        <InternationalExamsOverviewSection />

      </div>
    </div>
  );
};

export default BNOInternationalExamsGuidePage;
