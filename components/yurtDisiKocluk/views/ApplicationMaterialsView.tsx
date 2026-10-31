import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { ApplicationDocumentItem, DocumentStatusType } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveApplicationDocument } from '../storage';

interface ApplicationMaterialsViewProps {
  student: ExtendedCoachingStudent;
  documents: ApplicationDocumentItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const DOCUMENT_NAMES = [
  'Pasaport',
  'Nüfus Kayıt Örneği',
  'Transkript (9, 10, 11, 12)',
  'Ara Karne / Predicted Grades',
  'Lise Diploması',
  'Dil Yeterlilik Belgesi (IELTS/TOEFL)',
  'Sınav Sonuç Belgesi (SAT/ACT/AP)',
  'CV / Resume',
  'Motivasyon Mektubu (SOP)',
  'Üniversiteye Özel Ek Essay’ler',
  'Referans Mektubu 1',
  'Referans Mektubu 2',
  'Danışman Referansı',
  'Portfolyo',
  'Finansal Yeterlilik Belgesi / Banka Mektubu',
  'Sponsor Dilekçesi',
  'Ek Sertifikalar',
  'Diğer'
];

const PREPARED_BY_OPTIONS = [
  'Öğrenci',
  'Okul',
  'Tercüman',
  'Banka',
  'Koç'
] as const;

const STATUS_LIST: DocumentStatusType[] = [
  'İstenmedi',
  'Hazırlanıyor',
  'İnceleniyor',
  'Revize Edilecek',
  'Onaylandı',
  'Yüklendi'
];

export const ApplicationMaterialsView: React.FC<ApplicationMaterialsViewProps> = ({
  student,
  documents = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeDocs = documents.filter(d => !d.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<ApplicationDocumentItem | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('Tümü');

  const openNewForm = () => {
    setEditingItem({
      id: `doc-${Date.now()}`,
      studentId: student.id,
      documentName: 'Transkript (9, 10, 11, 12)',
      documentType: 'Akademik',
      relatedUniversity: 'Genel (Tüm Başvurular)',
      deadline: '2026-12-01',
      preparedBy: 'Okul',
      needsTranslationOrApostille: true,
      status: 'Hazırlanıyor',
      fileUrlOrNote: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.documentName) {
      showToast('Lütfen belge adını girin.', 'error');
      return;
    }

    try {
      saveApplicationDocument(editingItem);
      showToast('Belge kaydı başarıyla kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteDoc = (item: ApplicationDocumentItem) => {
    onRequestDeleteConfirm(
      'Belge Kaydını Sil',
      item.documentName,
      () => {
        try {
          saveApplicationDocument(item, true);
          showToast('Belge kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const getStatusBadge = (status: DocumentStatusType) => {
    switch (status) {
      case 'Yüklendi':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Onaylandı':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'İnceleniyor':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Hazırlanıyor':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Revize Edilecek':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      case 'İstenmedi':
        return 'bg-slate-100 text-slate-500 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const filteredDocs = filterStatus === 'Tümü'
    ? activeDocs
    : activeDocs.filter(d => d.status === filterStatus);

  const completedCount = activeDocs.filter(d => d.status === 'Onaylandı' || d.status === 'Yüklendi').length;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              12. Adım: Başvuru Belgeleri Yönetimi
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Transkript, referanslar, tercüme/apostil gereksinimleri, dosya linkleri ve yükleme durumları.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Belge Ekle
        </button>
      </div>

      {/* Progress Summary */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-slate-500">Belge Tamamlanma Durumu</span>
          <h4 className="text-lg font-black text-slate-900 mt-0.5">
            {activeDocs.length > 0 ? `${completedCount} / ${activeDocs.length} Belge Hazır veya Yüklendi` : 'Belge listesi boş'}
          </h4>
        </div>

        <div className="w-full sm:w-64 bg-slate-100 h-3 rounded-full overflow-hidden">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${activeDocs.length ? (completedCount / activeDocs.length) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveDoc} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.documentName ? `Belge Düzenle: ${editingItem.documentName}` : 'Yeni Başvuru Belgesi Ekle'}
            </h4>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={editingItem.needsTranslationOrApostille}
                onChange={(e) => setEditingItem({ ...editingItem, needsTranslationOrApostille: e.target.checked })}
                className="accent-blue-600 cursor-pointer"
              />
              <span>Çeviri / Apostil Gerekiyor</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Belge Adı *</label>
              <input
                type="text"
                list="doc-names-list"
                value={editingItem.documentName}
                onChange={(e) => setEditingItem({ ...editingItem, documentName: e.target.value })}
                placeholder="Seçin veya yazın"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
              <datalist id="doc-names-list">
                {DOCUMENT_NAMES.map(name => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">İlgili Üniversite</label>
              <input
                type="text"
                value={editingItem.relatedUniversity}
                onChange={(e) => setEditingItem({ ...editingItem, relatedUniversity: e.target.value })}
                placeholder="Genel veya Örn: TU Delft"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hazırlayan</label>
              <select
                value={editingItem.preparedBy}
                onChange={(e) => setEditingItem({ ...editingItem, preparedBy: e.target.value as any })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                {PREPARED_BY_OPTIONS.map(prep => (
                  <option key={prep} value={prep}>{prep}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Durum</label>
              <select
                value={editingItem.status}
                onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as DocumentStatusType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                {STATUS_LIST.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Son Teslim Tarihi</label>
              <input
                type="date"
                value={editingItem.deadline}
                onChange={(e) => setEditingItem({ ...editingItem, deadline: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">Dosya Bağlantısı / Takip Notu</label>
              <input
                type="text"
                value={editingItem.fileUrlOrNote}
                onChange={(e) => setEditingItem({ ...editingItem, fileUrlOrNote: e.target.value })}
                placeholder="Google Drive linki, klasör yolu veya hazırlık aşaması notu..."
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
              <Save className="w-4 h-4" /> Belgeyi Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2">
        <button
          onClick={() => setFilterStatus('Tümü')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            filterStatus === 'Tümü'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Tümü ({activeDocs.length})
        </button>
        {STATUS_LIST.map(st => {
          const count = activeDocs.filter(d => d.status === st).length;
          return (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                filterStatus === st
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {st} ({count})
            </button>
          );
        })}
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        {filteredDocs.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            Filtreye uygun belge kaydı bulunamadı.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                  <th className="pb-3 font-bold">Belge Adı</th>
                  <th className="pb-3 font-bold">İlgili Üniversite</th>
                  <th className="pb-3 font-bold">Hazırlayan</th>
                  <th className="pb-3 font-bold">Apostil / Çeviri</th>
                  <th className="pb-3 font-bold">Deadline</th>
                  <th className="pb-3 font-bold">Dosya / Not</th>
                  <th className="pb-3 font-bold">Durum</th>
                  <th className="pb-3 font-bold text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocs.map(doc => (
                  <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 font-bold text-slate-900">{doc.documentName}</td>
                    <td className="py-3.5 font-semibold text-slate-700">{doc.relatedUniversity}</td>
                    <td className="py-3.5 text-slate-600">{doc.preparedBy}</td>
                    <td className="py-3.5">
                      {doc.needsTranslationOrApostille ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          Gerekiyor
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">—</span>
                      )}
                    </td>
                    <td className="py-3.5 text-slate-600 whitespace-nowrap">{doc.deadline || '—'}</td>
                    <td className="py-3.5 text-slate-500 max-w-[200px] truncate">
                      {doc.fileUrlOrNote ? (
                        doc.fileUrlOrNote.startsWith('http') ? (
                          <a
                            href={doc.fileUrlOrNote}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 hover:underline flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" /> Dosyayı Aç
                          </a>
                        ) : (
                          <span>{doc.fileUrlOrNote}</span>
                        )
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="py-3.5">
                      <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black border ${getStatusBadge(doc.status)}`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right whitespace-nowrap">
                      <button
                        onClick={() => { setEditingItem(doc); setIsAddingOrEditing(true); }}
                        className="p-1.5 text-slate-400 hover:text-blue-600 cursor-pointer mr-1"
                        title="Düzenle"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteDoc(doc)}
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
