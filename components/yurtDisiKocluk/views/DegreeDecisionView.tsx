import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  CheckSquare, 
  Star, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { 
  DegreeOptionItem, 
  DegreeDecisionSummary, 
  DegreeDecisionChecklist 
} from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveDegreeDecision, saveDegreeSummary } from '../storage';

interface DegreeDecisionViewProps {
  student: ExtendedCoachingStudent;
  degrees: DegreeOptionItem[];
  summary?: DegreeDecisionSummary;
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const DEFAULT_CHECKLIST: DegreeDecisionChecklist = {
  curriculumExaminedInTwoUnis: false,
  alumniCareersResearched: false,
  similarDegreesCompared: false,
  entryRequirementsChecked: false,
  highSchoolCoursesChecked: false,
  portfolioRequirementChecked: false,
  extraExamsChecked: false,
  languageRequirementsChecked: false
};

export const DegreeDecisionView: React.FC<DegreeDecisionViewProps> = ({
  student,
  degrees = [],
  summary,
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeDegrees = degrees.filter(d => !d.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<DegreeOptionItem | null>(null);

  const [summaryData, setSummaryData] = useState<DegreeDecisionSummary>(() => {
    return summary || {
      primaryDegreeGoal: '',
      alternativeDegreeGoal: '',
      decisionDate: new Date().toISOString().split('T')[0],
      reEvaluationDate: '',
      coachNote: ''
    };
  });

  const openNewForm = () => {
    setEditingItem({
      id: `degree-${Date.now()}`,
      studentId: student.id,
      degreeName: '',
      contentAppealing: '',
      matchWithCareerGoal: '',
      matchWithStrongSubjects: '',
      matchWithStrengths: '',
      abroadStudyOptions: '',
      entryRequirements: '',
      specialConditions: '',
      scoreOutOf10: 8,
      checklist: { ...DEFAULT_CHECKLIST },
      isPrimaryChoice: activeDegrees.length === 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.degreeName) {
      showToast('Lütfen bölüm adını belirtin.', 'error');
      return;
    }

    try {
      saveDegreeDecision(editingItem);
      showToast('Bölüm kaydı başarıyla kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteItem = (item: DegreeOptionItem) => {
    onRequestDeleteConfirm(
      'Bölüm Kaydını Sil',
      item.degreeName,
      () => {
        try {
          saveDegreeDecision(item, true);
          showToast('Bölüm kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const handleSaveSummary = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      saveDegreeSummary(student.id, summaryData);
      showToast('Bölüm kararı özeti kaydedildi!', 'success');
      onUpdated();
    } catch (err) {
      showToast('Özet kaydedilemedi.', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              4. Adım: Yurt Dışında Okunacak Bölüm Kararı
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Bölüm ders içerikleri, mezun istihdamı, giriş koşulları ve 8 maddelik derinlemesine kontrol listesi.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Bölüm Ekle
        </button>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveItem} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.degreeName ? `Bölüm Düzenle: ${editingItem.degreeName}` : 'Yeni Bölüm Seçeneği Ekle'}
            </h4>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!editingItem.isPrimaryChoice}
                  onChange={(e) => setEditingItem({ ...editingItem, isPrimaryChoice: e.target.checked })}
                  className="accent-blue-600 cursor-pointer"
                />
                <span>Ana Tercih Olarak İşaretle</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bölüm Adı *</label>
              <input
                type="text"
                value={editingItem.degreeName}
                onChange={(e) => setEditingItem({ ...editingItem, degreeName: e.target.value })}
                placeholder="Örn: Computer Science, Economics & Business, Mechanical Engineering"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Meslek Hedefimle Uyumu</label>
              <input
                type="text"
                value={editingItem.matchWithCareerGoal}
                onChange={(e) => setEditingItem({ ...editingItem, matchWithCareerGoal: e.target.value })}
                placeholder="Örn: Yapay Zeka mühendisliği kariyerine doğrudan giriş sağlar"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700">Puan / 10</label>
                <span className="text-xs font-black text-blue-600">{editingItem.scoreOutOf10} / 10</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={editingItem.scoreOutOf10}
                onChange={(e) => setEditingItem({ ...editingItem, scoreOutOf10: Number(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">İçeriği İlgimi Çekiyor mu?</label>
              <textarea
                rows={2}
                value={editingItem.contentAppealing}
                onChange={(e) => setEditingItem({ ...editingItem, contentAppealing: e.target.value })}
                placeholder="Müfredat dersleri, laboratuvar imkanları ve ilgi çekici modüller..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Güçlü Derslerimle Uyumu</label>
              <input
                type="text"
                value={editingItem.matchWithStrongSubjects}
                onChange={(e) => setEditingItem({ ...editingItem, matchWithStrongSubjects: e.target.value })}
                placeholder="Örn: Matematik ve Fizik notlarım yüksek"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Güçlü Yönlerimle Uyumu</label>
              <input
                type="text"
                value={editingItem.matchWithStrengths}
                onChange={(e) => setEditingItem({ ...editingItem, matchWithStrengths: e.target.value })}
                placeholder="Örn: Analitik problem çözme yeteneği"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Yurt Dışı Eğitim Seçenekleri</label>
              <input
                type="text"
                value={editingItem.abroadStudyOptions}
                onChange={(e) => setEditingItem({ ...editingItem, abroadStudyOptions: e.target.value })}
                placeholder="Örn: İngiltere, Hollanda (3 yıl), İtalya, Almanya"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Giriş Şartları (GPA, Sınav vb.)</label>
              <input
                type="text"
                value={editingItem.entryRequirements}
                onChange={(e) => setEditingItem({ ...editingItem, entryRequirements: e.target.value })}
                placeholder="Örn: GPA 85+, IELTS 6.5, Matematik sınavı"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Özel Şartlar / Notlar</label>
              <input
                type="text"
                value={editingItem.specialConditions}
                onChange={(e) => setEditingItem({ ...editingItem, specialConditions: e.target.value })}
                placeholder="Örn: Portfolyo gerekmez, motivasyon mektubu ve referans önemli"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>
          </div>

          {/* 8-Point Checklist */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3">
            <h5 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-blue-600" /> 8 Maddelik Bölüm Araştırma Kontrol Listesi
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                { key: 'curriculumExaminedInTwoUnis', label: '1. En az iki üniversitede bölüm ders planını incele' },
                { key: 'alumniCareersResearched', label: '2. Mezunların yaptığı işleri araştır' },
                { key: 'similarDegreesCompared', label: '3. Benzer isimli bölümleri karşılaştır' },
                { key: 'entryRequirementsChecked', label: '4. Üniversite giriş şartlarını kontrol et' },
                { key: 'highSchoolCoursesChecked', label: '5. Gerekli lise derslerini kontrol et' },
                { key: 'portfolioRequirementChecked', label: '6. Portfolyo gerekiyor mu kontrol et' },
                { key: 'extraExamsChecked', label: '7. Ek sınav gerekiyor mu kontrol et' },
                { key: 'languageRequirementsChecked', label: '8. Dil şartlarını kontrol et' }
              ].map(chk => {
                const checked = !!(editingItem.checklist as any)[chk.key];
                return (
                  <label
                    key={chk.key}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                      checked ? 'bg-blue-50/80 border-blue-200 text-blue-900 font-bold' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => setEditingItem({
                        ...editingItem,
                        checklist: {
                          ...editingItem.checklist,
                          [chk.key]: e.target.checked
                        }
                      })}
                      className="mt-0.5 accent-blue-600 cursor-pointer"
                    />
                    <span>{chk.label}</span>
                  </label>
                );
              })}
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
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Bölümü Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Bölüm Listesi */}
      <div className="space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Karşılaştırılan Bölümler ({activeDegrees.length})
        </h4>

        {activeDegrees.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
            <GraduationCap className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Henüz araştırılan bölüm eklenmedi.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Öğrencinin değerlendirdiği lisans programlarını eklemek için "Yeni Bölüm Ekle" butonuna tıklayın.
            </p>
            <button
              onClick={openNewForm}
              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100 cursor-pointer"
            >
              İlk Bölümü Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeDegrees.map(d => {
              const checkedCount = Object.values(d.checklist || {}).filter(Boolean).length;
              return (
                <div
                  key={d.id}
                  className={`bg-white rounded-3xl p-6 border shadow-xs transition-all space-y-4 ${
                    d.isPrimaryChoice ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200/80 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h5 className="text-base font-black text-slate-900">{d.degreeName}</h5>
                        {d.isPrimaryChoice && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-600 text-white">
                            Ana Hedef
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{d.contentAppealing || 'İçerik bilgisi girilmedi.'}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-800 text-xs font-black flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {d.scoreOutOf10}/10
                      </span>
                      <button
                        onClick={() => { setEditingItem(d); setIsAddingOrEditing(true); }}
                        className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-slate-50 cursor-pointer"
                        title="Düzenle"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(d)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-50 cursor-pointer"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-bold text-[9px] uppercase">Giriş Koşulları</span>
                      <span className="font-semibold text-slate-800 truncate block">{d.entryRequirements || '—'}</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-bold text-[9px] uppercase">Seçenek Ülkeler</span>
                      <span className="font-semibold text-slate-800 truncate block">{d.abroadStudyOptions || '—'}</span>
                    </div>
                  </div>

                  <div className="bg-blue-50/50 p-3 rounded-2xl border border-blue-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-blue-600" /> Kontrol Maddeleri:
                    </span>
                    <span className="text-xs font-black text-blue-700">
                      {checkedCount} / 8 Tamamlandı
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* KARAR ALANI */}
      <form onSubmit={handleSaveSummary} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
            Kesin Bölüm Kararı ve Değerlendirme Takvimi
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Ana Bölüm Hedefi *
            </label>
            <input
              type="text"
              value={summaryData.primaryDegreeGoal}
              onChange={(e) => setSummaryData({ ...summaryData, primaryDegreeGoal: e.target.value })}
              placeholder="Örn: Computer Science / Artificial Intelligence"
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Alternatif Bölüm
            </label>
            <input
              type="text"
              value={summaryData.alternativeDegreeGoal}
              onChange={(e) => setSummaryData({ ...summaryData, alternativeDegreeGoal: e.target.value })}
              placeholder="Örn: Data Science & Business Analytics"
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Karar Tarihi
            </label>
            <input
              type="date"
              value={summaryData.decisionDate}
              onChange={(e) => setSummaryData({ ...summaryData, decisionDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Tekrar Değerlendirme Tarihi
            </label>
            <input
              type="date"
              value={summaryData.reEvaluationDate}
              onChange={(e) => setSummaryData({ ...summaryData, reEvaluationDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Koç Notu
            </label>
            <textarea
              rows={2}
              value={summaryData.coachNote}
              onChange={(e) => setSummaryData({ ...summaryData, coachNote: e.target.value })}
              placeholder="Bölüm seçiminin öğrencinin akademik altyapısıyla uyumu, aile onayı ve danışman görüşü..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Bölüm Kararını Kaydet
          </button>
        </div>
      </form>

    </div>
  );
};
