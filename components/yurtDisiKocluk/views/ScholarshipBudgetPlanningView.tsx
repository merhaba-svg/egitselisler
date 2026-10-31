import React, { useState } from 'react';
import { 
  DollarSign, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  Calendar, 
  Calculator, 
  Award, 
  CheckCircle2
} from 'lucide-react';
import { 
  ScholarshipItem, 
  AnnualCostCalculation, 
  ScholarshipType, 
  ScholarshipCoverageType, 
  ScholarshipStatusType 
} from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveScholarship, saveAnnualCostCalculation } from '../storage';

interface ScholarshipBudgetPlanningViewProps {
  student: ExtendedCoachingStudent;
  scholarships: ScholarshipItem[];
  annualCost?: AnnualCostCalculation;
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const SCHOLARSHIP_TYPES: ScholarshipType[] = [
  'Başarı (Merit)',
  'İhtiyaç (Need-based)',
  'Spor',
  'Sanat',
  'Hükümet Bursu',
  'Vakıf / Kurum',
  'Diğer'
];

const COVERAGE_TYPES: ScholarshipCoverageType[] = [
  'Tam Eğitim (%100 Harç)',
  'Kısmi Eğitim Harç İndirimi',
  'Konaklama Desteği',
  'Aylık Harçlık / Yaşam',
  'Tam Kapsamlı (Full Ride)'
];

const STATUS_LIST: ScholarshipStatusType[] = [
  'Araştırılıyor',
  'Başvuru Yapıldı',
  'Mülakat Aşaması',
  'Kabul Edildi',
  'Ret'
];

export const ScholarshipBudgetPlanningView: React.FC<ScholarshipBudgetPlanningViewProps> = ({
  student,
  scholarships = [],
  annualCost,
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeScholarships = scholarships.filter(s => !s.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<ScholarshipItem | null>(null);

  const [costData, setCostData] = useState<AnnualCostCalculation>(() => {
    return annualCost || {
      id: `cost-${student.id}`,
      studentId: student.id,
      tuitionFeeAnnual: 15000,
      housingAnnual: 8000,
      livingExpensesAnnual: 5000,
      insuranceAndTravelAnnual: 2500,
      estimatedScholarshipDiscount: 5000,
      netFamilyCostAnnual: 25500,
      coachNote: 'Hollanda için 1. yıl garantili Holland Scholarship başvurusu planlandı.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  // Calculate Net Cost dynamically
  const totalGross = costData.tuitionFeeAnnual + costData.housingAnnual + costData.livingExpensesAnnual + costData.insuranceAndTravelAnnual;
  const netFamilyCost = Math.max(0, totalGross - costData.estimatedScholarshipDiscount);

  const openNewScholarship = () => {
    setEditingItem({
      id: `sch-${Date.now()}`,
      studentId: student.id,
      scholarshipName: 'Holland Scholarship',
      institutionOrUniversity: 'Hollanda Eğitim Bakanlığı / TU Delft',
      country: 'Hollanda',
      scholarshipType: 'Başarı (Merit)',
      coverageType: 'Kısmi Eğitim Harç İndirimi',
      amount: '€5.000 (Bir defalık)',
      requirements: 'AB dışı öğrenci olmak, ilgili programa ilk kabul',
      deadline: '2027-02-01',
      requiredDocuments: 'Kabul mektubu, Motivasyon Mektubu, Transkript',
      status: 'Araştırılıyor',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveScholarship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.scholarshipName) {
      showToast('Lütfen burs adını girin.', 'error');
      return;
    }

    try {
      saveScholarship(editingItem);
      showToast('Burs kaydı kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteScholarship = (item: ScholarshipItem) => {
    onRequestDeleteConfirm(
      'Burs Kaydını Sil',
      item.scholarshipName,
      () => {
        try {
          saveScholarship(item, true);
          showToast('Burs kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const handleSaveCost = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...costData,
      netFamilyCostAnnual: netFamilyCost
    };
    try {
      saveAnnualCostCalculation(updated);
      showToast('Finansal maliyet hesaplaması kaydedildi!', 'success');
      onUpdated();
    } catch (err) {
      showToast('Maliyet kaydedilemedi.', 'error');
    }
  };

  const getStatusBadge = (status: ScholarshipStatusType) => {
    switch (status) {
      case 'Kabul Edildi':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Mülakat Aşaması':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Başvuru Yapıldı':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Araştırılıyor':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Ret':
        return 'bg-slate-200 text-slate-500 border-slate-300 line-through';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              14. Adım: Burs ve Finansal Planlama
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Eğitim, konaklama, yaşam giderleri ve burs indirimleri üzerinden net yıllık bütçe hesaplaması.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewScholarship}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Burs Ekle
        </button>
      </div>

      {/* MALİYET HESAPLAMA FORMU (PROMPT: Yıllık Eğitim, Konaklama, Yaşam, Sigorta/Ulaşım, Tahmini Burs, Net Aile Maliyeti) */}
      <form onSubmit={handleSaveCost} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Calculator className="w-5 h-5 text-emerald-600" />
          <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
            Yıllık Tahmini Maliyet Hesaplama Aracı (€ / $)
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Yıllık Okul Harcı / Eğitim Ücreti (€)
            </label>
            <input
              type="number"
              min={0}
              value={costData.tuitionFeeAnnual}
              onChange={(e) => setCostData({ ...costData, tuitionFeeAnnual: Number(e.target.value) })}
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Yıllık Konaklama (€)
            </label>
            <input
              type="number"
              min={0}
              value={costData.housingAnnual}
              onChange={(e) => setCostData({ ...costData, housingAnnual: Number(e.target.value) })}
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Yıllık Yaşam Gideri (Yemek, Ulaşım, Cep Harçlığı) (€)
            </label>
            <input
              type="number"
              min={0}
              value={costData.livingExpensesAnnual}
              onChange={(e) => setCostData({ ...costData, livingExpensesAnnual: Number(e.target.value) })}
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Sağlık Sigortası ve Uçak / Ulaşım (€)
            </label>
            <input
              type="number"
              min={0}
              value={costData.insuranceAndTravelAnnual}
              onChange={(e) => setCostData({ ...costData, insuranceAndTravelAnnual: Number(e.target.value) })}
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-800 mb-1">
              Tahmini Yıllık Burs / İndirim Düşüşü (€)
            </label>
            <input
              type="number"
              min={0}
              value={costData.estimatedScholarshipDiscount}
              onChange={(e) => setCostData({ ...costData, estimatedScholarshipDiscount: Number(e.target.value) })}
              className="w-full text-xs font-bold p-3 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          {/* Net Result Box */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-col justify-between">
            <span className="text-[10px] uppercase font-black tracking-wider text-slate-400">
              Aileye Düşen Net Yıllık Maliyet
            </span>
            <div className="text-2xl font-black text-emerald-400">
              €{netFamilyCost.toLocaleString()} / yıl
            </div>
            <span className="text-[10px] text-slate-400">
              Toplam Brüt: €{totalGross.toLocaleString()}
            </span>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Finansal Plan & Koç Notu
            </label>
            <textarea
              rows={2}
              value={costData.coachNote}
              onChange={(e) => setCostData({ ...costData, coachNote: e.target.value })}
              placeholder="Ailenin bütçe tavanı, döviz kurları koruma stratejisi ve burs takvimi notları..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-200 flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Bütçe Planını Kaydet
          </button>
        </div>
      </form>

      {/* Add / Edit Scholarship Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveScholarship} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-300 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.scholarshipName ? `Burs Düzenle: ${editingItem.scholarshipName}` : 'Yeni Burs Takibi Ekle'}
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Burs Adı *</label>
              <input
                type="text"
                value={editingItem.scholarshipName}
                onChange={(e) => setEditingItem({ ...editingItem, scholarshipName: e.target.value })}
                placeholder="Örn: Holland Scholarship, DAAD, Merit Award"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kurum / Üniversite</label>
              <input
                type="text"
                value={editingItem.institutionOrUniversity}
                onChange={(e) => setEditingItem({ ...editingItem, institutionOrUniversity: e.target.value })}
                placeholder="Örn: TU Delft / Nuffic"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ülke</label>
              <input
                type="text"
                value={editingItem.country}
                onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                placeholder="Hollanda, Almanya..."
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Burs Türü</label>
              <select
                value={editingItem.scholarshipType}
                onChange={(e) => setEditingItem({ ...editingItem, scholarshipType: e.target.value as ScholarshipType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden cursor-pointer"
              >
                {SCHOLARSHIP_TYPES.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kapsam</label>
              <select
                value={editingItem.coverageType}
                onChange={(e) => setEditingItem({ ...editingItem, coverageType: e.target.value as ScholarshipCoverageType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden cursor-pointer"
              >
                {COVERAGE_TYPES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Burs Tutarı</label>
              <input
                type="text"
                value={editingItem.amount}
                onChange={(e) => setEditingItem({ ...editingItem, amount: e.target.value })}
                placeholder="Örn: €5.000 / yıl veya %50 Harç"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Son Başvuru Tarihi</label>
              <input
                type="date"
                value={editingItem.deadline}
                onChange={(e) => setEditingItem({ ...editingItem, deadline: e.target.value })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Durum</label>
              <select
                value={editingItem.status}
                onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as ScholarshipStatusType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden cursor-pointer"
              >
                {STATUS_LIST.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Gerekli Belgeler</label>
              <input
                type="text"
                value={editingItem.requiredDocuments}
                onChange={(e) => setEditingItem({ ...editingItem, requiredDocuments: e.target.value })}
                placeholder="Örn: Burs Motivasyon Mektubu, Finansal Beyan..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">Burs Şartları / Kriterler</label>
              <input
                type="text"
                value={editingItem.requirements}
                onChange={(e) => setEditingItem({ ...editingItem, requirements: e.target.value })}
                placeholder="Örn: Not ortalaması 90+, kabul almış olmak..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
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
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Bursu Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Scholarships List */}
      <div className="space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Araştırılan ve Başvurulan Burslar ({activeScholarships.length})
        </h4>

        {activeScholarships.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
            <Award className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Henüz burs kaydı eklenmedi.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Üniversite veya hükümet burs olanaklarını takip etmek için "Yeni Burs Ekle" butonunu kullanın.
            </p>
            <button
              onClick={openNewScholarship}
              className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs hover:bg-emerald-100 cursor-pointer"
            >
              İlk Bursu Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeScholarships.map(sch => (
              <div
                key={sch.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="text-base font-black text-slate-900">{sch.scholarshipName}</h5>
                      <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black border ${getStatusBadge(sch.status)}`}>
                        {sch.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-700 mt-1">
                      {sch.institutionOrUniversity} • <span className="text-slate-500">{sch.country}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => { setEditingItem(sch); setIsAddingOrEditing(true); }}
                      className="p-2 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-slate-50 cursor-pointer"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteScholarship(sch)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-50 cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] pt-1">
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Tutar</span>
                    <span className="font-bold text-emerald-700 truncate block">{sch.amount || '—'}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Tür</span>
                    <span className="font-semibold text-slate-800 truncate block">{sch.scholarshipType}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Deadline</span>
                    <span className="font-bold text-rose-700 truncate block">{sch.deadline || '—'}</span>
                  </div>
                </div>

                {sch.requirements && (
                  <p className="text-xs text-slate-600 bg-slate-50/60 p-2.5 rounded-xl">
                    <span className="font-bold text-slate-800 mr-1">Şartlar:</span>
                    {sch.requirements}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
