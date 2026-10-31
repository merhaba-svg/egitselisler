import React, { useState } from 'react';
import { 
  Home, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Clock
} from 'lucide-react';
import { 
  VisaProcessRecord, 
  AccommodationItem, 
  VisaStatusType, 
  AccommodationType, 
  AccommodationStatusType 
} from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveVisaProcess, saveAccommodation } from '../storage';

interface VisaAccommodationTrackingViewProps {
  student: ExtendedCoachingStudent;
  visaRecord?: VisaProcessRecord;
  accommodations: AccommodationItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const VISA_STATUS_LIST: VisaStatusType[] = [
  'Başlanmadı',
  'Belgeler Hazırlanıyor',
  'Randevu Alındı',
  'Değerlendirmede',
  'Onaylandı',
  'Ret'
];

const ACCOM_TYPES: AccommodationType[] = [
  'Üniversite Yurdu',
  'Özel Yurt (Student Housing)',
  'Paylaşımlı Ev / Daire',
  'Aile Yanı (Homestay)',
  'Diğer'
];

const ACCOM_STATUS_LIST: AccommodationStatusType[] = [
  'Araştırılıyor',
  'Başvuru Yapıldı',
  'Bekleme Listesi',
  'Onaylandı',
  'İptal'
];

export const VisaAccommodationTrackingView: React.FC<VisaAccommodationTrackingViewProps> = ({
  student,
  visaRecord,
  accommodations = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeAccoms = accommodations.filter(a => !a.deletedAt);

  const [visaData, setVisaData] = useState<VisaProcessRecord>(() => {
    return visaRecord || {
      id: `visa-${student.id}`,
      studentId: student.id,
      targetCountry: 'Hollanda',
      visaType: 'Öğrenci Vizesi (MVV / VVR)',
      appointmentDate: '',
      acceptanceLetterReceived: true,
      financialDocumentsReady: false,
      feePaid: false,
      applicationSubmitted: false,
      biometricsCompleted: false,
      status: 'Belgeler Hazırlanıyor',
      expiryDate: '',
      coachNote: 'Üniversite MVV başvurusunu kendisi IND sisteminden başlatacak.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  const [isAddingOrEditingAccom, setIsAddingOrEditingAccom] = useState(false);
  const [editingAccom, setEditingAccom] = useState<AccommodationItem | null>(null);

  const handleSaveVisa = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      saveVisaProcess(visaData);
      showToast('Vize takip süreci başarıyla kaydedildi!', 'success');
      onUpdated();
    } catch (err) {
      showToast('Vize kaydı başarısız.', 'error');
    }
  };

  const openNewAccom = () => {
    setEditingAccom({
      id: `accom-${Date.now()}`,
      studentId: student.id,
      accommodationType: 'Üniversite Yurdu',
      cityOrArea: 'Amsterdam / Delft',
      applicationStartDate: new Date().toISOString().split('T')[0],
      deadline: '2027-05-01',
      monthlyOrAnnualCost: '€650 / ay',
      depositPaid: false,
      contractSigned: false,
      status: 'Araştırılıyor',
      notes: 'Üniversite konaklama portalı açılır açılmaz başvuru yapılacak.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditingAccom(true);
  };

  const handleSaveAccom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAccom) return;

    try {
      saveAccommodation(editingAccom);
      showToast('Konaklama tercihi kaydedildi!', 'success');
      setIsAddingOrEditingAccom(false);
      setEditingAccom(null);
      onUpdated();
    } catch (err) {
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteAccom = (item: AccommodationItem) => {
    onRequestDeleteConfirm(
      'Konaklamayı Sil',
      `${item.accommodationType} - ${item.cityOrArea}`,
      () => {
        try {
          saveAccommodation(item, true);
          showToast('Konaklama kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const getVisaStatusBadge = (st: VisaStatusType) => {
    switch (st) {
      case 'Onaylandı':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Değerlendirmede':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Randevu Alındı':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Belgeler Hazırlanıyor':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Ret':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              16. Adım: Vize ve Konaklama Süreci
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Konsolosluk randevuları, finansal beyan, biyometri onayları ve yurt/oda rezervasyon takibi.
            </p>
          </div>
        </div>
      </div>

      {/* VİZE SÜRECİ FORMU (PROMPT GEREKSİNİMLERİ) */}
      <form onSubmit={handleSaveVisa} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-600" />
            <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
              Öğrenci Vizesi Takip Masası
            </h4>
          </div>
          <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black border ${getVisaStatusBadge(visaData.status)}`}>
            {visaData.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Ülke</label>
            <input
              type="text"
              value={visaData.targetCountry}
              onChange={(e) => setVisaData({ ...visaData, targetCountry: e.target.value })}
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Vize Türü</label>
            <input
              type="text"
              value={visaData.visaType}
              onChange={(e) => setVisaData({ ...visaData, visaType: e.target.value })}
              placeholder="Örn: Tier 4, MVV/VVR, F1 Öğrenci Vizesi"
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Vize Randevu Tarihi</label>
            <input
              type="date"
              value={visaData.appointmentDate}
              onChange={(e) => setVisaData({ ...visaData, appointmentDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Vize Durumu</label>
            <select
              value={visaData.status}
              onChange={(e) => setVisaData({ ...visaData, status: e.target.value as VisaStatusType })}
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden cursor-pointer"
            >
              {VISA_STATUS_LIST.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 5 Critical Checkbox Criteria */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3">
          <h5 className="text-xs font-black uppercase tracking-wider text-slate-700">
            Vize Hazırlık Kontrol Listesi
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { key: 'acceptanceLetterReceived', label: 'Resmi Kabul Mektubu Geldi mi?' },
              { key: 'financialDocumentsReady', label: 'Finansal Belgeler & Banka Yazısı Hazır mı?' },
              { key: 'feePaid', label: 'Vize Başvuru Harcı Ödendi mi?' },
              { key: 'applicationSubmitted', label: 'Online Başvuru Formu Gönderildi mi?' },
              { key: 'biometricsCompleted', label: 'Biyometri / Mülakat Tamamlandı mı?' }
            ].map(item => {
              const checked = !!(visaData as any)[item.key];
              return (
                <label
                  key={item.key}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                    checked ? 'bg-teal-50 border-teal-200 text-teal-900 font-bold' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setVisaData({ ...visaData, [item.key]: e.target.checked })}
                    className="accent-teal-600 cursor-pointer"
                  />
                  <span>{item.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Vize Geçerlilik / Bitiş Tarihi</label>
            <input
              type="date"
              value={visaData.expiryDate}
              onChange={(e) => setVisaData({ ...visaData, expiryDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Vize Koç Notu</label>
            <input
              type="text"
              value={visaData.coachNote}
              onChange={(e) => setVisaData({ ...visaData, coachNote: e.target.value })}
              placeholder="Konsolosluk gereksinimleri, bloke hesap ayrıntıları..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-200 flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Vize Bilgilerini Kaydet
          </button>
        </div>
      </form>

      {/* KONAKLAMA TAKİBİ ALANI */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
            Konaklama ve Yurt Başvuruları ({activeAccoms.length})
          </h4>
          <button
            type="button"
            onClick={openNewAccom}
            className="px-4 py-2 rounded-xl bg-teal-50 text-teal-700 hover:bg-teal-100 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Yeni Konaklama Ekle
          </button>
        </div>

        {/* Add / Edit Accom Form */}
        {isAddingOrEditingAccom && editingAccom && (
          <form onSubmit={handleSaveAccom} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-teal-200 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h5 className="text-sm font-black text-slate-900">Konaklama Tercihi / Yurt Ekle</h5>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingAccom.depositPaid}
                    onChange={(e) => setEditingAccom({ ...editingAccom, depositPaid: e.target.checked })}
                    className="accent-teal-600 cursor-pointer"
                  />
                  <span>Depozito Ödendi</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingAccom.contractSigned}
                    onChange={(e) => setEditingAccom({ ...editingAccom, contractSigned: e.target.checked })}
                    className="accent-teal-600 cursor-pointer"
                  />
                  <span>Sözleşme İmzalandı</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Konaklama Türü</label>
                <select
                  value={editingAccom.accommodationType}
                  onChange={(e) => setEditingAccom({ ...editingAccom, accommodationType: e.target.value as AccommodationType })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden cursor-pointer"
                >
                  {ACCOM_TYPES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Şehir / Bölge / Yurt Adı</label>
                <input
                  type="text"
                  value={editingAccom.cityOrArea}
                  onChange={(e) => setEditingAccom({ ...editingAccom, cityOrArea: e.target.value })}
                  placeholder="Örn: Student Experience Amsterdam"
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Aylık / Yıllık Maliyet</label>
                <input
                  type="text"
                  value={editingAccom.monthlyOrAnnualCost}
                  onChange={(e) => setEditingAccom({ ...editingAccom, monthlyOrAnnualCost: e.target.value })}
                  placeholder="Örn: €750 / ay"
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Durum</label>
                <select
                  value={editingAccom.status}
                  onChange={(e) => setEditingAccom({ ...editingAccom, status: e.target.value as AccommodationStatusType })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden cursor-pointer"
                >
                  {ACCOM_STATUS_LIST.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Başvuru Başlangıç Tarihi</label>
                <input
                  type="date"
                  value={editingAccom.applicationStartDate}
                  onChange={(e) => setEditingAccom({ ...editingAccom, applicationStartDate: e.target.value })}
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Son Başvuru Tarihi</label>
                <input
                  type="date"
                  value={editingAccom.deadline}
                  onChange={(e) => setEditingAccom({ ...editingAccom, deadline: e.target.value })}
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Notlar / Oda Tipi</label>
                <input
                  type="text"
                  value={editingAccom.notes || ''}
                  onChange={(e) => setEditingAccom({ ...editingAccom, notes: e.target.value })}
                  placeholder="Stüdyo daire, banyo içinde, faturalar dahil..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => { setIsAddingOrEditingAccom(false); setEditingAccom(null); }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-200 flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Konaklamayı Kaydet
              </button>
            </div>
          </form>
        )}

        {/* Accommodations Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          {activeAccoms.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              Henüz konaklama başvurusu eklenmedi.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                    <th className="pb-3 font-bold">Tür</th>
                    <th className="pb-3 font-bold">Şehir / Bölge</th>
                    <th className="pb-3 font-bold">Maliyet</th>
                    <th className="pb-3 font-bold">Depozito</th>
                    <th className="pb-3 font-bold">Sözleşme</th>
                    <th className="pb-3 font-bold">Deadline</th>
                    <th className="pb-3 font-bold">Durum</th>
                    <th className="pb-3 font-bold text-right">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeAccoms.map(acc => (
                    <tr key={acc.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 font-bold text-slate-900">{acc.accommodationType}</td>
                      <td className="py-3.5 font-semibold text-slate-700">{acc.cityOrArea}</td>
                      <td className="py-3.5 font-black text-teal-700">{acc.monthlyOrAnnualCost}</td>
                      <td className="py-3.5">
                        {acc.depositPaid ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">Ödendi</span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Bekliyor</span>
                        )}
                      </td>
                      <td className="py-3.5">
                        {acc.contractSigned ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">İmzalandı</span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Bekliyor</span>
                        )}
                      </td>
                      <td className="py-3.5 text-slate-600 whitespace-nowrap">{acc.deadline || '—'}</td>
                      <td className="py-3.5">
                        <span className="px-2.5 py-1 rounded-xl text-[10px] font-black bg-slate-100 text-slate-700">
                          {acc.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => { setEditingAccom(acc); setIsAddingOrEditingAccom(true); }}
                          className="p-1.5 text-slate-400 hover:text-teal-600 cursor-pointer mr-1"
                          title="Düzenle"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteAccom(acc)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                          title="Sil"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
