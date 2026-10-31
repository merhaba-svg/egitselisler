import React, { useState } from 'react';
import { 
  Briefcase, 
  Plus, 
  CheckSquare, 
  Star, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Save, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { 
  CareerExplorationItem, 
  CareerExplorationSummary, 
  CareerResearchStatus,
  CareerExplorationChecklist 
} from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveCareerExploration, saveCareerSummary } from '../storage';

interface CareerExplorationViewProps {
  student: ExtendedCoachingStudent;
  careers: CareerExplorationItem[];
  summary?: CareerExplorationSummary;
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const DEFAULT_CHECKLIST: CareerExplorationChecklist = {
  dailyLifeKnown: false,
  skillsRequiredKnown: false,
  workEnvironmentKnown: false,
  degreePathsKnown: false,
  lifestyleFits: false,
  professionalInterviewPlannedOrDone: false,
  shortProjectOrCourseDone: false
};

export const CareerExplorationView: React.FC<CareerExplorationViewProps> = ({
  student,
  careers = [],
  summary,
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeCareers = careers.filter(c => !c.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<CareerExplorationItem | null>(null);

  // Summary State
  const [summaryData, setSummaryData] = useState<CareerExplorationSummary>(() => {
    return summary || {
      priorityCareerField: '',
      alternativeCareerField: '',
      missingInformationForDecision: '',
      nextActionStep: ''
    };
  });

  const openNewForm = () => {
    setEditingItem({
      id: `career-${Date.now()}`,
      studentId: student.id,
      careerName: '',
      whyInterested: '',
      matchWithStrengths: '',
      matchWithInterests: '',
      matchWithLifestyle: '',
      isResearched: false,
      scoreOutOf10: 8,
      coachNote: '',
      checklist: { ...DEFAULT_CHECKLIST },
      status: 'Araştırılıyor',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.careerName) {
      showToast('Lütfen meslek / alan adını belirtin.', 'error');
      return;
    }

    try {
      saveCareerExploration(editingItem);
      showToast('Meslek kaydı başarıyla kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt sırasında hata oluştu.', 'error');
    }
  };

  const handleDeleteItem = (item: CareerExplorationItem) => {
    onRequestDeleteConfirm(
      'Mesleği Sil',
      item.careerName,
      () => {
        try {
          saveCareerExploration(item, true);
          showToast('Meslek silindi.', 'success');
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
      saveCareerSummary(student.id, summaryData);
      showToast('Meslek kararı özeti kaydedildi!', 'success');
      onUpdated();
    } catch (err) {
      showToast('Özet kaydedilemedi.', 'error');
    }
  };

  const getStatusBadge = (status: CareerResearchStatus) => {
    switch (status) {
      case 'Öncelikli':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Görüşme Yapıldı':
      case 'Deneyimlendi':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Araştırılıyor':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Elendi':
        return 'bg-slate-100 text-slate-500 border-slate-200 line-through';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              3. Adım: Meslek Alanı Keşif ve Karar Süreci
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Mesleklerin günlük yaşamı, gerekli becerileri, yaşam tarzı uyumu ve 7 maddelik kontrol listesi.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Meslek Ekle
        </button>
      </div>

      {/* Modal / Inline Add/Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveItem} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.careerName ? `Meslek Düzenle: ${editingItem.careerName}` : 'Yeni Meslek / Alan Ekle'}
            </h4>
            <span className="text-xs font-bold text-slate-400">1-10 Puan & 7 Kontrol Maddesi</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Meslek / Alan Adı *</label>
              <input
                type="text"
                value={editingItem.careerName}
                onChange={(e) => setEditingItem({ ...editingItem, careerName: e.target.value })}
                placeholder="Örn: Yapay Zeka Mühendisi, Veri Analisti, Biyomedikal Uzmanı"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Durum</label>
              <select
                value={editingItem.status}
                onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as CareerResearchStatus })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="Araştırılmadı">Araştırılmadı</option>
                <option value="Araştırılıyor">Araştırılıyor</option>
                <option value="Görüşme Yapıldı">Görüşme Yapıldı</option>
                <option value="Deneyimlendi">Deneyimlendi</option>
                <option value="Öncelikli">Öncelikli</option>
                <option value="Elendi">Elendi</option>
              </select>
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
              <label className="block text-xs font-bold text-slate-700 mb-1">Neden İlgimi Çekiyor?</label>
              <textarea
                rows={2}
                value={editingItem.whyInterested}
                onChange={(e) => setEditingItem({ ...editingItem, whyInterested: e.target.value })}
                placeholder="Örn: Geleceğin teknolojisini şekillendirme isteği, global şirketlerde problem çözme arzusu..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Güçlü Yönlerimle Uyumu</label>
              <input
                type="text"
                value={editingItem.matchWithStrengths}
                onChange={(e) => setEditingItem({ ...editingItem, matchWithStrengths: e.target.value })}
                placeholder="Örn: Matematiksel mantık ve problem çözme"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">İlgi Alanlarımla Uyumu</label>
              <input
                type="text"
                value={editingItem.matchWithInterests}
                onChange={(e) => setEditingItem({ ...editingItem, matchWithInterests: e.target.value })}
                placeholder="Örn: Bilgisayar teknolojileri ve otomasyon"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Yaşam Tarzıma Uyumu</label>
              <input
                type="text"
                value={editingItem.matchWithLifestyle}
                onChange={(e) => setEditingItem({ ...editingItem, matchWithLifestyle: e.target.value })}
                placeholder="Örn: Esnek çalışma saatleri, uzaktan çalışma imkanı"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>
          </div>

          {/* 7-Point Checklist */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3">
            <h5 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-blue-600" /> 7 Maddelik Meslek Keşif Kontrol Listesi
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                { key: 'dailyLifeKnown', label: '1. Bu meslek günlük hayatta ne yapar?' },
                { key: 'skillsRequiredKnown', label: '2. Hangi beceriler gerekir?' },
                { key: 'workEnvironmentKnown', label: '3. Çalışma ortamı nasıldır?' },
                { key: 'degreePathsKnown', label: '4. Hangi üniversite bölümleri bu mesleğe götürür?' },
                { key: 'lifestyleFits', label: '5. Bu meslek bana uygun bir yaşam tarzı sunuyor mu?' },
                { key: 'professionalInterviewPlannedOrDone', label: '6. Bu alanda çalışan biriyle görüşebilir miyim?' },
                { key: 'shortProjectOrCourseDone', label: '7. Kısa bir proje / kurs / deneyim yapabilir miyim?' }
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

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Koç Notu</label>
            <input
              type="text"
              value={editingItem.coachNote}
              onChange={(e) => setEditingItem({ ...editingItem, coachNote: e.target.value })}
              placeholder="Öğrencinin bu meslekle ilgili algısı, gerçekçi beklentiler..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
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
              <Save className="w-4 h-4" /> Mesleği Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Meslek Listesi Kartları */}
      <div className="space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Araştırılan Meslekler ({activeCareers.length})
        </h4>

        {activeCareers.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Henüz araştırılan meslek eklenmedi.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Öğrencinin ilgi duyduğu potansiyel meslekleri listelemek için "Yeni Meslek Ekle" butonunu kullanın.
            </p>
            <button
              onClick={openNewForm}
              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100 cursor-pointer"
            >
              İlk Mesleği Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeCareers.map(c => {
              const checkedCount = Object.values(c.checklist || {}).filter(Boolean).length;
              return (
                <div
                  key={c.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-blue-300 transition-all space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h5 className="text-base font-black text-slate-900">{c.careerName}</h5>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${getStatusBadge(c.status)}`}>
                          {c.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{c.whyInterested || 'Açıklama girilmedi.'}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-800 text-xs font-black flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {c.scoreOutOf10}/10
                      </span>
                      <button
                        onClick={() => { setEditingItem(c); setIsAddingOrEditing(true); }}
                        className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-slate-50 cursor-pointer"
                        title="Düzenle"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(c)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-50 cursor-pointer"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Attributes snippet */}
                  <div className="grid grid-cols-3 gap-2 text-[11px] pt-1">
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-bold text-[9px] uppercase">Güçlü Yön</span>
                      <span className="font-semibold text-slate-800 truncate block">{c.matchWithStrengths || '—'}</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-bold text-[9px] uppercase">İlgi Uyumu</span>
                      <span className="font-semibold text-slate-800 truncate block">{c.matchWithInterests || '—'}</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block font-bold text-[9px] uppercase">Yaşam Tarzı</span>
                      <span className="font-semibold text-slate-800 truncate block">{c.matchWithLifestyle || '—'}</span>
                    </div>
                  </div>

                  {/* Checklist progress bar */}
                  <div className="bg-blue-50/50 p-3 rounded-2xl border border-blue-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-blue-600" /> 7 Maddelik Kontrol Listesi:
                    </span>
                    <span className="text-xs font-black text-blue-700">
                      {checkedCount} / 7 Madde Tamamlandı
                    </span>
                  </div>

                  {c.coachNote && (
                    <div className="text-xs bg-amber-50/70 p-2.5 rounded-xl border border-amber-200/60 text-slate-700">
                      <span className="font-bold text-amber-800 mr-1">Koç Notu:</span>
                      {c.coachNote}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* SONUÇ BÖLÜMÜ AS REQUIRED BY PROMPT */}
      <form onSubmit={handleSaveSummary} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
            Sonuç: Öncelikli Meslek Alanları & Sonraki Adım
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              1. Öncelikli Meslek Alanı
            </label>
            <input
              type="text"
              value={summaryData.priorityCareerField}
              onChange={(e) => setSummaryData({ ...summaryData, priorityCareerField: e.target.value })}
              placeholder="Örn: Yapay Zeka & Veri Mühendisliği"
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              2. Alternatif Meslek Alanı
            </label>
            <input
              type="text"
              value={summaryData.alternativeCareerField}
              onChange={(e) => setSummaryData({ ...summaryData, alternativeCareerField: e.target.value })}
              placeholder="Örn: Finans Teknolojileri / Sayısal Ekonomi"
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Karar İçin Eksik Bilgi
            </label>
            <input
              type="text"
              value={summaryData.missingInformationForDecision}
              onChange={(e) => setSummaryData({ ...summaryData, missingInformationForDecision: e.target.value })}
              placeholder="Örn: Avrupa'da mezuniyet sonrası iş piyasası talebi"
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Bir Sonraki Çalışma
            </label>
            <input
              type="text"
              value={summaryData.nextActionStep}
              onChange={(e) => setSummaryData({ ...summaryData, nextActionStep: e.target.value })}
              placeholder="Örn: Sektör profesyoneliyle 30 dk mülakat planlanması"
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Meslek Karar Sonucunu Kaydet
          </button>
        </div>
      </form>

    </div>
  );
};
