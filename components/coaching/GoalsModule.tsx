import React, { useState } from 'react';
import { Student, StudentGoalItem } from '../../types';
import { 
  Target, Plus, CheckCircle2, Clock, Trash2, Edit3, 
  Flame, Award, X, Sparkles, Filter, ChevronRight
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const GoalsModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const goals = student.studentGoals || [];
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('Aktif');
  
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingGoal, setEditingGoal] = useState<StudentGoalItem | null>(null);

  const [formData, setFormData] = useState<Partial<StudentGoalItem>>({
    title: '',
    description: '',
    goalType: 'Net Hedefi',
    startDate: new Date().toISOString().split('T')[0],
    targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    currentValue: 70,
    targetValue: 90,
    unit: 'Net',
    progressPercentage: 70,
    status: 'Aktif',
    priority: 'Yüksek',
    coachComment: ''
  });

  const goalTypes = [
    'Tümü', 'Net Hedefi', 'Puan Hedefi', 'Ders Hedefi', 'Sınav Hedefi', 
    'Üniversite Hedefi', 'Bölüm Hedefi', 'Aylık Hedef', 'Haftalık Hedef', 
    'Kişisel Gelişim Hedefi', 'Uzun Vadeli Hedef'
  ];

  const handleOpenAddModal = () => {
    setEditingGoal(null);
    setFormData({
      title: '',
      description: '',
      goalType: 'Net Hedefi',
      startDate: new Date().toISOString().split('T')[0],
      targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      currentValue: 70,
      targetValue: 90,
      unit: 'Net',
      progressPercentage: 70,
      status: 'Aktif',
      priority: 'Yüksek',
      coachComment: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (goal: StudentGoalItem) => {
    setEditingGoal(goal);
    setFormData({ ...goal });
    setIsModalOpen(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    let updatedList: StudentGoalItem[];

    if (editingGoal) {
      updatedList = goals.map(g => g.id === editingGoal.id ? { ...g, ...formData } as StudentGoalItem : g);
    } else {
      const newGoal: StudentGoalItem = {
        id: `gl-${Date.now()}`,
        studentId: student.id,
        title: formData.title || '',
        description: formData.description || '',
        goalType: formData.goalType as any || 'Net Hedefi',
        startDate: formData.startDate || new Date().toISOString().split('T')[0],
        targetDate: formData.targetDate || new Date().toISOString().split('T')[0],
        currentValue: formData.currentValue || 0,
        targetValue: formData.targetValue || 0,
        unit: formData.unit || 'Net',
        progressPercentage: Number(formData.progressPercentage) || 0,
        status: formData.status as any || 'Aktif',
        priority: formData.priority as any || 'Normal',
        coachComment: formData.coachComment || ''
      };
      updatedList = [newGoal, ...goals];
    }

    onUpdateStudent({
      ...student,
      studentGoals: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeleteGoal = (id: string) => {
    if (confirm('Bu hedefi silmek istediğinize emin misiniz?')) {
      const updatedList = goals.filter(g => g.id !== id);
      onUpdateStudent({
        ...student,
        studentGoals: updatedList
      });
    }
  };

  const filteredGoals = goals.filter(g => {
    if (filterStatus !== 'all' && g.status !== filterStatus) return false;
    if (filterType !== 'all' && g.goalType !== filterType) return false;
    return true;
  });

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <Target className="w-6 h-6 text-brand-orange" />
            Hedef Yönetim Modülü
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin akademik, sınav, net ve kişisel gelişim hedefleri & ilerleme durumları
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Yeni Hedef Belirle
        </button>
      </div>

      {/* 2. Filter Bar */}
      <div className="bg-white p-6 rounded-3xl border border-purple-50 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {['all', 'Aktif', 'Tamamlandı', 'Beklemede'].map(st => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === st
                    ? 'bg-brand-purple text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-purple-50'
                }`}
              >
                {st === 'all' ? 'Tüm Durumlar' : st}
              </button>
            ))}
          </div>

          <span className="text-xs font-bold text-slate-400">
            {filteredGoals.length} Hedef Listeleniyor
          </span>
        </div>

        {/* Goal Type Horizontal Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap">Kategori:</span>
          {goalTypes.map(t => {
            const val = t === 'Tümü' ? 'all' : t;
            return (
              <button
                key={t}
                onClick={() => setFilterType(val)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                  filterType === val
                    ? 'bg-brand-orange text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Goals Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGoals.length > 0 ? (
          filteredGoals.map(goal => (
            <div 
              key={goal.id}
              className={`bg-white rounded-3xl p-6 shadow-md border space-y-4 transition-all hover:shadow-xl ${
                goal.status === 'Tamamlandı' ? 'border-emerald-200 bg-emerald-50/10' :
                goal.priority === 'Kritik' ? 'border-red-200' :
                'border-purple-50'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 bg-brand-purple/10 text-brand-purple rounded-md">
                      {goal.goalType}
                    </span>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      goal.priority === 'Kritik' ? 'bg-red-500 text-white' :
                      goal.priority === 'Yüksek' ? 'bg-orange-500 text-white' :
                      goal.priority === 'Normal' ? 'bg-blue-100 text-blue-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {goal.priority} Öncelik
                    </span>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      goal.status === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-700' :
                      goal.status === 'Aktif' ? 'bg-blue-100 text-blue-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {goal.status}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 mt-2">
                    {goal.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => handleOpenEditModal(goal)}
                    className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteGoal(goal.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {goal.description && (
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {goal.description}
                </p>
              )}

              {/* Progress Values & Bar */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">Mevcut: {goal.currentValue} {goal.unit}</span>
                  <span className="text-brand-orange font-black">Hedef: {goal.targetValue} {goal.unit}</span>
                  <span className="text-brand-purple font-black">%{goal.progressPercentage} İlerleme</span>
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      goal.progressPercentage >= 100 ? 'bg-emerald-500' :
                      goal.progressPercentage >= 70 ? 'bg-brand-purple' :
                      'bg-brand-orange'
                    }`} 
                    style={{ width: `${goal.progressPercentage}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium pt-1">
                  <span>Başlangıç: {goal.startDate}</span>
                  <span>Hedef Tarih: {goal.targetDate}</span>
                </div>
              </div>

              {/* Coach Comment */}
              {goal.coachComment && (
                <div className="bg-purple-50/60 p-3 rounded-2xl border border-purple-100 text-xs">
                  <span className="text-[10px] font-black text-brand-purple uppercase tracking-wider block mb-0.5">
                    Koç Değerlendirmesi
                  </span>
                  <p className="text-slate-700 font-medium">{goal.coachComment}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-2 bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <Target className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Hedef Bulunamadı</h4>
            <p className="text-xs text-slate-400">Seçilen kriterlere uygun hedef kaydı bulunmuyor.</p>
          </div>
        )}
      </div>

      {/* 4. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <Target className="w-5 h-5 text-brand-orange" />
                {editingGoal ? 'Hedefi Düzenle' : 'Yeni Hedef Belirle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-4 text-xs font-bold">
              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Hedef Başlığı *</label>
                <input 
                  type="text"
                  placeholder="Örn: TYT Türkçe 35+ Net Hedefi"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Hedef Türü</label>
                  <select 
                    value={formData.goalType}
                    onChange={(e) => setFormData({ ...formData, goalType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    {goalTypes.filter(t => t !== 'Tümü').map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Öncelik</label>
                  <select 
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Düşük">Düşük</option>
                    <option value="Normal">Normal</option>
                    <option value="Yüksek">Yüksek</option>
                    <option value="Kritik">Kritik</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Mevcut Değer</label>
                  <input 
                    type="text"
                    placeholder="Örn: 24"
                    value={formData.currentValue || ''}
                    onChange={(e) => setFormData({ ...formData, currentValue: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Hedef Değer</label>
                  <input 
                    type="text"
                    placeholder="Örn: 35"
                    value={formData.targetValue || ''}
                    onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Birim</label>
                  <input 
                    type="text"
                    placeholder="Örn: Net, Puan, Saat"
                    value={formData.unit || 'Net'}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">
                  İlerleme Yüzdesi (%{formData.progressPercentage || 0})
                </label>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={formData.progressPercentage || 0}
                  onChange={(e) => setFormData({ ...formData, progressPercentage: Number(e.target.value) })}
                  className="w-full accent-brand-purple"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Başlangıç Tarihi</label>
                  <input 
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Hedef Tarihi</label>
                  <input 
                    type="date"
                    value={formData.targetDate}
                    onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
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
                    <option value="Aktif">Aktif</option>
                    <option value="Tamamlandı">Tamamlandı</option>
                    <option value="Beklemede">Beklemede</option>
                    <option value="İptal">İptal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Detaylı Açıklama</label>
                <textarea 
                  rows={2}
                  placeholder="Hedefin alt adımları, başarı kriterleri..."
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Koç Değerlendirmesi / Strateji Notu</label>
                <textarea 
                  rows={2}
                  placeholder="Koçun bu hedef için belirlediği strateji..."
                  value={formData.coachComment || ''}
                  onChange={(e) => setFormData({ ...formData, coachComment: e.target.value })}
                  className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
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
                  {editingGoal ? 'Değişiklikleri Kaydet' : 'Hedefi Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
