import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  ChevronRight, 
  BookOpen, 
  HelpCircle, 
  Target, 
  Check, 
  Award 
} from 'lucide-react';
import { ExtendedCoachingStudent, StudentTwelveWeekProgressItem } from './types';
import { DEFAULT_TWELVE_WEEK_PROGRAM } from './constants';

interface TwelveWeekProgramViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

export const TwelveWeekProgramView: React.FC<TwelveWeekProgramViewProps> = ({
  students = [],
  selectedStudentId,
  onSelectStudent,
  onUpdateStudent
}) => {
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  const currentStudent = selectedStudentId 
    ? safeStudents.find(s => s.id === selectedStudentId) 
    : activeStudents[0];

  const [expandedWeekNo, setExpandedWeekNo] = useState<number>(1);

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  // Ensure 12 week progress array exists
  const progressList: StudentTwelveWeekProgressItem[] = (currentStudent.twelveWeekProgress && currentStudent.twelveWeekProgress.length > 0)
    ? currentStudent.twelveWeekProgress
    : (currentStudent.twelveWeekProgram && currentStudent.twelveWeekProgram.length > 0)
    ? currentStudent.twelveWeekProgram
    : DEFAULT_TWELVE_WEEK_PROGRAM.map(w => ({
        week: w.weekNo ?? w.week,
        weekNo: w.weekNo ?? w.week,
        title: w.title,
        goal: w.goal,
        topics: w.topics || [],
        isCompleted: w.status === 'Tamamlandı',
        status: w.status || 'Bekliyor',
        studentNote: w.studentNotes || '',
        coachObservation: w.coachNotes || ''
      }));

  const completedWeeksCount = progressList.filter(p => p.isCompleted || p.status === 'Tamamlandı').length;
  const progressPercentage = Math.round((completedWeeksCount / 12) * 100);

  const handleToggleWeekComplete = (weekNo: number) => {
    const updatedProgress = progressList.map(p => {
      const pWeek = p.weekNo ?? p.week;
      if (pWeek === weekNo) {
        const isDone = !(p.isCompleted || p.status === 'Tamamlandı');
        return {
          ...p,
          isCompleted: isDone,
          status: (isDone ? 'Tamamlandı' : 'Bekliyor') as any,
          completionDate: isDone ? new Date().toISOString().split('T')[0] : undefined,
          completedDate: isDone ? new Date().toISOString().split('T')[0] : undefined
        };
      }
      return p;
    });

    onUpdateStudent({
      ...currentStudent,
      twelveWeekProgress: updatedProgress,
      twelveWeekProgram: updatedProgress,
      updatedAt: new Date().toISOString()
    });
  };

  const handleUpdateNotes = (weekNo: number, studentNote: string, coachObservation: string) => {
    const updatedProgress = progressList.map(p => {
      const pWeek = p.weekNo ?? p.week;
      if (pWeek === weekNo) {
        return {
          ...p,
          studentNote,
          studentNotes: studentNote,
          coachObservation,
          coachNotes: coachObservation
        };
      }
      return p;
    });

    onUpdateStudent({
      ...currentStudent,
      twelveWeekProgress: updatedProgress,
      twelveWeekProgram: updatedProgress,
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <div id="twelve-week-program-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              12 Haftalık Temel Koçluk Programı
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin içsel motivasyon, hedef, dikkat ve sınav bilinci kazanmasını sağlayan yapılandırılmış müfredat.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={currentStudent.id}
            onChange={(e) => onSelectStudent(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
          >
            {activeStudents.map(s => (
              <option key={s.id} value={s.id}>
                {s.studentName} ({s.studentGrade})
              </option>
            ))}
          </select>

          <div className="bg-orange-50 text-orange-900 border border-orange-200 px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-2 shrink-0">
            <Award className="w-4 h-4 text-orange-600" />
            <span>{completedWeeksCount} / 12 Hafta Tamamlandı (%{progressPercentage})</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
        <div className="flex items-center justify-between text-xs font-extrabold text-slate-700">
          <span>Program İlerleme Düzeyi</span>
          <span className="text-orange-600">%{progressPercentage}</span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* 12 Weeks Accordion List */}
      <div className="space-y-3">
        {DEFAULT_TWELVE_WEEK_PROGRAM.map((week) => {
          const wNo = week.weekNo ?? week.week;
          const prog = progressList.find(p => (p.weekNo ?? p.week) === wNo) || {
            week: wNo,
            weekNo: wNo,
            title: week.title,
            goal: week.goal,
            topics: week.topics || [],
            isCompleted: false,
            studentNote: '',
            coachObservation: ''
          };

          const isExpanded = expandedWeekNo === wNo;
          const isDone = Boolean(prog.isCompleted || prog.status === 'Tamamlandı');

          const coachingQuestions = week.coachingQuestions || (
            week.topics ? week.topics.map(t => `${t} konusunda öğrencinin farkındalığı nedir?`) : ['Haftalık koçluk sorusu']
          );
          const practicalExercise = week.practicalExercise || 'Haftalık koçluk odak çalışması ve rutin takibi.';
          const weeklyAssignment = week.weeklyAssignment || (week.topics && week.topics[0]) || 'Haftalık gelişim ödevi ve alışkanlık takibi.';
          const expectedOutcome = week.expectedOutcome || week.goal || 'Öğrencinin haftalık hedef kazanımı.';

          return (
            <div
              key={wNo}
              className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                isDone 
                  ? 'border-emerald-200 shadow-xs' 
                  : isExpanded 
                  ? 'border-orange-300 shadow-sm' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Header Accordion Item */}
              <div
                onClick={() => setExpandedWeekNo(isExpanded ? 0 : wNo)}
                className="p-4 flex items-center justify-between gap-3 cursor-pointer select-none bg-white"
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleWeekComplete(wNo);
                    }}
                    className={`w-7 h-7 rounded-xl flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                      isDone 
                        ? 'bg-emerald-600 text-white shadow-xs' 
                        : 'bg-slate-100 hover:bg-orange-100 text-slate-400 hover:text-orange-600 border border-slate-300'
                    }`}
                    title={isDone ? 'Tamamlanmadı yap' : 'Tamamlandı olarak işaretle'}
                  >
                    <Check className="w-4 h-4" />
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-black uppercase text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md">
                        Hafta {wNo}
                      </span>
                      <h3 className="text-sm font-black text-slate-900">
                        {week.title}
                      </h3>
                      {isDone && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.2 rounded-full">
                          ✓ Tamamlandı ({prog.completionDate || prog.completedDate || 'Geçmiş'})
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Tema: <strong className="text-slate-700">{week.theme || week.title}</strong> • {week.objective || week.goal}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-xs font-bold hidden sm:inline text-slate-500">
                    {isExpanded ? 'Kapat' : 'İncele'}
                  </span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-90 text-orange-600' : ''}`} />
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="p-5 border-t border-slate-100 bg-slate-50/60 space-y-4 text-xs">
                  
                  {/* Objective & Questions Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
                      <span className="font-extrabold text-orange-900 text-xs flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-orange-600" />
                        Koçluk Soruları
                      </span>
                      <ul className="space-y-1.5 text-slate-700 font-medium">
                        {coachingQuestions.map((q, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-orange-500 font-bold">•</span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
                      <span className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5 text-orange-600" />
                        Uygulama & Haftalık Görev
                      </span>
                      <div className="space-y-1 text-slate-700">
                        <p><strong>Uygulama:</strong> {practicalExercise}</p>
                        <p><strong>Görev:</strong> {weeklyAssignment}</p>
                        <p className="text-emerald-700 font-bold pt-1">
                          <strong>Kazanım / Çıktı:</strong> {expectedOutcome}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Notes & Observations Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Öğrencinin O Haftaki Farkındalığı & Notu
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Öğrencinin bu hafta keşfettiği kilit nokta..."
                        value={prog.studentNote || prog.studentNotes || ''}
                        onChange={(e) => handleUpdateNotes(wNo, e.target.value, prog.coachObservation || prog.coachNotes || '')}
                        className="w-full p-2 bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Koç Gözlem Notu
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Süreç ve pedagojik gözlem..."
                        value={prog.coachObservation || prog.coachNotes || ''}
                        onChange={(e) => handleUpdateNotes(wNo, prog.studentNote || prog.studentNotes || '', e.target.value)}
                        className="w-full p-2 bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>

                  {/* Complete Button */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => handleToggleWeekComplete(wNo)}
                      className={`px-4 py-2 rounded-xl font-black text-xs transition-all cursor-pointer ${
                        isDone
                          ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
                      }`}
                    >
                      {isDone ? '✓ Tamamlanmayı Geri Al' : '✓ Bu Haftayı Tamamlandı Olarak İşaretle'}
                    </button>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
