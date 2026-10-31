import React, { useState } from 'react';
import { Student, StudentWeeklyPlanItem } from '../../types';
import { 
  Calendar, Clock, CheckCircle2, AlertCircle, Plus, 
  Trash2, Edit3, X, ChevronLeft, ChevronRight, Copy, BarChart2, BookOpen
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const WeeklyPlanModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const plans = student.weeklyPlans || [];
  const days: ('Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma' | 'Cumartesi' | 'Pazar')[] = [
    'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'
  ];

  const [selectedDay, setSelectedDay] = useState<string>('Tümü');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<StudentWeeklyPlanItem | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<StudentWeeklyPlanItem>>({
    day: 'Pazartesi',
    startTime: '17:00',
    endTime: '18:30',
    subject: 'Matematik',
    topic: '',
    studyType: 'Soru Çözümü',
    targetQuestionCount: 50,
    targetMinutes: 90,
    actualQuestionCount: 0,
    actualMinutes: 0,
    status: 'Planlandı',
    note: ''
  });

  // Calculate totals
  const totalPlannedMinutes = plans.reduce((acc, p) => acc + (p.targetMinutes || 0), 0);
  const totalActualMinutes = plans.reduce((acc, p) => acc + (p.actualMinutes || 0), 0);
  const complianceRate = totalPlannedMinutes > 0 ? Math.min(100, Math.round((totalActualMinutes / totalPlannedMinutes) * 100)) : 0;
  
  const totalPlannedQuestions = plans.reduce((acc, p) => acc + (p.targetQuestionCount || 0), 0);
  const totalActualQuestions = plans.reduce((acc, p) => acc + (p.actualQuestionCount || 0), 0);

  const plannedHoursStr = `${Math.floor(totalPlannedMinutes / 60)} sa ${totalPlannedMinutes % 60} dk`;
  const actualHoursStr = `${Math.floor(totalActualMinutes / 60)} sa ${totalActualMinutes % 60} dk`;

  const handleOpenAddModal = (day?: 'Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma' | 'Cumartesi' | 'Pazar') => {
    setEditingItem(null);
    setFormData({
      day: day || 'Pazartesi',
      startTime: '17:00',
      endTime: '18:30',
      subject: 'Matematik',
      topic: '',
      studyType: 'Soru Çözümü',
      targetQuestionCount: 50,
      targetMinutes: 90,
      actualQuestionCount: 0,
      actualMinutes: 0,
      status: 'Planlandı',
      note: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: StudentWeeklyPlanItem) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleSavePlanItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.day) return;

    let updatedList: StudentWeeklyPlanItem[];

    if (editingItem) {
      updatedList = plans.map(p => p.id === editingItem.id ? {
        ...p,
        ...formData
      } as StudentWeeklyPlanItem : p);
    } else {
      const newItem: StudentWeeklyPlanItem = {
        id: `wp-${Date.now()}`,
        studentId: student.id,
        weekStartDate: '2026-08-17',
        day: formData.day as any || 'Pazartesi',
        startTime: formData.startTime || '17:00',
        endTime: formData.endTime || '18:30',
        subject: formData.subject || 'Matematik',
        topic: formData.topic || '',
        studyType: formData.studyType as any || 'Soru Çözümü',
        targetQuestionCount: Number(formData.targetQuestionCount) || 0,
        targetMinutes: Number(formData.targetMinutes) || 0,
        actualQuestionCount: Number(formData.actualQuestionCount) || 0,
        actualMinutes: Number(formData.actualMinutes) || 0,
        status: formData.status as any || 'Planlandı',
        note: formData.note || ''
      };
      updatedList = [...plans, newItem];
    }

    onUpdateStudent({
      ...student,
      weeklyPlans: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeletePlanItem = (id: string) => {
    if (confirm('Bu çalışma bloğunu silmek istediğinize emin misiniz?')) {
      const updatedList = plans.filter(p => p.id !== id);
      onUpdateStudent({
        ...student,
        weeklyPlans: updatedList
      });
    }
  };

  const handleQuickComplete = (item: StudentWeeklyPlanItem) => {
    const isAlreadyCompleted = item.status === 'Tamamlandı';
    const updatedStatus = isAlreadyCompleted ? 'Planlandı' : 'Tamamlandı';
    const updatedActualMins = isAlreadyCompleted ? 0 : item.targetMinutes;
    const updatedActualQuestions = isAlreadyCompleted ? 0 : item.targetQuestionCount;

    const updatedList = plans.map(p => p.id === item.id ? {
      ...p,
      status: updatedStatus,
      actualMinutes: updatedActualMins,
      actualQuestionCount: updatedActualQuestions
    } as StudentWeeklyPlanItem : p);

    onUpdateStudent({
      ...student,
      weeklyPlans: updatedList
    });
  };

  const filteredPlans = selectedDay === 'Tümü'
    ? plans
    : plans.filter(p => p.day === selectedDay);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-brand-orange" />
            Haftalık Çalışma Programı
          </h2>
          <p className="text-xs text-slate-500 font-medium">Günlük çalışma blokları, hedef soru & süre takibi ve gerçekleşme oranları</p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleOpenAddModal()}
            className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Çalışma Bloğu Ekle
          </button>
        </div>
      </div>

      {/* 2. Stats Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Planlanan Çalışma Süresi</span>
          <p className="text-2xl font-black text-brand-purple">{plannedHoursStr}</p>
          <span className="text-[11px] text-slate-500 font-bold">Hedef: {totalPlannedQuestions} Soru</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Gerçekleşen Çalışma</span>
          <p className="text-2xl font-black text-emerald-600">{actualHoursStr}</p>
          <span className="text-[11px] text-emerald-700 font-bold">Çözülen: {totalActualQuestions} Soru</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Haftalık Uyum Oranı</span>
          <p className="text-2xl font-black text-brand-orange">%{complianceRate}</p>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1">
            <div className="bg-brand-orange h-full rounded-full" style={{ width: `${complianceRate}%` }} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Toplam Blok Sayısı</span>
          <p className="text-2xl font-black text-slate-800">{plans.length} Çalışma Bloğu</p>
          <span className="text-[11px] text-slate-500 font-medium">Haftanın 7 gününe yayılmış</span>
        </div>
      </div>

      {/* 3. Day Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedDay('Tümü')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            selectedDay === 'Tümü'
              ? 'bg-brand-purple text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-purple-50 border border-slate-100'
          }`}
        >
          Tüm Hafta
        </button>
        {days.map(day => {
          const dayPlans = plans.filter(p => p.day === day);
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedDay === day
                  ? 'bg-brand-orange text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-orange-50 border border-slate-100'
              }`}
            >
              <span>{day}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                selectedDay === day ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
              }`}>
                {dayPlans.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Weekly Day-by-Day View */}
      {selectedDay === 'Tümü' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          {days.map(day => {
            const dayItems = plans.filter(p => p.day === day);
            const dayMinutes = dayItems.reduce((acc, p) => acc + (p.actualMinutes || 0), 0);

            return (
              <div key={day} className="bg-white rounded-3xl p-4 shadow-sm border border-purple-50 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-black text-xs text-brand-purple uppercase italic">{day}</span>
                    <button 
                      onClick={() => handleOpenAddModal(day)}
                      className="p-1 text-slate-400 hover:text-brand-orange rounded-lg hover:bg-orange-50"
                      title="Bu güne blok ekle"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2 mt-3">
                    {dayItems.length > 0 ? (
                      dayItems.map(item => (
                        <div 
                          key={item.id}
                          className={`p-3 rounded-2xl border text-xs space-y-1.5 transition-all ${
                            item.status === 'Tamamlandı' ? 'bg-emerald-50/40 border-emerald-200' :
                            item.status === 'Kısmen Tamamlandı' ? 'bg-amber-50/40 border-amber-200' :
                            'bg-slate-50 border-slate-100'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-bold">
                            <span className="text-slate-500">{item.startTime} - {item.endTime}</span>
                            <button 
                              onClick={() => handleQuickComplete(item)}
                              className={`p-0.5 rounded ${
                                item.status === 'Tamamlandı' ? 'text-emerald-600' : 'text-slate-300 hover:text-emerald-500'
                              }`}
                              title={item.status === 'Tamamlandı' ? 'Geri Al' : 'Tamamla'}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <p className="font-bold text-slate-800 truncate">{item.subject}</p>
                          {item.topic && <p className="text-[10px] text-slate-500 truncate">{item.topic}</p>}
                          
                          <div className="flex items-center justify-between text-[10px] font-medium text-slate-400 pt-1">
                            <span>{item.studyType}</span>
                            <span className="font-bold text-brand-purple">{item.targetQuestionCount} S</span>
                          </div>

                          <div className="flex items-center justify-end gap-1 pt-1 border-t border-slate-100">
                            <button 
                              onClick={() => handleOpenEditModal(item)}
                              className="p-1 text-slate-400 hover:text-brand-purple"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button 
                              onClick={() => handleDeletePlanItem(item.id)}
                              className="p-1 text-slate-400 hover:text-red-500"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-6 text-center text-slate-300 text-[11px] font-medium">
                        Blok yok
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 text-[10px] font-bold text-slate-400 text-center">
                  Toplam: {Math.floor(dayMinutes / 60)} sa {dayMinutes % 60} dk
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Detailed Single Day View */
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-purple-50 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-black text-brand-purple uppercase italic">
              {selectedDay} Günü Çalışma Blokları
            </h3>
            <button 
              onClick={() => handleOpenAddModal(selectedDay as any)}
              className="px-4 py-2 bg-brand-orange text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Blok Ekle
            </button>
          </div>

          <div className="space-y-3">
            {filteredPlans.length > 0 ? (
              filteredPlans.map(item => (
                <div 
                  key={item.id}
                  className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleQuickComplete(item)}
                      className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                        item.status === 'Tamamlandı'
                          ? 'bg-emerald-500 text-white'
                          : 'border-2 border-slate-300 text-transparent hover:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{item.subject}</span>
                        <span className="text-xs text-brand-purple font-medium bg-purple-100/60 px-2 py-0.5 rounded-md">
                          {item.startTime} - {item.endTime} ({item.targetMinutes} Dk)
                        </span>
                        <span className="text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-bold">
                          {item.studyType}
                        </span>
                      </div>
                      {item.topic && (
                        <p className="text-xs text-slate-500 mt-1">{item.topic}</p>
                      )}
                      {item.note && (
                        <p className="text-xs text-brand-orange font-medium mt-1">Not: {item.note}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right text-xs">
                      <p className="font-bold text-slate-800">
                        Hedef: {item.targetQuestionCount} Soru / {item.targetMinutes} Dk
                      </p>
                      <p className="text-slate-500">
                        Gerçekleşen: {item.actualQuestionCount} Soru / {item.actualMinutes} Dk
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleOpenEditModal(item)}
                        className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl transition-all"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeletePlanItem(item.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                Bu güne ait çalışma kaydı bulunmuyor.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-orange" />
                {editingItem ? 'Çalışma Bloğunu Düzenle' : 'Yeni Çalışma Bloğu Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePlanItem} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Gün *</label>
                  <select 
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  >
                    {days.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Çalışma Tipi</label>
                  <select 
                    value={formData.studyType}
                    onChange={(e) => setFormData({ ...formData, studyType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Konu Çalışması">Konu Çalışması</option>
                    <option value="Soru Çözümü">Soru Çözümü</option>
                    <option value="Deneme">Deneme</option>
                    <option value="Tekrar">Tekrar</option>
                    <option value="Kitap Okuma">Kitap Okuma</option>
                    <option value="Proje">Proje</option>
                    <option value="Portfolyo">Portfolyo</option>
                    <option value="İngilizce">İngilizce</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Başlangıç Saati</label>
                  <input 
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Bitiş Saati</label>
                  <input 
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Ders *</label>
                  <input 
                    type="text"
                    placeholder="Örn: Matematik"
                    value={formData.subject || ''}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Konu Başlığı</label>
                  <input 
                    type="text"
                    placeholder="Örn: Türev Alma Kuralları"
                    value={formData.topic || ''}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Hedef Soru Sayısı</label>
                  <input 
                    type="number"
                    value={formData.targetQuestionCount || 0}
                    onChange={(e) => setFormData({ ...formData, targetQuestionCount: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Hedef Süre (Dakika)</label>
                  <input 
                    type="number"
                    value={formData.targetMinutes || 0}
                    onChange={(e) => setFormData({ ...formData, targetMinutes: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Çözülen Soru</label>
                  <input 
                    type="number"
                    value={formData.actualQuestionCount || 0}
                    onChange={(e) => setFormData({ ...formData, actualQuestionCount: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Gerçekleşen Süre (Dk)</label>
                  <input 
                    type="number"
                    value={formData.actualMinutes || 0}
                    onChange={(e) => setFormData({ ...formData, actualMinutes: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Durum</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Planlandı">Planlandı</option>
                    <option value="Tamamlandı">Tamamlandı</option>
                    <option value="Kısmen Tamamlandı">Kısmen Tamamlandı</option>
                    <option value="Yapılmadı">Yapılmadı</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Not / Açıklama</label>
                <textarea 
                  rows={2}
                  placeholder="Günün zorluğu, öğrencinin geri bildirimi..."
                  value={formData.note || ''}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold uppercase tracking-wider transition-all"
                >
                  Vazgeç
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-brand-purple hover:bg-brand-orange text-white rounded-xl font-black uppercase tracking-wider shadow-lg transition-all"
                >
                  {editingItem ? 'Değişiklikleri Kaydet' : 'Bloğu Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
