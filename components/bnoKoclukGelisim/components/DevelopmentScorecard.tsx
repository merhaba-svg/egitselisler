import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  Legend, 
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { 
  BarChart3, 
  Award, 
  Edit3, 
  Save, 
  Check, 
  TrendingUp, 
  RefreshCw,
  Info
} from 'lucide-react';
import { BnoStudentScorecard } from '../types';
import { BNO_SCORECARD_CATEGORIES } from '../data';
import { saveStudentScorecard } from '../storage';

interface Props {
  scorecard: BnoStudentScorecard;
  studentName?: string;
  isEditable?: boolean;
  onSaved?: (updated: BnoStudentScorecard) => void;
}

export const DevelopmentScorecard: React.FC<Props> = ({
  scorecard: initialScorecard,
  studentName = 'Öğrenci',
  isEditable = true,
  onSaved
}) => {
  const [scorecard, setScorecard] = useState<BnoStudentScorecard>(initialScorecard);
  const [chartType, setChartType] = useState<'radar' | 'bar'>('radar');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Transform data for recharts
  const chartData = BNO_SCORECARD_CATEGORIES.map(cat => {
    const scoreObj = (scorecard.scores as any)[cat.key] || { initial: 5, midterm: 6, final: 7 };
    return {
      category: cat.title,
      shortName: cat.title.length > 14 ? cat.title.slice(0, 12) + '..' : cat.title,
      'Başlangıç': scoreObj.initial,
      'Ara Değerlendirme': scoreObj.midterm,
      'Final / Güncel': scoreObj.final,
      fullTitle: cat.title
    };
  });

  // Calculate average scores
  const calcAverage = (stage: 'initial' | 'midterm' | 'final') => {
    const values = Object.values(scorecard.scores).map(s => s[stage]);
    if (values.length === 0) return 0;
    const sum = values.reduce((a, b) => a + b, 0);
    return Number((sum / values.length).toFixed(1));
  };

  const avgInitial = calcAverage('initial');
  const avgMidterm = calcAverage('midterm');
  const avgFinal = calcAverage('final');
  const totalGrowth = Number((avgFinal - avgInitial).toFixed(1));

  const handleScoreChange = (
    key: string, 
    stage: 'initial' | 'midterm' | 'final', 
    val: number
  ) => {
    const clamped = Math.max(1, Math.min(10, val));
    setScorecard(prev => ({
      ...prev,
      scores: {
        ...prev.scores,
        [key]: {
          ...(prev.scores as any)[key],
          [stage]: clamped
        }
      }
    }));
  };

  const handleSave = () => {
    saveStudentScorecard(scorecard);
    setSaveSuccess(true);
    setIsEditing(false);
    if (onSaved) onSaved(scorecard);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-100 space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-purple-50 text-brand-purple border border-purple-100">
              <Award className="w-5 h-5" />
            </span>
            <span className="text-xs font-black uppercase tracking-widest text-brand-purple">
              BNO ORTAK DEĞERLENDİRME ARACI
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-950 tracking-tight">
            BNO Öğrenci Gelişim Karnesi
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            11 temel yetkinlik alanında <strong className="text-slate-900">{studentName}</strong> için Başlangıç, Ara Değerlendirme ve Final gelişim seyri.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Chart Type Selector */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
            <button
              onClick={() => setChartType('radar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                chartType === 'radar' 
                  ? 'bg-white text-brand-purple shadow-xs font-black' 
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Radar Grafiği
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                chartType === 'bar' 
                  ? 'bg-white text-brand-purple shadow-xs font-black' 
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Karşılaştırmalı Bar
            </button>
          </div>

          {/* Edit / Save Action */}
          {isEditable && (
            isEditing ? (
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition shadow-md shadow-emerald-700/20 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Kaydet
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-xl text-xs font-black uppercase tracking-wider transition shadow-md shadow-purple-900/20 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                Puanları Düzenle
              </button>
            )
          )}
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-2xl flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          BNO Öğrenci Gelişim Karnesi puanları başarıyla kaydedildi!
        </div>
      )}

      {/* KPI Cards: Stage Averages */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">
            1. Başlangıç Ort.
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-slate-800">{avgInitial}</span>
            <span className="text-xs text-slate-400 font-bold">/ 10</span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium">İlk seans değerlendirmesi</span>
        </div>

        <div className="bg-orange-50/70 p-4 rounded-2xl border border-orange-200">
          <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange block">
            2. Ara Değerlendirme
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-brand-orange">{avgMidterm}</span>
            <span className="text-xs text-orange-600/70 font-bold">/ 10</span>
          </div>
          <span className="text-[10px] text-orange-700/80 font-medium">Dönem ortası kontrolü</span>
        </div>

        <div className="bg-purple-50/70 p-4 rounded-2xl border border-purple-200">
          <span className="text-[10px] font-black uppercase tracking-widest text-brand-purple block">
            3. Güncel / Final
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-brand-purple">{avgFinal}</span>
            <span className="text-xs text-purple-600/70 font-bold">/ 10</span>
          </div>
          <span className="text-[10px] text-purple-700/80 font-medium">Son seans düzeyi</span>
        </div>

        <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700 block">
            Genel Net Artış
          </span>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <span className="text-2xl font-black text-emerald-700">+{totalGrowth}</span>
            <span className="text-xs text-emerald-600 font-bold">Puan</span>
          </div>
          <span className="text-[10px] text-emerald-700 font-medium">Yetkinlik gelişimi</span>
        </div>
      </div>

      {/* Visual Chart Area */}
      <div className="bg-slate-50/60 rounded-2xl p-4 sm:p-6 border border-slate-200">
        <div className="h-[360px] sm:h-[420px] w-full">
          {chartType === 'radar' ? (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis 
                  dataKey="category" 
                  tick={{ fill: '#334155', fontSize: 11, fontWeight: 700 }}
                />
                <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="#cbd5e1" />
                <Radar 
                  name="Başlangıç" 
                  dataKey="Başlangıç" 
                  stroke="#94a3b8" 
                  fill="#94a3b8" 
                  fillOpacity={0.25} 
                />
                <Radar 
                  name="Ara Değerlendirme" 
                  dataKey="Ara Değerlendirme" 
                  stroke="#f28c28" 
                  fill="#f28c28" 
                  fillOpacity={0.35} 
                />
                <Radar 
                  name="Final / Güncel" 
                  dataKey="Final / Güncel" 
                  stroke="#6a4bc3" 
                  fill="#6a4bc3" 
                  fillOpacity={0.45} 
                />
                <Legend wrapperStyle={{ paddingTop: 20, fontSize: 12, fontWeight: 700 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="shortName" 
                  angle={-35} 
                  textAnchor="end" 
                  interval={0} 
                  tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }}
                />
                <YAxis domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip 
                  formatter={(value, name) => [`${value} / 10`, name]}
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 12, fontWeight: 700 }} />
                <Bar dataKey="Başlangıç" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Ara Değerlendirme" fill="#f28c28" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Final / Güncel" fill="#6a4bc3" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Interactive Scoring Table / Detail Breakdown */}
      <div className="border border-slate-200/80 rounded-2xl overflow-hidden">
        <div className="bg-slate-100/70 px-6 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-700">
            11 Boyutlu Puan Tablosu (1 - 10)
          </h4>
          <span className="text-[11px] font-bold text-slate-500">
            {isEditing ? 'Puanları doğrudan değiştirebilirsiniz' : 'Değerler salt okunur modda'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3">Gelişim Alanı</th>
                <th className="px-4 py-3 text-center w-28">Başlangıç</th>
                <th className="px-4 py-3 text-center w-28">Ara Dönem</th>
                <th className="px-4 py-3 text-center w-28">Final / Güncel</th>
                <th className="px-4 py-3 text-center w-24">Net İlerleme</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {BNO_SCORECARD_CATEGORIES.map(cat => {
                const s = (scorecard.scores as any)[cat.key] || { initial: 5, midterm: 6, final: 7 };
                const diff = s.final - s.initial;
                return (
                  <tr key={cat.key} className="hover:bg-slate-50/50 transition">
                    <td className="px-5 py-3 font-semibold text-slate-800">
                      <div>
                        <span>{cat.title}</span>
                        <span className="block text-[10px] text-slate-400 font-normal mt-0.5">
                          {cat.description}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-center">
                      {isEditing ? (
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={s.initial}
                          onChange={(e) => handleScoreChange(cat.key, 'initial', parseInt(e.target.value) || 1)}
                          className="w-16 px-2 py-1 text-center font-bold bg-white border border-slate-300 rounded-lg text-slate-800 focus:border-cyan-500 outline-none"
                        />
                      ) : (
                        <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-700 font-black rounded-lg">
                          {s.initial}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 text-center">
                      {isEditing ? (
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={s.midterm}
                          onChange={(e) => handleScoreChange(cat.key, 'midterm', parseInt(e.target.value) || 1)}
                          className="w-16 px-2 py-1 text-center font-bold bg-white border border-cyan-300 rounded-lg text-cyan-900 focus:border-cyan-500 outline-none"
                        />
                      ) : (
                        <span className="inline-block px-2.5 py-1 bg-cyan-100/70 text-cyan-800 font-black rounded-lg">
                          {s.midterm}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 text-center">
                      {isEditing ? (
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={s.final}
                          onChange={(e) => handleScoreChange(cat.key, 'final', parseInt(e.target.value) || 1)}
                          className="w-16 px-2 py-1 text-center font-bold bg-white border border-indigo-300 rounded-lg text-indigo-900 focus:border-indigo-500 outline-none"
                        />
                      ) : (
                        <span className="inline-block px-2.5 py-1 bg-indigo-100/80 text-indigo-900 font-black rounded-lg">
                          {s.final}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center gap-1 font-black px-2 py-1 rounded-lg ${
                        diff > 0 
                          ? 'bg-emerald-100/70 text-emerald-700' 
                          : diff === 0 
                            ? 'bg-slate-100 text-slate-600' 
                            : 'bg-rose-100 text-rose-700'
                      }`}>
                        {diff > 0 ? `+${diff}` : diff}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Coach Evaluation Note */}
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-cyan-600" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Koç Gelişim Notu ve Değerlendirmesi
            </span>
          </div>
          {isEditing ? (
            <textarea
              value={scorecard.coachEvaluationNotes || ''}
              onChange={(e) => setScorecard(prev => ({ ...prev, coachEvaluationNotes: e.target.value }))}
              placeholder="Öğrencinin güçlü yönleri, karne sürecindeki sıçramaları ve bir sonraki dönem öncelikleri..."
              rows={3}
              className="w-full text-xs p-3 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
            />
          ) : (
            <p className="text-xs text-slate-600 italic bg-white p-3 rounded-xl border border-slate-200">
              {scorecard.coachEvaluationNotes || 'Henüz ek bir koç değerlendirme notu girilmedi.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
