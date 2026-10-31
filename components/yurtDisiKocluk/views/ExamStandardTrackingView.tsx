import React, { useState } from 'react';
import { 
  CalendarDays, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  BookOpen
} from 'lucide-react';
import { StandardExamItem, StandardExamType, StandardExamStatus, ExamPrepMethod } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveStandardExam } from '../storage';

interface ExamStandardTrackingViewProps {
  student: ExtendedCoachingStudent;
  exams: StandardExamItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const EXAM_TYPES: StandardExamType[] = [
  'SAT',
  'ACT',
  'AP',
  'IB',
  'IELTS',
  'TOEFL',
  'Duolingo',
  'Üniversiteye Özel Giriş Sınavı',
  'Diğer'
];

const STATUS_LIST: StandardExamStatus[] = [
  'Planlandı',
  'Kayıt Yapıldı',
  'Tamamlandı',
  'Tekrar Edilecek',
  'İptal'
];

const PREP_METHODS: ExamPrepMethod[] = [
  'Kurs',
  'Özel Ders',
  'Bireysel',
  'Okul'
];

export const ExamStandardTrackingView: React.FC<ExamStandardTrackingViewProps> = ({
  student,
  exams = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeExams = exams.filter(e => !e.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<StandardExamItem | null>(null);

  const openNewExam = () => {
    setEditingItem({
      id: `std-exam-${Date.now()}`,
      studentId: student.id,
      examType: 'SAT',
      subjectArea: 'Math & Reading/Writing',
      targetExamDate: '2026-11-07',
      targetScore: '1450',
      mockScore: '1380',
      actualScore: '',
      status: 'Planlandı',
      prepMethod: 'Özel Ders',
      notes: 'Matematik 780 hedefi, Reading için haftalık deneme.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.examType) {
      showToast('Lütfen sınav türünü belirtin.', 'error');
      return;
    }

    try {
      saveStandardExam(editingItem);
      showToast('Sınav kaydı başarıyla kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteExam = (item: StandardExamItem) => {
    onRequestDeleteConfirm(
      'Sınav Kaydını Sil',
      `${item.examType} - ${item.subjectArea}`,
      () => {
        try {
          saveStandardExam(item, true);
          showToast('Sınav kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const getStatusBadge = (status: StandardExamStatus) => {
    switch (status) {
      case 'Tamamlandı':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Kayıt Yapıldı':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Planlandı':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Tekrar Edilecek':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'İptal':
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
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <CalendarDays className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              11. Adım: Sınav Takvimi ve Standart Testler
            </h3>
            <p className="text-xs font-medium text-slate-500">
              SAT, ACT, AP, IB, IELTS, TOEFL ve üniversiteye özel sınavların hedef/gerçek skor ve hazırlık takvimi.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewExam}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Sınav Ekle
        </button>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveExam} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.examType ? `Sınav Düzenle: ${editingItem.examType}` : 'Yeni Sınav Planı Ekle'}
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sınav Türü *</label>
              <select
                value={editingItem.examType}
                onChange={(e) => setEditingItem({ ...editingItem, examType: e.target.value as StandardExamType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                {EXAM_TYPES.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ders / Alan</label>
              <input
                type="text"
                value={editingItem.subjectArea}
                onChange={(e) => setEditingItem({ ...editingItem, subjectArea: e.target.value })}
                placeholder="Örn: AP Calculus BC, AP Physics C, General SAT"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Sınav Tarihi</label>
              <input
                type="date"
                value={editingItem.targetExamDate}
                onChange={(e) => setEditingItem({ ...editingItem, targetExamDate: e.target.value })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Durum</label>
              <select
                value={editingItem.status}
                onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as StandardExamStatus })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                {STATUS_LIST.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Skor</label>
              <input
                type="text"
                value={editingItem.targetScore}
                onChange={(e) => setEditingItem({ ...editingItem, targetScore: e.target.value })}
                placeholder="Örn: 1450 veya 5/5"
                className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Son Deneme Skoru</label>
              <input
                type="text"
                value={editingItem.mockScore || ''}
                onChange={(e) => setEditingItem({ ...editingItem, mockScore: e.target.value })}
                placeholder="Örn: 1380 veya 4/5"
                className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Gerçek Alınan Skor</label>
              <input
                type="text"
                value={editingItem.actualScore || ''}
                onChange={(e) => setEditingItem({ ...editingItem, actualScore: e.target.value })}
                placeholder="Sınav açıklandığında girin"
                className="w-full text-xs font-black p-3 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hazırlık Yolu</label>
              <select
                value={editingItem.prepMethod}
                onChange={(e) => setEditingItem({ ...editingItem, prepMethod: e.target.value as ExamPrepMethod })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                {PREP_METHODS.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">Notlar & Hazırlık Stratejisi</label>
              <input
                type="text"
                value={editingItem.notes}
                onChange={(e) => setEditingItem({ ...editingItem, notes: e.target.value })}
                placeholder="Örn: Soru bankası taraması, haftada 2 deneme, kayıt referans no..."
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
              <Save className="w-4 h-4" /> Sınavı Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Sınav Listesi */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Planlanan ve Girilen Sınavlar ({activeExams.length})
        </h4>

        {activeExams.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            Henüz standart test veya sınav planı eklenmedi. "Yeni Sınav Ekle" butonuna tıklayarak ekleyebilirsiniz.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                  <th className="pb-3 font-bold">Sınav</th>
                  <th className="pb-3 font-bold">Ders / Alan</th>
                  <th className="pb-3 font-bold">Sınav Tarihi</th>
                  <th className="pb-3 font-bold">Hedef Skor</th>
                  <th className="pb-3 font-bold">Deneme Skoru</th>
                  <th className="pb-3 font-bold">Gerçek Skor</th>
                  <th className="pb-3 font-bold">Hazırlık Yolu</th>
                  <th className="pb-3 font-bold">Durum</th>
                  <th className="pb-3 font-bold text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeExams.map(exam => (
                  <tr key={exam.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 font-black text-slate-900">{exam.examType}</td>
                    <td className="py-3.5 font-semibold text-slate-700">{exam.subjectArea}</td>
                    <td className="py-3.5 text-slate-600 whitespace-nowrap">{exam.targetExamDate}</td>
                    <td className="py-3.5 font-black text-blue-600">{exam.targetScore}</td>
                    <td className="py-3.5 font-bold text-slate-600">{exam.mockScore || '—'}</td>
                    <td className="py-3.5 font-black text-emerald-700">
                      {exam.actualScore ? (
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200">
                          {exam.actualScore}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="py-3.5 text-slate-600">{exam.prepMethod}</td>
                    <td className="py-3.5">
                      <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black border ${getStatusBadge(exam.status)}`}>
                        {exam.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right whitespace-nowrap">
                      <button
                        onClick={() => { setEditingItem(exam); setIsAddingOrEditing(true); }}
                        className="p-1.5 text-slate-400 hover:text-blue-600 cursor-pointer mr-1"
                        title="Düzenle"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteExam(exam)}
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
