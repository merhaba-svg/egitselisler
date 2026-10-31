import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  ExternalLink, 
  Trash2, 
  Edit3, 
  Save, 
  Filter, 
  DollarSign, 
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { UniversityResearchItem, UniversitySearchCategory } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveUniversityResearch } from '../storage';

interface UniversityResearchViewProps {
  student: ExtendedCoachingStudent;
  universities: UniversityResearchItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const CATEGORIES: UniversitySearchCategory[] = [
  'Zor',
  'Hedef',
  'Güvenli',
  'Araştırılıyor',
  'Elendi'
];

export const UniversityResearchView: React.FC<UniversityResearchViewProps> = ({
  student,
  universities = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeUnis = universities.filter(u => !u.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<UniversityResearchItem | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('Tümü');

  const openNewUniversity = () => {
    setEditingItem({
      id: `uni-${Date.now()}`,
      studentId: student.id,
      universityName: '',
      country: 'Hollanda',
      city: 'Amsterdam',
      degreeProgram: 'BSc Computer Science',
      programUrl: '',
      instructionLanguage: 'İngilizce (%100)',
      durationYears: '3 yıl',
      academicEntryRequirement: 'GPA 85+, Lise Diploması + Matematik',
      languageRequirement: 'IELTS 6.5 (min 6.0 alt skorlar)',
      annualTuitionFee: '€16.000',
      estimatedLivingCost: '€12.000 / yıl',
      scholarshipOpportunities: 'Holland Scholarship (€5.000)',
      portfolioRequired: false,
      extraExamRequired: false,
      applicationSystem: 'Studielink',
      applicationDeadline: '15 Ocak 2027',
      studentComment: '',
      coachComment: '',
      category: 'Hedef',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveUniversity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.universityName) {
      showToast('Lütfen üniversite adını girin.', 'error');
      return;
    }

    try {
      saveUniversityResearch(editingItem);
      showToast('Üniversite araştırma kaydı kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteUniversity = (item: UniversityResearchItem) => {
    onRequestDeleteConfirm(
      'Üniversite Kaydını Sil',
      `${item.universityName} (${item.degreeProgram})`,
      () => {
        try {
          saveUniversityResearch(item, true);
          showToast('Üniversite kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const filteredUnis = filterCategory === 'Tümü'
    ? activeUnis
    : activeUnis.filter(u => u.category === filterCategory);

  const getCategoryBadgeStyle = (cat: UniversitySearchCategory) => {
    switch (cat) {
      case 'Zor':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      case 'Hedef':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Güvenli':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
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
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              9. Adım: Üniversite Araştırma Modülü
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Kabul kriterleri, harçlar, burslar, başvuru sistemleri ve Zor / Hedef / Güvenli dengeli liste havuzu.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewUniversity}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Üniversite Ekle
        </button>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveUniversity} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.universityName ? `Üniversite Düzenle: ${editingItem.universityName}` : 'Yeni Üniversite Araştırması Ekle'}
            </h4>
            <div className="flex items-center gap-3">
              <label className="text-xs font-bold text-slate-600">Kategori:</label>
              <select
                value={editingItem.category}
                onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as UniversitySearchCategory })}
                className="text-xs font-black p-2 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Üniversite Adı *</label>
              <input
                type="text"
                value={editingItem.universityName}
                onChange={(e) => setEditingItem({ ...editingItem, universityName: e.target.value })}
                placeholder="Örn: University of Amsterdam, TU Delft, Politecnico di Milano"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ülke</label>
              <input
                type="text"
                value={editingItem.country}
                onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                placeholder="Örn: Hollanda, İtalya, Almanya"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Şehir</label>
              <input
                type="text"
                value={editingItem.city}
                onChange={(e) => setEditingItem({ ...editingItem, city: e.target.value })}
                placeholder="Örn: Amsterdam, Milano, Münih"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bölüm / Program</label>
              <input
                type="text"
                value={editingItem.degreeProgram}
                onChange={(e) => setEditingItem({ ...editingItem, degreeProgram: e.target.value })}
                placeholder="Örn: BSc Computer Science"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Program Linki</label>
              <input
                type="url"
                value={editingItem.programUrl}
                onChange={(e) => setEditingItem({ ...editingItem, programUrl: e.target.value })}
                placeholder="https://..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Eğitim Dili</label>
              <input
                type="text"
                value={editingItem.instructionLanguage}
                onChange={(e) => setEditingItem({ ...editingItem, instructionLanguage: e.target.value })}
                placeholder="İngilizce (%100)"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Program Süresi</label>
              <input
                type="text"
                value={editingItem.durationYears}
                onChange={(e) => setEditingItem({ ...editingItem, durationYears: e.target.value })}
                placeholder="Örn: 3 yıl, 4 yıl"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Akademik Giriş Şartı (GPA / IB / AP)</label>
              <input
                type="text"
                value={editingItem.academicEntryRequirement}
                onChange={(e) => setEditingItem({ ...editingItem, academicEntryRequirement: e.target.value })}
                placeholder="Örn: MEB Diploma 85+, IB 34+, AP Calculus BC"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Dil Şartı (IELTS / TOEFL)</label>
              <input
                type="text"
                value={editingItem.languageRequirement}
                onChange={(e) => setEditingItem({ ...editingItem, languageRequirement: e.target.value })}
                placeholder="Örn: IELTS 6.5 (min 6.0 alt skorlar) veya TOEFL 90"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Yıllık Harç Ücreti</label>
              <input
                type="text"
                value={editingItem.annualTuitionFee}
                onChange={(e) => setEditingItem({ ...editingItem, annualTuitionFee: e.target.value })}
                placeholder="Örn: €15.000 / yıl veya £24.000"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tahmini Yaşam Maliyeti</label>
              <input
                type="text"
                value={editingItem.estimatedLivingCost}
                onChange={(e) => setEditingItem({ ...editingItem, estimatedLivingCost: e.target.value })}
                placeholder="Örn: €10.000 - €12.000 / yıl"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Burs Olanakları</label>
              <input
                type="text"
                value={editingItem.scholarshipOpportunities}
                onChange={(e) => setEditingItem({ ...editingItem, scholarshipOpportunities: e.target.value })}
                placeholder="Örn: Holland Scholarship, Merit Award"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başvuru Sistemi</label>
              <input
                type="text"
                value={editingItem.applicationSystem}
                onChange={(e) => setEditingItem({ ...editingItem, applicationSystem: e.target.value })}
                placeholder="Örn: Studielink, UCAS, Common App, Doğrudan"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başvuru Son Tarihi (Deadline)</label>
              <input
                type="text"
                value={editingItem.applicationDeadline}
                onChange={(e) => setEditingItem({ ...editingItem, applicationDeadline: e.target.value })}
                placeholder="Örn: 15 Ocak 2027"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="flex items-center gap-4 pt-5">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!editingItem.portfolioRequired}
                  onChange={(e) => setEditingItem({ ...editingItem, portfolioRequired: e.target.checked })}
                  className="accent-blue-600 cursor-pointer"
                />
                <span>Portfolyo Şartı Var</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!editingItem.extraExamRequired}
                  onChange={(e) => setEditingItem({ ...editingItem, extraExamRequired: e.target.checked })}
                  className="accent-blue-600 cursor-pointer"
                />
                <span>Ek Sınav Var (SAT vb.)</span>
              </label>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Yorumu</label>
              <input
                type="text"
                value={editingItem.studentComment}
                onChange={(e) => setEditingItem({ ...editingItem, studentComment: e.target.value })}
                placeholder="Şehir ve kampüs imkanları çok cazip..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Koç Yorumu</label>
              <input
                type="text"
                value={editingItem.coachComment}
                onChange={(e) => setEditingItem({ ...editingItem, coachComment: e.target.value })}
                placeholder="Öğrencinin profiline çok uygun, güvenli alternatif olarak önerilir..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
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
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Üniversiteyi Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2">
        <button
          onClick={() => setFilterCategory('Tümü')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            filterCategory === 'Tümü'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Tümü ({activeUnis.length})
        </button>
        {CATEGORIES.map(cat => {
          const count = activeUnis.filter(u => u.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                filterCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Universities Research Table / Cards */}
      <div className="space-y-4">
        {filteredUnis.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Üniversite araştırma kaydı bulunamadı.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Öğrenci için hedef üniversiteleri ve kabul şartlarını listelemek için "Yeni Üniversite Ekle" butonuna tıklayın.
            </p>
            <button
              onClick={openNewUniversity}
              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100 cursor-pointer"
            >
              İlk Üniversiteyi Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredUnis.map(uni => (
              <div
                key={uni.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-blue-300 transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="text-base font-black text-slate-900">{uni.universityName}</h5>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${getCategoryBadgeStyle(uni.category)}`}>
                        {uni.category}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-blue-700 mt-1">
                      {uni.degreeProgram} • <span className="text-slate-500">{uni.city}, {uni.country}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {uni.programUrl && (
                      <a
                        href={uni.programUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-slate-50"
                        title="Program Sayfasını Aç"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      onClick={() => { setEditingItem(uni); setIsAddingOrEditing(true); }}
                      className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-slate-50 cursor-pointer"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteUniversity(uni)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-50 cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] pt-1">
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Giriş Şartı</span>
                    <span className="font-semibold text-slate-800 truncate block">{uni.academicEntryRequirement || '—'}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Dil Şartı</span>
                    <span className="font-semibold text-slate-800 truncate block">{uni.languageRequirement || '—'}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Yıllık Harç</span>
                    <span className="font-semibold text-emerald-700 truncate block">{uni.annualTuitionFee || '—'}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Sistem</span>
                    <span className="font-semibold text-slate-800 truncate block">{uni.applicationSystem || '—'}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Deadline</span>
                    <span className="font-bold text-rose-700 truncate block">{uni.applicationDeadline || '—'}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Burs</span>
                    <span className="font-semibold text-indigo-700 truncate block">{uni.scholarshipOpportunities || 'Yok'}</span>
                  </div>
                </div>

                {uni.coachComment && (
                  <div className="text-xs bg-blue-50/60 p-2.5 rounded-xl border border-blue-100 text-slate-700">
                    <span className="font-bold text-blue-900 mr-1">Koç Yorumu:</span>
                    {uni.coachComment}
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
