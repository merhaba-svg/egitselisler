import React, { useState } from 'react';
import { Student, StudentUniversityTarget } from '../../types';
import { 
  Compass, Plus, MapPin, GraduationCap, Award, 
  Trash2, Edit3, X, Star, CheckCircle2, TrendingUp, Sparkles
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const UniversityTargetsModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const targets = [...(student.universityTargets || [])].sort((a, b) => a.preferenceOrder - b.preferenceOrder);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState<StudentUniversityTarget | null>(null);

  const [formData, setFormData] = useState<Partial<StudentUniversityTarget>>({
    preferenceOrder: (student.universityTargets?.length || 0) + 1,
    universityName: '',
    departmentName: '',
    faculty: '',
    city: 'İstanbul',
    country: 'Türkiye',
    language: 'İngilizce',
    scholarship: 'Devlet',
    baseRank: 3500,
    baseScore: 505,
    matchProbability: 'Ulaşılabilir',
    notes: ''
  });

  const handleOpenAddModal = () => {
    setEditingTarget(null);
    setFormData({
      preferenceOrder: (student.universityTargets?.length || 0) + 1,
      universityName: '',
      departmentName: '',
      faculty: '',
      city: 'İstanbul',
      country: 'Türkiye',
      language: 'İngilizce',
      scholarship: 'Devlet',
      baseRank: 3500,
      baseScore: 505,
      matchProbability: 'Ulaşılabilir',
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (target: StudentUniversityTarget) => {
    setEditingTarget(target);
    setFormData({ ...target });
    setIsModalOpen(true);
  };

  const handleSaveTarget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.universityName || !formData.departmentName) return;

    let updatedList: StudentUniversityTarget[];

    if (editingTarget) {
      updatedList = targets.map(t => t.id === editingTarget.id ? {
        ...t,
        ...formData
      } as StudentUniversityTarget : t);
    } else {
      const newTarget: StudentUniversityTarget = {
        id: `ut-${Date.now()}`,
        studentId: student.id,
        preferenceOrder: Number(formData.preferenceOrder) || (targets.length + 1),
        universityName: formData.universityName || '',
        departmentName: formData.departmentName || '',
        faculty: formData.faculty || '',
        city: formData.city || 'İstanbul',
        country: formData.country || 'Türkiye',
        language: formData.language || 'Türkçe',
        scholarship: formData.scholarship || 'Devlet',
        baseRank: Number(formData.baseRank) || undefined,
        baseScore: Number(formData.baseScore) || undefined,
        matchProbability: formData.matchProbability as any || 'Ulaşılabilir',
        notes: formData.notes || ''
      };
      updatedList = [...targets, newTarget];
    }

    onUpdateStudent({
      ...student,
      universityTargets: updatedList,
      targetUniversity: updatedList[0] ? `${updatedList[0].universityName} - ${updatedList[0].departmentName}` : student.targetUniversity
    });
    setIsModalOpen(false);
  };

  const handleDeleteTarget = (id: string) => {
    if (confirm('Bu üniversite hedefini silmek istediğinize emin misiniz?')) {
      const updatedList = targets.filter(t => t.id !== id);
      onUpdateStudent({
        ...student,
        universityTargets: updatedList
      });
    }
  };

  const getProbabilityBadge = (prob: string) => {
    switch (prob) {
      case 'Yüksek İhtimal':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Ulaşılabilir':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Zorlayıcı':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Hayal Hedef':
        return 'bg-purple-100 text-brand-purple border-purple-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <Compass className="w-6 h-6 text-brand-orange" />
            Üniversite & Bölüm Hedefleri
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin tercih listesi, taban sıralamaları, burs imkanları ve yerleşme olasılık analizleri
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Hedef Üniversite Ekle
        </button>
      </div>

      {/* 2. Target Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {targets.length > 0 ? (
          targets.map((target) => (
            <div 
              key={target.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-purple-50 space-y-4 hover:shadow-xl transition-all relative overflow-hidden"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-brand-orange text-white font-black text-sm flex items-center justify-center shadow-md">
                    #{target.preferenceOrder}
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-brand-purple">
                      {target.universityName}
                    </h3>
                    <p className="text-sm font-bold text-slate-800">
                      {target.departmentName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => handleOpenEditModal(target)}
                    className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteTarget(target.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tags & Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md border ${getProbabilityBadge(target.matchProbability)}`}>
                  {target.matchProbability}
                </span>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                  {target.scholarship}
                </span>
                <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-md">
                  {target.language}
                </span>
                <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium ml-auto">
                  <MapPin className="w-3 h-3" />
                  {target.city}, {target.country}
                </span>
              </div>

              {/* Rank & Score Box */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Hedef Taban Sıralama</span>
                  <span className="text-base font-black text-brand-purple">
                    {target.baseRank ? `~${target.baseRank.toLocaleString('tr-TR')}. Sıra` : 'Belirtilmedi'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Hedef Taban Puan</span>
                  <span className="text-base font-black text-brand-orange">
                    {target.baseScore ? `${target.baseScore} Puan` : 'Belirtilmedi'}
                  </span>
                </div>
              </div>

              {target.notes && (
                <div className="text-xs text-slate-600 font-medium bg-purple-50/40 p-3 rounded-2xl border border-purple-100">
                  <span className="font-bold text-brand-purple block mb-0.5">Strateji / Koç Notu:</span>
                  {target.notes}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-2 bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <Compass className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Üniversite Hedefi Bulunamadı</h4>
            <p className="text-xs text-slate-400">Hedef üniversite ve bölüm tercihlerinizi ekleyin.</p>
          </div>
        )}
      </div>

      {/* 3. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand-orange" />
                {editingTarget ? 'Üniversite Hedefini Düzenle' : 'Yeni Üniversite Hedefi Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTarget} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tercih Sırası *</label>
                  <input 
                    type="number"
                    value={formData.preferenceOrder}
                    onChange={(e) => setFormData({ ...formData, preferenceOrder: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Üniversite Adı *</label>
                  <input 
                    type="text"
                    placeholder="Örn: Orta Doğu Teknik Üniversitesi (ODTÜ)"
                    value={formData.universityName || ''}
                    onChange={(e) => setFormData({ ...formData, universityName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Bölüm & Program Adı *</label>
                <input 
                  type="text"
                  placeholder="Örn: Bilgisayar Mühendisliği"
                  value={formData.departmentName || ''}
                  onChange={(e) => setFormData({ ...formData, departmentName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Şehir</label>
                  <input 
                    type="text"
                    placeholder="Örn: Ankara"
                    value={formData.city || ''}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Eğitim Dili</label>
                  <input 
                    type="text"
                    placeholder="Örn: %100 İngilizce"
                    value={formData.language || 'İngilizce'}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Burs Durumu</label>
                  <input 
                    type="text"
                    placeholder="Örn: Tam Burslu / Devlet"
                    value={formData.scholarship || 'Devlet'}
                    onChange={(e) => setFormData({ ...formData, scholarship: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Taban Sıralama</label>
                  <input 
                    type="number"
                    placeholder="Örn: 2400"
                    value={formData.baseRank || ''}
                    onChange={(e) => setFormData({ ...formData, baseRank: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Taban Puan</label>
                  <input 
                    type="number"
                    step="0.1"
                    placeholder="Örn: 512"
                    value={formData.baseScore || ''}
                    onChange={(e) => setFormData({ ...formData, baseScore: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Kazanma Olasılığı</label>
                  <select 
                    value={formData.matchProbability}
                    onChange={(e) => setFormData({ ...formData, matchProbability: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Yüksek İhtimal">Yüksek İhtimal</option>
                    <option value="Ulaşılabilir">Ulaşılabilir</option>
                    <option value="Zorlayıcı">Zorlayıcı</option>
                    <option value="Hayal Hedef">Hayal Hedef</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Koçluk Strateji Notu</label>
                <textarea 
                  rows={2}
                  placeholder="Gerekli net dağılımı, alternatif programlar, yurt imkanları..."
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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
                  {editingTarget ? 'Değişiklikleri Kaydet' : 'Hedefi Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
