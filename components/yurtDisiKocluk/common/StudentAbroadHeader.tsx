import React from 'react';
import { 
  GraduationCap, 
  MapPin, 
  BookOpen, 
  Globe2, 
  Calendar, 
  Sparkles, 
  Award,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { AbroadProgressStageStatus } from '../types';
import { calculateAbroadProgress, getAbroadStudentBundle, loadAbroadBundle } from '../storage';

interface StudentAbroadHeaderProps {
  student: ExtendedCoachingStudent;
  bundle?: any;
  progress?: {
    overallPercentage: number;
    stages: AbroadProgressStageStatus[];
  };
  onSwitchStudent?: (studentId: string) => void;
  onSelectStudent?: (studentId: string) => void;
  allStudents?: ExtendedCoachingStudent[];
  studentsList?: ExtendedCoachingStudent[];
}

export const StudentAbroadHeader: React.FC<StudentAbroadHeaderProps> = ({
  student,
  bundle,
  progress,
  onSwitchStudent,
  onSelectStudent,
  allStudents = [],
  studentsList = []
}) => {
  const actualBundle = bundle || (student?.id ? loadAbroadBundle(student.id, student) : null);
  const actualProgress = progress || (actualBundle ? calculateAbroadProgress(actualBundle) : null);
  const safeStages = actualProgress?.stages || [];
  const safePercentage = actualProgress?.overallPercentage ?? 0;
  const switchHandler = onSelectStudent || onSwitchStudent;
  const effectiveStudentsList = (studentsList && studentsList.length > 0) ? studentsList : allStudents;

  if (!student) {
    return null;
  }

  const profile = actualBundle?.profile || actualBundle?.initialProfile;
  const degreeSummary = actualBundle?.degreeSummary;
  const countryPref = actualBundle?.countryPreferences;
  const english = actualBundle?.englishTracking;

  const targetCountry = countryPref?.priorityCountries?.length
    ? countryPref.priorityCountries.join(', ')
    : (profile?.targetCountriesAndCities || 'Belirleniyor');

  const targetMajor = degreeSummary?.primaryDegreeGoal || profile?.targetCareerOrMajor || 'Belirleniyor';
  const altMajor = degreeSummary?.alternativeDegreeGoal || 'Araştırılıyor';
  const englishLevel = english?.currentEnglishLevel 
    ? `${english.currentEnglishLevel} (Hedef: ${english.targetEnglishLevel || 'C1'})`
    : 'B1 / Seviye Tespiti';
  const applicationYear = profile?.applicationYear || '2027';
  const startDate = student?.coachingStartDate || 'Eylül 2025';

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-6">
      
      {/* Top Identity and Student Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-black text-xl shadow-md shrink-0">
            {student?.studentName ? student.studentName.slice(0, 2).toUpperCase() : 'ÖĞ'}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {student?.studentName || 'İsimsiz Öğrenci'}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
                {student?.studentGrade || profile?.grade || '11. Sınıf'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200/60 flex items-center gap-1">
                <Globe2 className="w-3 h-3" /> Yurt Dışı Hazırlık
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
              <span>{student?.studentSchool || profile?.school || 'Okul Belirtilmemiş'}</span>
              <span>•</span>
              <span>Koç: {profile?.coach || student?.assignedCoach || 'Akademi Danışmanı'}</span>
              <span>•</span>
              <span>Başlangıç: {startDate}</span>
            </p>
          </div>
        </div>

        {/* Quick Student Switcher if available */}
        {effectiveStudentsList.length > 1 && switchHandler && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Öğrenci Değiştir:</span>
            <select
              value={student?.id || ''}
              onChange={(e) => switchHandler(e.target.value)}
              className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-3 py-2 outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {effectiveStudentsList.map(s => (
                <option key={s.id} value={s.id}>
                  {s.studentName} ({s.studentGrade || 'Sınıf Belirtilmemiş'})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Required Profile Meta Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Hedef Ülke(ler)
          </span>
          <div className="flex items-center gap-1.5 font-black text-xs text-slate-900 truncate" title={targetCountry}>
            <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            <span className="truncate">{targetCountry}</span>
          </div>
        </div>

        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Hedef Bölüm
          </span>
          <div className="flex items-center gap-1.5 font-black text-xs text-blue-900 truncate" title={targetMajor}>
            <GraduationCap className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="truncate">{targetMajor}</span>
          </div>
        </div>

        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Alternatif Bölüm
          </span>
          <div className="flex items-center gap-1.5 font-bold text-xs text-slate-700 truncate" title={altMajor}>
            <BookOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="truncate">{altMajor}</span>
          </div>
        </div>

        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            İngilizce Seviyesi
          </span>
          <div className="flex items-center gap-1.5 font-black text-xs text-emerald-900 truncate" title={englishLevel}>
            <Award className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{englishLevel}</span>
          </div>
        </div>

        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Başvuru Yılı
          </span>
          <div className="flex items-center gap-1.5 font-black text-xs text-indigo-900">
            <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span>{applicationYear}</span>
          </div>
        </div>

        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Koçluk Başlangıç
          </span>
          <div className="flex items-center gap-1.5 font-bold text-xs text-slate-700">
            <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>{startDate}</span>
          </div>
        </div>

      </div>

      {/* Progress Bar Component across 11 Major Stages */}
      <div className="bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-purple-50/70 rounded-2xl p-4 border border-blue-100/70">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-black text-slate-900 uppercase tracking-wide">
              Yurt Dışı Hazırlık İlerleme Oranı
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-black text-blue-700 tracking-tight">
              %{safePercentage}
            </span>
            <span className="text-xs font-bold text-slate-400">
              ({safeStages.filter(s => s.isCompleted).length} / {safeStages.length || 11} Aşama Tamamlandı)
            </span>
          </div>
        </div>

        {/* Outer Bar */}
        <div className="w-full h-3.5 bg-white rounded-full overflow-hidden p-0.5 border border-blue-200/60 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 transition-all duration-500"
            style={{ width: `${Math.max(5, safePercentage)}%` }}
          />
        </div>

        {/* 11 Stages Pill Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-11 gap-1.5 mt-3 pt-2 border-t border-blue-100/50">
          {safeStages.map((st, i) => (
            <div
              key={st.stageKey}
              className={`text-center px-1.5 py-1 rounded-lg text-[10px] font-bold border transition-colors flex items-center justify-center gap-1 ${
                st.isCompleted
                  ? 'bg-emerald-100/90 text-emerald-800 border-emerald-300'
                  : 'bg-white/80 text-slate-500 border-slate-200/80'
              }`}
              title={`${i + 1}. ${st.label}: ${st.isCompleted ? 'Tamamlandı' : 'Bekliyor'}`}
            >
              {st.isCompleted ? (
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
              )}
              <span className="truncate">{st.label}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
