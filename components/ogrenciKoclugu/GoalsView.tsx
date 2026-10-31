import React, { useState } from 'react';
import { 
  Target, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  ArrowRight, 
  TrendingUp, 
  Trash2,
  Sparkles,
  Award
} from 'lucide-react';
import { ExtendedCoachingStudent, StudentDetailedGoal, GoalCategoryType, GoalStatusType } from './types';

interface GoalsViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

const GOAL_TYPES: GoalCategoryType[] = ['Akademik', 'Kişisel', 'Sosyal', 'Sınav', 'Alışkanlık', 'Kariyer'];

export const GoalsView: React.FC<GoalsViewProps> = ({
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

  const [isModalOpen, setIsModalOpen] = useState(false);

  // New goal form
  const [goalType, setGoalType] = useState<GoalCategoryType>('Sınav');
  const [title, setTitle] = useState('');
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [targetDate, setTargetDate] = useState('');
  const [successMetric, setSuccessMetric] = useState('');
  const [firstStep, setFirstStep] = useState('');
  const [progressPercentage, setProgressPercentage] = useState(25);

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  const goals = currentStudent.detailedGoals || [];

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newGoal: StudentDetailedGoal = {
      id: `goal-${Date.now()}`,
      studentId: currentStudent.id,
      goalType,
      title: title.trim(),
      reason: reason.trim(),
      startDate,
      targetDate: targetDate || '',
      successMetric: successMetric.trim(),
      firstStep: firstStep.trim(),
      status: 'Devam Ediyor',
      progressPercentage
    };

    onUpdateStudent({
      ...currentStudent,
      detailedGoals: [...goals, newGoal],
      updatedAt: new Date().toISOString()
    });

    setIsModalOpen(false);
    setTitle('');
    setReason('');
    setSuccessMetric('');
    setFirstStep('');
  };

  const handleUpdateProgress = (goalId: string, delta: number) => {
    const updated = goals.map(g => {
      if (g.id === goalId) {
        const newPct = Math.min(100, Math.max(0, g.progressPercentage + delta));
        return {
          ...g,
          progressPercentage: newPct,
          status: newPct === 100 ? ('Tamamlandı' as GoalStatusType) : ('Devam Ediyor' as GoalStatusType)
        };
      }
      return g;
    });

    onUpdateStudent({
      ...currentStudent,
      detailedGoals: updated,
      updatedAt: new Date().toISOString()
    });
  };

  const handleDeleteGoal = (goalId: string) => {
    const updated = goals.filter(g => g.id !== goalId);
    onUpdateStudent({
      ...currentStudent,
      detailedGoals: updated,
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <div id="coaching-goals-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Öğrenci Hedefleri & Başarı Ölçütleri
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin kendi belirlediği hedeflerin "Neden"ini, somut ölçütünü ve ilk adımlarını yönetin.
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

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Hedef Ekle</span>
          </button>
        </div>
      </div>

      {/* Goals Grid */}
      {goals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-200 transition-all p-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Top Row: Type Badge & Status */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                    {goal.goalType} Hedefi
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                      goal.status === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {goal.status}
                    </span>
                    <button
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-1"
                      title="Hedefi Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-black text-slate-900 leading-snug">
                  {goal.title}
                </h3>

                {/* The "Why" - Hedefin Nedeni */}
                {goal.reason && (
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                    <span className="font-extrabold text-slate-500 block text-[10px] uppercase">
                      Hedefin Nedeni (Öğrencinin Anlamı):
                    </span>
                    <p className="text-slate-700 font-medium italic mt-0.5">
                      "{goal.reason}"
                    </p>
                  </div>
                )}

                {/* Metric & First Step */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {goal.successMetric && (
                    <div className="bg-orange-50/50 p-2.5 rounded-xl border border-orange-100">
                      <span className="text-[10px] font-bold text-orange-800 block">Başarı Ölçütü:</span>
                      <span className="text-slate-800 font-semibold">{goal.successMetric}</span>
                    </div>
                  )}
                  {goal.firstStep && (
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-500 block">İlk Adım:</span>
                      <span className="text-slate-800 font-semibold">{goal.firstStep}</span>
                    </div>
                  )}
                </div>

                {/* Dates */}
                <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                  <span>Başlangıç: {goal.startDate}</span>
                  {goal.targetDate && (
                    <>
                      <span>•</span>
                      <span>Hedef Tarihi: {goal.targetDate}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Progress Bar & Quick Adjusters */}
              <div className="pt-4 border-t border-slate-100 mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600">İlerleme Oranı</span>
                  <span className="text-orange-600 font-black">%{goal.progressPercentage}</span>
                </div>

                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-300"
                    style={{ width: `${goal.progressPercentage}%` }}
                  />
                </div>

                <div className="flex items-center justify-end gap-1.5 pt-1">
                  <button
                    onClick={() => handleUpdateProgress(goal.id, -10)}
                    className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-black cursor-pointer"
                  >
                    -10%
                  </button>
                  <button
                    onClick={() => handleUpdateProgress(goal.id, 10)}
                    className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-black cursor-pointer"
                  >
                    +10%
                  </button>
                  <button
                    onClick={() => handleUpdateProgress(goal.id, 100 - goal.progressPercentage)}
                    className="px-2 py-0.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded text-[11px] font-black cursor-pointer"
                  >
                    ✓ Tamamlandı
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-3">
          <Target className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-black text-slate-800">
            Henüz tanımlanmış hedef bulunmuyor.
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Öğrenciyle birlikte akademik, sınav veya alışkanlık hedeflerini belirleyip takip edebilirsiniz.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-black hover:bg-orange-700 cursor-pointer"
          >
            + İlk Hedefi Tanımla
          </button>
        </div>
      )}

      {/* New Goal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900">Yeni Hedef Oluştur</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleAddGoal} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Hedef Türü</label>
                  <select
                    value={goalType}
                    onChange={(e) => setGoalType(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  >
                    {GOAL_TYPES.map(t => (
                      <option key={t} value={t}>{t} Hedefi</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Hedef Tarihi</label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Hedef Başlığı *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: LGS Matematikte 18+ Net Seviyesine Ulaşmak"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Hedefin Nedeni (Öğrencinin Kendi İfadesi)</label>
                <textarea
                  rows={2}
                  placeholder="Bu hedef öğrenci için neden önemli? Ulaşınca hayatında ne değişecek?"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Başarı Ölçütü</label>
                  <input
                    type="text"
                    placeholder="Örn: Peş peşe 3 denemede 18 net"
                    value={successMetric}
                    onChange={(e) => setSuccessMetric(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Atılacak İlk Adım</label>
                  <input
                    type="text"
                    placeholder="Örn: Her akşam 15 yeni nesil soru"
                    value={firstStep}
                    onChange={(e) => setFirstStep(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700">Başlangıç İlerleme Düzeyi</label>
                  <span className="font-bold text-orange-600">%{progressPercentage}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={progressPercentage}
                  onChange={(e) => setProgressPercentage(parseInt(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-600 text-white rounded-xl font-black hover:bg-orange-700 cursor-pointer"
                >
                  Hedefi Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
