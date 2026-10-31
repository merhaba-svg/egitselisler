import React, { useState } from 'react';
import { 
  CalendarDays, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Check, 
  X, 
  Percent, 
  Sparkles,
  BarChart2,
  Trash2
} from 'lucide-react';
import { ExtendedCoachingStudent, WeeklyPlanSlot, PlanDayOfWeek, PlanActivityCategory } from './types';

interface WeeklyPlanViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

const DAYS: PlanDayOfWeek[] = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

const CATEGORIES: PlanActivityCategory[] = [
  'Ders',
  'Tekrar',
  'Soru Çözümü',
  'Deneme',
  'Okul',
  'Kurs',
  'Spor',
  'Sosyal',
  'Uyku',
  'Diğer'
];

export const WeeklyPlanView: React.FC<WeeklyPlanViewProps> = ({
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

  const [selectedDay, setSelectedDay] = useState<PlanDayOfWeek>('Pazartesi');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New slot form
  const [startTime, setStartTime] = useState('17:00');
  const [endTime, setEndTime] = useState('18:30');
  const [category, setCategory] = useState<PlanActivityCategory>('Soru Çözümü');
  const [plannedActivity, setPlannedActivity] = useState('');
  const [slotDay, setSlotDay] = useState<PlanDayOfWeek>('Pazartesi');

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  const planSlots = currentStudent.weeklyPlanSlots || [];
  
  // Compliance Rate Calculation
  const totalSlots = planSlots.length;
  const completedSlots = planSlots.filter(s => s.isCompleted).length;
  const adherenceRate = totalSlots > 0 ? Math.round((completedSlots / totalSlots) * 100) : 0;

  const handleToggleSlot = (slotId: string) => {
    const updatedSlots = planSlots.map(s => {
      if (s.id === slotId) {
        return {
          ...s,
          isCompleted: !s.isCompleted,
          actualActivity: !s.isCompleted ? (s.actualActivity || s.plannedActivity) : ''
        };
      }
      return s;
    });

    onUpdateStudent({
      ...currentStudent,
      weeklyPlanSlots: updatedSlots,
      updatedAt: new Date().toISOString()
    });
  };

  const handleDeleteSlot = (slotId: string) => {
    const updatedSlots = planSlots.filter(s => s.id !== slotId);
    onUpdateStudent({
      ...currentStudent,
      weeklyPlanSlots: updatedSlots,
      updatedAt: new Date().toISOString()
    });
  };

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plannedActivity.trim()) return;

    const newSlot: WeeklyPlanSlot = {
      id: `wp-${Date.now()}`,
      studentId: currentStudent.id,
      day: slotDay,
      startTime,
      endTime,
      category,
      plannedActivity: plannedActivity.trim(),
      isCompleted: false
    };

    onUpdateStudent({
      ...currentStudent,
      weeklyPlanSlots: [...planSlots, newSlot],
      updatedAt: new Date().toISOString()
    });

    setIsAddModalOpen(false);
    setPlannedActivity('');
  };

  const daySlots = planSlots.filter(s => s.day === selectedDay);

  return (
    <div id="weekly-plan-view" className="space-y-6">
      
      {/* Top Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CalendarDays className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Haftalık Çalışma Planı & Uygulama Matrisi
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin kendi yaptığı haftalık saatlik planı ve "Planlanan vs Gerçekleşen" oranlarını takip edin.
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
            onClick={() => {
              setSlotDay(selectedDay);
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Zaman Bloğu Ekle</span>
          </button>
        </div>
      </div>

      {/* Compliance / Performance Stats Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 block">Planlanan Toplam Blok</span>
            <span className="text-2xl font-black text-slate-900">{totalSlots} Aktivite</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 block">Gerçekleşen / Tamamlanan</span>
            <span className="text-2xl font-black text-emerald-600">{completedSlots} Blok</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 block">Haftalık Uygulama Oranı</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className={`text-2xl font-black ${adherenceRate >= 70 ? 'text-emerald-600' : adherenceRate >= 50 ? 'text-amber-600' : 'text-orange-600'}`}>
                %{adherenceRate}
              </span>
              <span className="text-[11px] font-bold text-slate-400">
                {adherenceRate >= 80 ? 'Harika Ritim' : adherenceRate >= 60 ? 'Gelişiyor' : 'Takip Gerekli'}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
            <Percent className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Days Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-3 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none bg-slate-50">
          {DAYS.map((day) => {
            const countForDay = planSlots.filter(s => s.day === day).length;
            const completedForDay = planSlots.filter(s => s.day === day && s.isCompleted).length;
            const isDayActive = selectedDay === day;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isDayActive
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                <span>{day}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${isDayActive ? 'bg-orange-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  {completedForDay}/{countForDay}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Day Slots List */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-slate-900">
              {selectedDay} Günü Çalışma & Aktivite Akışı
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              Tamamlanan blokları işaretleyerek uygulama oranını anlık güncelleyin.
            </span>
          </div>

          {daySlots.length > 0 ? (
            <div className="space-y-3">
              {daySlots.map((slot) => (
                <div
                  key={slot.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                    slot.isCompleted 
                      ? 'bg-emerald-50/50 border-emerald-200 text-slate-800' 
                      : 'bg-white border-slate-200 hover:border-orange-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => handleToggleSlot(slot.id)}
                      className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors shrink-0 mt-0.5 cursor-pointer ${
                        slot.isCompleted 
                          ? 'bg-emerald-600 text-white shadow-xs' 
                          : 'bg-slate-100 hover:bg-orange-100 text-slate-400 hover:text-orange-600 border border-slate-300'
                      }`}
                      title={slot.isCompleted ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900 text-sm">
                          {slot.plannedActivity}
                        </span>
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                          {slot.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-slate-500 text-[11px] font-semibold mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {slot.startTime} - {slot.endTime}
                        </span>
                        {slot.actualActivity && (
                          <span className="text-emerald-700 font-bold">
                            • Gerçekleşen: {slot.actualActivity}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                      slot.isCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {slot.isCompleted ? '✓ Tamamlandı' : 'Bekliyor'}
                    </span>

                    <button
                      onClick={() => handleDeleteSlot(slot.id)}
                      className="p-1 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                      title="Bloğu Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
              <CalendarDays className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-600 font-bold">
                {selectedDay} günü için henüz bir zaman bloğu planlanmamış.
              </p>
              <button
                onClick={() => {
                  setSlotDay(selectedDay);
                  setIsAddModalOpen(true);
                }}
                className="px-3.5 py-1.5 bg-orange-600 text-white rounded-xl text-xs font-bold hover:bg-orange-700 cursor-pointer"
              >
                + Bu Güne Saat Bloğu Ekle
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Slot Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900">Yeni Zaman Bloğu Ekle</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleAddSlot} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Gün</label>
                <select
                  value={slotDay}
                  onChange={(e) => setSlotDay(e.target.value as any)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                >
                  {DAYS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Başlangıç</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Bitiş</label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Kategori</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                >
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Planlanan Aktivite *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: 40 Adet Yeni Nesil Matematik Sorusu"
                  value={plannedActivity}
                  onChange={(e) => setPlannedActivity(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-600 text-white rounded-xl font-black hover:bg-orange-700 cursor-pointer"
                >
                  Bloğu Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
