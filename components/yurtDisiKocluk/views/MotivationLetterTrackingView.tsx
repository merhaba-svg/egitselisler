import React, { useState } from 'react';
import { 
  PenTool, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  FileEdit,
  MessageSquare
} from 'lucide-react';
import { MotivationEssayItem, EssayCategoryType, EssayStatusType } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveMotivationEssay } from '../storage';

interface MotivationLetterTrackingViewProps {
  student: ExtendedCoachingStudent;
  essays: MotivationEssayItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const ESSAY_CATEGORIES: EssayCategoryType[] = [
  'Ana Motivasyon Mektubu (SOP / Personal Statement)',
  'Neden Bu Üniversite?',
  'Neden Bu Bölüm?',
  'Liderlik Essay’i',
  'Zorluk / Başarısızlık Hikayesi',
  'Çeşitlilik / Topluluk Katkısı',
  'Ek Soru',
  'Diğer'
];

const STATUS_LIST: EssayStatusType[] = [
  'Başlanmadı',
  'Taslak 1 Yazılıyor',
  'Koç İncelemesinde',
  'Revizyonda',
  'Final Onaylandı',
  'Gönderildi'
];

export const MotivationLetterTrackingView: React.FC<MotivationLetterTrackingViewProps> = ({
  student,
  essays = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeEssays = essays.filter(e => !e.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<MotivationEssayItem | null>(null);

  const openNewForm = () => {
    setEditingItem({
      id: `essay-${Date.now()}`,
      studentId: student.id,
      essayTitle: 'Personal Statement (Genel SOP)',
      essayCategory: 'Ana Motivasyon Mektubu (SOP / Personal Statement)',
      targetUniversityOrProgram: 'Genel / Studielink',
      wordLimit: '650 kelime',
      draft1Date: new Date().toISOString().split('T')[0],
      draft2Date: '',
      draft3Date: '',
      finalDate: '',
      coachFeedback: '',
      studentNote: '',
      status: 'Taslak 1 Yazılıyor',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveEssay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.essayTitle) {
      showToast('Lütfen essay başlığını belirtin.', 'error');
      return;
    }

    try {
      saveMotivationEssay(editingItem);
      showToast('Essay takip kaydı kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteEssay = (item: MotivationEssayItem) => {
    onRequestDeleteConfirm(
      'Essay Kaydını Sil',
      item.essayTitle,
      () => {
        try {
          saveMotivationEssay(item, true);
          showToast('Essay kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const getStatusBadge = (status: EssayStatusType) => {
    switch (status) {
      case 'Gönderildi':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Final Onaylandı':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'Koç İncelemesinde':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Revizyonda':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Taslak 1 Yazılıyor':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Başlanmadı':
        return 'bg-slate-100 text-slate-500 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <PenTool className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              13. Adım: Motivasyon Mektubu (SOP) & Essay Takibi
            </h3>
            <p className="text-xs font-medium text-slate-500">
              SOP, ek essay'ler, kelime limitleri, Taslak 1-2-3 revizyon tarihleri ve koç geri bildirimleri.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Essay Ekle
        </button>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveEssay} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.essayTitle ? `Essay Düzenle: ${editingItem.essayTitle}` : 'Yeni Essay / Mektup Ekle'}
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Essay Başlığı / Konusu *</label>
              <input
                type="text"
                value={editingItem.essayTitle}
                onChange={(e) => setEditingItem({ ...editingItem, essayTitle: e.target.value })}
                placeholder="Örn: TU Delft - Neden Havacılık Mühendisliği? / Common App Ana Essay"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
              <select
                value={editingItem.essayCategory}
                onChange={(e) => setEditingItem({ ...editingItem, essayCategory: e.target.value as EssayCategoryType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden cursor-pointer"
              >
                {ESSAY_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">İlgili Üniversite / Program</label>
              <input
                type="text"
                value={editingItem.targetUniversityOrProgram}
                onChange={(e) => setEditingItem({ ...editingItem, targetUniversityOrProgram: e.target.value })}
                placeholder="Örn: TU Delft, Oxford, Genel SOP"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kelime / Karakter Sınırı</label>
              <input
                type="text"
                value={editingItem.wordLimit}
                onChange={(e) => setEditingItem({ ...editingItem, wordLimit: e.target.value })}
                placeholder="Örn: 650 kelime veya 4000 karakter"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Durum</label>
              <select
                value={editingItem.status}
                onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as EssayStatusType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden cursor-pointer"
              >
                {STATUS_LIST.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Taslak 1 Tarihi</label>
              <input
                type="date"
                value={editingItem.draft1Date}
                onChange={(e) => setEditingItem({ ...editingItem, draft1Date: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Taslak 2 Tarihi</label>
              <input
                type="date"
                value={editingItem.draft2Date}
                onChange={(e) => setEditingItem({ ...editingItem, draft2Date: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Taslak 3 Tarihi</label>
              <input
                type="date"
                value={editingItem.draft3Date}
                onChange={(e) => setEditingItem({ ...editingItem, draft3Date: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Final Onay Tarihi</label>
              <input
                type="date"
                value={editingItem.finalDate}
                onChange={(e) => setEditingItem({ ...editingItem, finalDate: e.target.value })}
                className="w-full text-xs font-bold p-3 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Notu / Ana Mesaj</label>
              <textarea
                rows={2}
                value={editingItem.studentNote}
                onChange={(e) => setEditingItem({ ...editingItem, studentNote: e.target.value })}
                placeholder="Vurgulanacak temel proje, kanca (hook) cümlesi ve ilham kaynağı..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Koç Geri Bildirimi</label>
              <textarea
                rows={2}
                value={editingItem.coachFeedback}
                onChange={(e) => setEditingItem({ ...editingItem, coachFeedback: e.target.value })}
                placeholder="Hikaye akışı, paragraf geçişleri, gramer ve özgünlük değerlendirmesi..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => { setIsAddingOrEditing(false); setEditingItem(null); }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Essay'i Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Essay List */}
      <div className="space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Kayıtlı Essay ve Mektuplar ({activeEssays.length})
        </h4>

        {activeEssays.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
            <PenTool className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Henüz essay veya mektup kaydı eklenmedi.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Motivasyon mektubu ve ek soruların taslak süreçlerini takip etmek için "Yeni Essay Ekle" butonuna tıklayın.
            </p>
            <button
              onClick={openNewForm}
              className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs hover:bg-indigo-100 cursor-pointer"
            >
              İlk Essay'i Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeEssays.map(essay => (
              <div
                key={essay.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-indigo-300 transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="text-base font-black text-slate-900">{essay.essayTitle}</h5>
                      <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black border ${getStatusBadge(essay.status)}`}>
                        {essay.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-indigo-700 mt-1">
                      {essay.targetUniversityOrProgram} • <span className="text-slate-500 font-normal">{essay.wordLimit || 'Limit belirtilmedi'}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => { setEditingItem(essay); setIsAddingOrEditing(true); }}
                      className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-50 cursor-pointer"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteEssay(essay)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-50 cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Draft Timeline Steps */}
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] pt-1">
                  <div className={`p-2 rounded-xl border ${essay.draft1Date ? 'bg-blue-50 border-blue-200 text-blue-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span className="block font-black">Taslak 1</span>
                    <span className="text-[9px] mt-0.5 block">{essay.draft1Date || '—'}</span>
                  </div>
                  <div className={`p-2 rounded-xl border ${essay.draft2Date ? 'bg-blue-50 border-blue-200 text-blue-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span className="block font-black">Taslak 2</span>
                    <span className="text-[9px] mt-0.5 block">{essay.draft2Date || '—'}</span>
                  </div>
                  <div className={`p-2 rounded-xl border ${essay.draft3Date ? 'bg-blue-50 border-blue-200 text-blue-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span className="block font-black">Taslak 3</span>
                    <span className="text-[9px] mt-0.5 block">{essay.draft3Date || '—'}</span>
                  </div>
                  <div className={`p-2 rounded-xl border ${essay.finalDate ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-black' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span className="block font-black">Final</span>
                    <span className="text-[9px] mt-0.5 block">{essay.finalDate || '—'}</span>
                  </div>
                </div>

                {essay.coachFeedback && (
                  <div className="text-xs bg-indigo-50/60 p-3 rounded-2xl border border-indigo-100 text-slate-700">
                    <span className="font-bold text-indigo-900 mr-1">Koç Notu:</span>
                    {essay.coachFeedback}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
