import React, { useState } from 'react';
import { Student, StudentScheduleItem } from '../../types';
import { 
  Calendar, Clock, Plus, Trash2, Edit3, X, 
  MapPin, BookOpen, User, Sparkles, School
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const ScheduleModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const schedules = student.schedules || [];
  const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'] as const;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StudentScheduleItem | null>(null);

  const [formData, setFormData] = useState<Partial<StudentScheduleItem>>({
    day: 'Pazartesi',
    startTime: '08:30',
    endTime: '16:00',
    activityType: 'Okul',
    title: 'Okul Dersleri',
    location: student.studentSchool || '',
    recurrence: 'Her Hafta'
  });

  const handleOpenAddModal = (day?: typeof days[number]) => {
    setEditingItem(null);
    setFormData({
      day: day || 'Pazartesi',
      startTime: '08:30',
      endTime: '16:00',
      activityType: 'Okul',
      title: 'Okul Dersleri',
      location: student.studentSchool || '',
      recurrence: 'Her Hafta'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: StudentScheduleItem) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.day) return;

    let updatedList: StudentScheduleItem[];

    if (editingItem) {
      updatedList = schedules.map(s => s.id === editingItem.id ? { ...s, ...formData } as StudentScheduleItem : s);
    } else {
      const newItem: StudentScheduleItem = {
        id: `sc-${Date.now()}`,
        studentId: student.id,
        day: formData.day as any || 'Pazartesi',
        startTime: formData.startTime || '08:30',
        endTime: formData.endTime || '16:00',
        activityType: formData.activityType as any || 'Okul',
        title: formData.title || 'Okul',
        location: formData.location || '',
        recurrence: formData.recurrence || 'Her Hafta'
      };
      updatedList = [...schedules, newItem];
    }

    onUpdateStudent({
      ...student,
      schedules: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('Bu sabit ders kaydını silmek istediğinize emin misiniz?')) {
      const updatedList = schedules.filter(s => s.id !== id);
      onUpdateStudent({
        ...student,
        schedules: updatedList
      });
    }
  };

  const getActivityBadgeColor = (type: string) => {
    switch (type) {
      case 'Okul': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Dershane': return 'bg-purple-100 text-brand-purple border-purple-200';
      case 'Özel Ders': return 'bg-orange-100 text-brand-orange border-orange-200';
      case 'Kurs': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Spor': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'Etüt': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <School className="w-6 h-6 text-brand-orange" />
            Sabit Ders & Etüt Programı
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin okul, dershane, özel ders ve spor saatleri (Boş zaman analizi ve koçluk planlaması için)
          </p>
        </div>

        <button 
          onClick={() => handleOpenAddModal()}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Sabit Ders / Etüt Ekle
        </button>
      </div>

      {/* 2. Grid Table View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
        {days.map(day => {
          const daySchedules = schedules
            .filter(s => s.day === day)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));

          return (
            <div key={day} className="bg-white rounded-3xl p-4 shadow-sm border border-purple-50 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-black text-xs text-brand-purple uppercase italic">{day}</span>
                  <button 
                    onClick={() => handleOpenAddModal(day)}
                    className="p-1 text-slate-400 hover:text-brand-orange rounded-lg hover:bg-orange-50"
                    title="Bu güne sabit saat ekle"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2 mt-3">
                  {daySchedules.length > 0 ? (
                    daySchedules.map(item => (
                      <div 
                        key={item.id}
                        className="p-3 rounded-2xl border bg-slate-50 border-slate-100 text-xs space-y-1.5 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border ${getActivityBadgeColor(item.activityType)}`}>
                            {item.activityType}
                          </span>
                          <div className="flex items-center gap-1">
                            <button 
                              onClick={() => handleOpenEditModal(item)}
                              className="p-0.5 text-slate-400 hover:text-brand-purple"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button 
                              onClick={() => handleDeleteItem(item.id)}
                              className="p-0.5 text-slate-400 hover:text-red-500"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <p className="font-bold text-slate-800">{item.title}</p>
                        
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
                          <Clock className="w-3 h-3 text-brand-orange" />
                          <span>{item.startTime} - {item.endTime}</span>
                        </div>

                        {item.location && (
                          <div className="flex items-center gap-1 text-[10px] text-slate-400 truncate">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">{item.location}</span>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-slate-300 text-[11px] font-medium">
                      Sabit program yok
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 text-[10px] font-bold text-slate-400 text-center">
                {daySchedules.length} Kayıt
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <School className="w-5 h-5 text-brand-orange" />
                {editingItem ? 'Sabit Dersi Düzenle' : 'Sabit Ders / Aktivite Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-4 text-xs font-bold">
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
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Aktivite Türü</label>
                  <select 
                    value={formData.activityType}
                    onChange={(e) => setFormData({ ...formData, activityType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Okul">Okul</option>
                    <option value="Dershane">Dershane</option>
                    <option value="Özel Ders">Özel Ders</option>
                    <option value="Kurs">Kurs</option>
                    <option value="Spor">Spor</option>
                    <option value="Etüt">Etüt</option>
                    <option value="Sosyal Aktivite">Sosyal Aktivite</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Başlık / Ders Adı *</label>
                <input 
                  type="text"
                  placeholder="Örn: Okul Dersleri veya Matematik Özel Ders"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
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
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Mekan / Konum</label>
                  <input 
                    type="text"
                    placeholder="Örn: Lise Kampüsü veya Zoom"
                    value={formData.location || ''}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tekrar Sıklığı</label>
                  <input 
                    type="text"
                    placeholder="Örn: Her Hafta"
                    value={formData.recurrence || 'Her Hafta'}
                    onChange={(e) => setFormData({ ...formData, recurrence: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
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
                  {editingItem ? 'Değişiklikleri Kaydet' : 'Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
