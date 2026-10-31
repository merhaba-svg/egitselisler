import React, { useState } from 'react';
import { 
  Award, 
  Plus, 
  Calendar, 
  Sparkles, 
  Trash2, 
  Edit3, 
  Save, 
  Tag, 
  CheckCircle2, 
  FileCheck
} from 'lucide-react';
import { StudentActivityItem, ActivityCategoryType } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveActivity } from '../storage';

interface ActivityProfileViewProps {
  student: ExtendedCoachingStudent;
  activities: StudentActivityItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const CATEGORIES: ActivityCategoryType[] = [
  'Kulüp',
  'Spor',
  'Sanat',
  'Gönüllülük',
  'Sosyal Sorumluluk',
  'Akademik Proje',
  'Araştırma',
  'Online Kurs',
  'Yaz Okulu',
  'Staj',
  'İş Deneyimi',
  'Yarışma',
  'Ödül',
  'Portfolyo Çalışması',
  'Diğer'
];

export const ActivityProfileView: React.FC<ActivityProfileViewProps> = ({
  student,
  activities = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeActivities = activities.filter(a => !a.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<StudentActivityItem | null>(null);
  const [selectedFilterCategory, setSelectedFilterCategory] = useState<string>('Tümü');

  const openNewActivity = () => {
    setEditingItem({
      id: `act-${Date.now()}`,
      studentId: student.id,
      activityName: '',
      category: 'Akademik Proje',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      isOngoing: true,
      studentRole: 'Kurucu / Takım Lideri',
      whatLearned: '',
      skillsDeveloped: '',
      relationToTargetMajor: '',
      documentOrCertificateName: '',
      coachNote: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.activityName) {
      showToast('Lütfen aktivite adını girin.', 'error');
      return;
    }

    try {
      saveActivity(editingItem);
      showToast('Aktivite kaydı başarıyla kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteActivity = (item: StudentActivityItem) => {
    onRequestDeleteConfirm(
      'Aktiviteyi Sil',
      item.activityName,
      () => {
        try {
          saveActivity(item, true);
          showToast('Aktivite silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const filteredActivities = selectedFilterCategory === 'Tümü'
    ? activeActivities
    : activeActivities.filter(a => a.category === selectedFilterCategory);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              8. Adım: Aktivite ve Profil Geliştirme
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Lise dönemi boyunca kulüp, staj, proje, yarışma ve sertifikaların hedef bölümle uyumlu takibi.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewActivity}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Aktivite Ekle
        </button>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveActivity} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.activityName ? `Aktivite Düzenle: ${editingItem.activityName}` : 'Yeni Aktivite / Deneyim Ekle'}
            </h4>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={editingItem.isOngoing}
                onChange={(e) => setEditingItem({ ...editingItem, isOngoing: e.target.checked })}
                className="accent-indigo-600 cursor-pointer"
              />
              <span>Hala Devam Ediyor</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Aktivite / Proje Adı *</label>
              <input
                type="text"
                value={editingItem.activityName}
                onChange={(e) => setEditingItem({ ...editingItem, activityName: e.target.value })}
                placeholder="Örn: Okul Robotik Kulübü FRC Kaptanlığı, Yapay Zeka Bağımsız Araştırma Makalesi"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
              <select
                value={editingItem.category}
                onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as ActivityCategoryType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Öğrencinin Rolü</label>
              <input
                type="text"
                value={editingItem.studentRole}
                onChange={(e) => setEditingItem({ ...editingItem, studentRole: e.target.value })}
                placeholder="Örn: Takım Kaptanı, Araştırmacı, Gönüllü Eğitmen"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başlangıç Tarihi</label>
              <input
                type="date"
                value={editingItem.startDate}
                onChange={(e) => setEditingItem({ ...editingItem, startDate: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bitiş Tarihi</label>
              <input
                type="date"
                disabled={editingItem.isOngoing}
                value={editingItem.endDate}
                onChange={(e) => setEditingItem({ ...editingItem, endDate: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ne Öğrendi? (Kazanımlar)</label>
              <input
                type="text"
                value={editingItem.whatLearned}
                onChange={(e) => setEditingItem({ ...editingItem, whatLearned: e.target.value })}
                placeholder="Örn: Sensör entegrasyonu, ekip koordinasyonu, bütçe yönetimi"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hangi Beceriyi Geliştirdi?</label>
              <input
                type="text"
                value={editingItem.skillsDeveloped}
                onChange={(e) => setEditingItem({ ...editingItem, skillsDeveloped: e.target.value })}
                placeholder="Örn: Liderlik, C++ kodlama, zaman yönetimi"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Bölümle İlişkisi</label>
              <input
                type="text"
                value={editingItem.relationToTargetMajor}
                onChange={(e) => setEditingItem({ ...editingItem, relationToTargetMajor: e.target.value })}
                placeholder="Örn: Bilgisayar Mühendisliği başvurusu için temel referans proje"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Belge / Sertifika / Link</label>
              <input
                type="text"
                value={editingItem.documentOrCertificateName || ''}
                onChange={(e) => setEditingItem({ ...editingItem, documentOrCertificateName: e.target.value })}
                placeholder="Örn: FRC Katılım Belgesi, Coursera Sertifika ID"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Koç Notu</label>
              <input
                type="text"
                value={editingItem.coachNote}
                onChange={(e) => setEditingItem({ ...editingItem, coachNote: e.target.value })}
                placeholder="Bu aktivitenin başvuru essay'inde nasıl öne çıkarılacağı..."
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
              <Save className="w-4 h-4" /> Aktiviteyi Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-2">
        <button
          onClick={() => setSelectedFilterCategory('Tümü')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            selectedFilterCategory === 'Tümü'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Tümü ({activeActivities.length})
        </button>
        {CATEGORIES.map(cat => {
          const count = activeActivities.filter(a => a.category === cat).length;
          if (count === 0 && selectedFilterCategory !== cat) return null;
          return (
            <button
              key={cat}
              onClick={() => setSelectedFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                selectedFilterCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Activities Grid */}
      <div className="space-y-4">
        {filteredActivities.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
            <Award className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Henüz profil aktivitesi eklenmedi.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Öğrencinin güçlü bir başvuru CV'si oluşturması için okul dışı ve akademik etkinliklerini ekleyin.
            </p>
            <button
              onClick={openNewActivity}
              className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs hover:bg-indigo-100 cursor-pointer"
            >
              İlk Aktiviteyi Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredActivities.map(act => (
              <div
                key={act.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-indigo-300 transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="text-base font-black text-slate-900">{act.activityName}</h5>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {act.category}
                      </span>
                      {act.isOngoing && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Devam Ediyor
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mt-1">
                      Rol: <span className="text-slate-800 font-bold">{act.studentRole || 'Katılımcı'}</span>
                      <span className="mx-2">•</span>
                      <span>{act.startDate} {act.endDate ? `— ${act.endDate}` : '(Devam)'}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => { setEditingItem(act); setIsAddingOrEditing(true); }}
                      className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-50 cursor-pointer"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteActivity(act)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-50 cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Geliştirilen Beceri</span>
                    <span className="font-semibold text-slate-800 truncate block">{act.skillsDeveloped || '—'}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Hedef Bölümle İlişki</span>
                    <span className="font-semibold text-indigo-700 truncate block">{act.relationToTargetMajor || '—'}</span>
                  </div>
                </div>

                {act.whatLearned && (
                  <p className="text-xs text-slate-600 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
                    <span className="font-bold text-slate-800 mr-1">Kazanım:</span>
                    {act.whatLearned}
                  </p>
                )}

                {act.documentOrCertificateName && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50/60 px-3 py-1.5 rounded-xl">
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>Belge: {act.documentOrCertificateName}</span>
                  </div>
                )}

                {act.coachNote && (
                  <div className="text-xs bg-amber-50/70 p-2.5 rounded-xl border border-amber-200/60 text-slate-700">
                    <span className="font-bold text-amber-800 mr-1">Koç Notu:</span>
                    {act.coachNote}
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
