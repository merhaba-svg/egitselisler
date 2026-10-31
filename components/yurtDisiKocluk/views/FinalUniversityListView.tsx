import React, { useState } from 'react';
import { 
  ListOrdered, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  FileText
} from 'lucide-react';
import { 
  FinalUniversityApplicationItem, 
  FinalUniBalanceType, 
  ApplicationRoundType, 
  FinalApplicationStatus 
} from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveFinalUniversityApplication } from '../storage';

interface FinalUniversityListViewProps {
  student: ExtendedCoachingStudent;
  applications: FinalUniversityApplicationItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const BALANCE_OPTIONS: FinalUniBalanceType[] = ['Reach', 'Target', 'Safety'];
const ROUND_OPTIONS: ApplicationRoundType[] = [
  'Early Decision (ED)',
  'Early Action (EA)',
  'Regular Decision (RD)',
  'Rolling Admission',
  'Numerus Fixus',
  'Diğer'
];
const STATUS_OPTIONS: FinalApplicationStatus[] = [
  'Hazırlanıyor',
  'Gönderildi',
  'Eksik Belge',
  'Kabul',
  'Şartlı Kabul',
  'Ret',
  'Bekleme Listesi'
];

export const FinalUniversityListView: React.FC<FinalUniversityListViewProps> = ({
  student,
  applications = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeApps = applications.filter(a => !a.deletedAt).sort((a, b) => a.preferenceOrder - b.preferenceOrder);

  const reachCount = activeApps.filter(a => a.balanceCategory === 'Reach').length;
  const targetCount = activeApps.filter(a => a.balanceCategory === 'Target').length;
  const safetyCount = activeApps.filter(a => a.balanceCategory === 'Safety').length;

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<FinalUniversityApplicationItem | null>(null);

  const openNewForm = () => {
    setEditingItem({
      id: `final-app-${Date.now()}`,
      studentId: student.id,
      preferenceOrder: activeApps.length + 1,
      universityName: '',
      country: 'Hollanda',
      degreeProgram: '',
      balanceCategory: 'Target',
      applicationSystem: 'Studielink',
      applicationRound: 'Regular Decision (RD)',
      deadline: '15 Ocak 2027',
      requiredDocumentsSummary: 'Transkript, IELTS 7.0, Motivasyon Mektubu, CV, 2 Referans',
      applicationFee: '€100',
      portalLoginNotes: '',
      status: 'Hazırlanıyor',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.universityName) {
      showToast('Lütfen üniversite adını girin.', 'error');
      return;
    }

    try {
      saveFinalUniversityApplication(editingItem);
      showToast('Başvuru tercihi kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteItem = (item: FinalUniversityApplicationItem) => {
    onRequestDeleteConfirm(
      'Başvuruyu Sil',
      `${item.preferenceOrder}. ${item.universityName}`,
      () => {
        try {
          saveFinalUniversityApplication(item, true);
          showToast('Başvuru kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const getStatusBadge = (status: FinalApplicationStatus) => {
    switch (status) {
      case 'Kabul':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Şartlı Kabul':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'Gönderildi':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Hazırlanıyor':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Eksik Belge':
        return 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse';
      case 'Ret':
        return 'bg-slate-200 text-slate-600 border-slate-300';
      case 'Bekleme Listesi':
        return 'bg-purple-100 text-purple-800 border-purple-300';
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
            <ListOrdered className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              10. Adım: Kesin Üniversite Başvuru Listesi
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Reach (Zor), Target (Hedef) ve Safety (Güvenli) dengeli kesin tercih listesi, deadline ve başvuru durumları.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Başvuru Ekle
        </button>
      </div>

      {/* Denge Özeti (Reach, Target, Safety) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-rose-50/70 p-5 rounded-3xl border border-rose-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-800 block">Reach (Zor)</span>
            <span className="text-2xl font-black text-rose-900">{reachCount} Üniversite</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs">
            Riskli
          </div>
        </div>

        <div className="bg-blue-50/70 p-5 rounded-3xl border border-blue-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-800 block">Target (Hedef)</span>
            <span className="text-2xl font-black text-blue-900">{targetCount} Üniversite</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
            İdeal
          </div>
        </div>

        <div className="bg-emerald-50/70 p-5 rounded-3xl border border-emerald-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 block">Safety (Güvenli)</span>
            <span className="text-2xl font-black text-emerald-900">{safetyCount} Üniversite</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
            Garanti
          </div>
        </div>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveItem} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.universityName ? `Başvuru Düzenle: ${editingItem.universityName}` : 'Yeni Kesin Başvuru Tercihi'}
            </h4>
            <span className="text-xs font-bold text-slate-500">
              Tercih Sırası: #{editingItem.preferenceOrder}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tercih Sırası *</label>
              <input
                type="number"
                min={1}
                value={editingItem.preferenceOrder}
                onChange={(e) => setEditingItem({ ...editingItem, preferenceOrder: Number(e.target.value) })}
                className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Üniversite Adı *</label>
              <input
                type="text"
                value={editingItem.universityName}
                onChange={(e) => setEditingItem({ ...editingItem, universityName: e.target.value })}
                placeholder="Örn: Delft University of Technology"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ülke</label>
              <input
                type="text"
                value={editingItem.country}
                onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                placeholder="Hollanda"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bölüm / Program</label>
              <input
                type="text"
                value={editingItem.degreeProgram}
                onChange={(e) => setEditingItem({ ...editingItem, degreeProgram: e.target.value })}
                placeholder="BSc Computer Science and Engineering"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Denge Kategorisi</label>
              <select
                value={editingItem.balanceCategory}
                onChange={(e) => setEditingItem({ ...editingItem, balanceCategory: e.target.value as FinalUniBalanceType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden cursor-pointer"
              >
                {BALANCE_OPTIONS.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başvuru Sistemi</label>
              <input
                type="text"
                value={editingItem.applicationSystem}
                onChange={(e) => setEditingItem({ ...editingItem, applicationSystem: e.target.value })}
                placeholder="Studielink, UCAS, Common App..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başvuru Türü</label>
              <select
                value={editingItem.applicationRound}
                onChange={(e) => setEditingItem({ ...editingItem, applicationRound: e.target.value as ApplicationRoundType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden cursor-pointer"
              >
                {ROUND_OPTIONS.map(rnd => (
                  <option key={rnd} value={rnd}>{rnd}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Son Başvuru Tarihi</label>
              <input
                type="text"
                value={editingItem.deadline}
                onChange={(e) => setEditingItem({ ...editingItem, deadline: e.target.value })}
                placeholder="Örn: 15 Ocak 2027"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başvuru Ücreti</label>
              <input
                type="text"
                value={editingItem.applicationFee}
                onChange={(e) => setEditingItem({ ...editingItem, applicationFee: e.target.value })}
                placeholder="Örn: €100 / $85"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başvuru Durumu</label>
              <select
                value={editingItem.status}
                onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as FinalApplicationStatus })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden cursor-pointer"
              >
                {STATUS_OPTIONS.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Gerekli Belgeler Özeti</label>
              <input
                type="text"
                value={editingItem.requiredDocumentsSummary}
                onChange={(e) => setEditingItem({ ...editingItem, requiredDocumentsSummary: e.target.value })}
                placeholder="Transkript, IELTS, 2 Referans Mektubu, Motivasyon Mektubu..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">Portal Giriş Bilgileri / Takip Notu</label>
              <input
                type="text"
                value={editingItem.portalLoginNotes || ''}
                onChange={(e) => setEditingItem({ ...editingItem, portalLoginNotes: e.target.value })}
                placeholder="Öğrenci ID: 1029481, Portal Linki, Şifre ipucu vb."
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
              <Save className="w-4 h-4" /> Tercihi Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Applications Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Kesin Tercih Listesi ({activeApps.length})
        </h4>

        {activeApps.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            Henüz kesin başvuru listesi oluşturulmadı. "Yeni Başvuru Ekle" butonu ile ekleyebilirsiniz.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                  <th className="pb-3 font-bold"># Sıra</th>
                  <th className="pb-3 font-bold">Üniversite & Ülke</th>
                  <th className="pb-3 font-bold">Bölüm</th>
                  <th className="pb-3 font-bold">Kategori</th>
                  <th className="pb-3 font-bold">Sistem & Tür</th>
                  <th className="pb-3 font-bold">Deadline</th>
                  <th className="pb-3 font-bold">Ücret</th>
                  <th className="pb-3 font-bold">Durum</th>
                  <th className="pb-3 font-bold text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeApps.map(app => (
                  <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 font-black text-slate-400">#{app.preferenceOrder}</td>
                    <td className="py-3.5">
                      <div className="font-black text-slate-900">{app.universityName}</div>
                      <div className="text-[11px] text-slate-400 font-semibold">{app.country}</div>
                    </td>
                    <td className="py-3.5 font-semibold text-slate-700">{app.degreeProgram}</td>
                    <td className="py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${
                        app.balanceCategory === 'Reach'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : app.balanceCategory === 'Target'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}>
                        {app.balanceCategory}
                      </span>
                    </td>
                    <td className="py-3.5 text-slate-600">
                      <div>{app.applicationSystem}</div>
                      <div className="text-[10px] text-slate-400">{app.applicationRound}</div>
                    </td>
                    <td className="py-3.5 font-bold text-rose-700 whitespace-nowrap">{app.deadline}</td>
                    <td className="py-3.5 text-slate-600">{app.applicationFee || '—'}</td>
                    <td className="py-3.5">
                      <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black border ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right whitespace-nowrap">
                      <button
                        onClick={() => { setEditingItem(app); setIsAddingOrEditing(true); }}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 cursor-pointer mr-1"
                        title="Düzenle"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(app)}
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
  );
};
