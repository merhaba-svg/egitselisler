import React, { useState } from 'react';
import { 
  Video, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Star, 
  MessageSquare
} from 'lucide-react';
import { InterviewPrepItem, InterviewType, InterviewFormatType, InterviewResultType } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveInterviewPrep } from '../storage';

interface InterviewPreparationViewProps {
  student: ExtendedCoachingStudent;
  interviews: InterviewPrepItem[];
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

const INTERVIEW_TYPES: InterviewType[] = [
  'Mezun Mülakatı (Alumni Interview)',
  'Akademik Mülakat',
  'Komite / Kabul Ofisi Mülakatı',
  'Video Mülakat (Kira Talent vb.)',
  'Burs Mülakatı',
  'Vize Mülakatı'
];

const FORMAT_LIST: InterviewFormatType[] = [
  'Zoom / Online',
  'Yüz Yüze',
  'Asenkron Video (Kira Talent / VidCruiter)'
];

const RESULT_LIST: InterviewResultType[] = [
  'Bekleniyor',
  'Başarılı',
  'Tekrar Simülasyon',
  'Tamamlandı'
];

export const InterviewPreparationView: React.FC<InterviewPreparationViewProps> = ({
  student,
  interviews = [],
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeInterviews = interviews.filter(i => !i.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<InterviewPrepItem | null>(null);

  const openNewForm = () => {
    setEditingItem({
      id: `interview-${Date.now()}`,
      studentId: student.id,
      institutionOrUniversity: 'TU Delft / Imperial College',
      interviewType: 'Akademik Mülakat',
      interviewDate: new Date().toISOString().split('T')[0],
      format: 'Zoom / Online',
      expectedOrAskedQuestions: 'Tell me about a math/physics problem that challenged you. Why this university?',
      studentStrongAnswers: 'FRC Robotik kulübü tecrübesi ve algoritma tasarımı örneği çok akıcı anlatıldı.',
      answersToImprove: '"Neden bu üniversite" sorusunda daha fazla ders ve profesör referansı verilmeli.',
      bodyLanguageAndCommunicationNote: 'Göz teması çok iyi, duruş kendinden emin, tebessüm dengeli.',
      englishFluencyScore: 8,
      coachFeedback: 'Genel olarak hazır, spesifik modül adlarını ezberleyip ikinci simülasyonu yapacağız.',
      result: 'Başarılı',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.institutionOrUniversity) {
      showToast('Lütfen üniversite veya kurum adını belirtin.', 'error');
      return;
    }

    try {
      saveInterviewPrep(editingItem);
      showToast('Mülakat kaydı başarıyla kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteItem = (item: InterviewPrepItem) => {
    onRequestDeleteConfirm(
      'Mülakat Kaydını Sil',
      `${item.institutionOrUniversity} (${item.interviewType})`,
      () => {
        try {
          saveInterviewPrep(item, true);
          showToast('Mülakat kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const getResultBadge = (res: InterviewResultType) => {
    switch (res) {
      case 'Başarılı':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Tamamlandı':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'Tekrar Simülasyon':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Bekleniyor':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Video className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              15. Adım: Mülakat Hazırlığı
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Akademik, mezun veya vize mülakat simülasyonları, soru bankası, beden dili ve akıcılık puanlaması.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Mülakat / Simülasyon
        </button>
      </div>

      {/* Add / Edit Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveItem} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-purple-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.institutionOrUniversity ? `Mülakat Düzenle: ${editingItem.institutionOrUniversity}` : 'Yeni Mülakat Simülasyonu'}
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Üniversite / Kurum *</label>
              <input
                type="text"
                value={editingItem.institutionOrUniversity}
                onChange={(e) => setEditingItem({ ...editingItem, institutionOrUniversity: e.target.value })}
                placeholder="Örn: Oxford University, TU Delft, ABD Konsolosluğu (Vize)"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mülakat Türü</label>
              <select
                value={editingItem.interviewType}
                onChange={(e) => setEditingItem({ ...editingItem, interviewType: e.target.value as InterviewType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden cursor-pointer"
              >
                {INTERVIEW_TYPES.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Format</label>
              <select
                value={editingItem.format}
                onChange={(e) => setEditingItem({ ...editingItem, format: e.target.value as InterviewFormatType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden cursor-pointer"
              >
                {FORMAT_LIST.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mülakat Tarihi</label>
              <input
                type="date"
                value={editingItem.interviewDate}
                onChange={(e) => setEditingItem({ ...editingItem, interviewDate: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700">İngilizce Akıcılık (1-10)</label>
                <span className="text-xs font-black text-purple-600">{editingItem.englishFluencyScore}/10</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={editingItem.englishFluencyScore}
                onChange={(e) => setEditingItem({ ...editingItem, englishFluencyScore: Number(e.target.value) })}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sonuç / Değerlendirme</label>
              <select
                value={editingItem.result}
                onChange={(e) => setEditingItem({ ...editingItem, result: e.target.value as InterviewResultType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden cursor-pointer"
              >
                {RESULT_LIST.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">Beklenen / Sorulan Sorular</label>
              <textarea
                rows={2}
                value={editingItem.expectedOrAskedQuestions}
                onChange={(e) => setEditingItem({ ...editingItem, expectedOrAskedQuestions: e.target.value })}
                placeholder="Örn: Why this major? What was your biggest failure? Technical question about calculus..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Öğrencinin Güçlü Cevapları</label>
              <textarea
                rows={2}
                value={editingItem.studentStrongAnswers}
                onChange={(e) => setEditingItem({ ...editingItem, studentStrongAnswers: e.target.value })}
                placeholder="Çok iyi ifade ettiği noktalar ve örnek olaylar..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Geliştirilmesi Gereken Cevaplar</label>
              <textarea
                rows={2}
                value={editingItem.answersToImprove}
                onChange={(e) => setEditingItem({ ...editingItem, answersToImprove: e.target.value })}
                placeholder="Tereddüt ettiği veya yüzeysel kalan açıklamalar..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Beden Dili & İletişim Notu</label>
              <input
                type="text"
                value={editingItem.bodyLanguageAndCommunicationNote}
                onChange={(e) => setEditingItem({ ...editingItem, bodyLanguageAndCommunicationNote: e.target.value })}
                placeholder="Örn: Göz teması iyi, konuşma temposu dengeli, jestler doğal"
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Koç Geri Bildirimi</label>
              <input
                type="text"
                value={editingItem.coachFeedback}
                onChange={(e) => setEditingItem({ ...editingItem, coachFeedback: e.target.value })}
                placeholder="Simülasyon özeti ve öğrenciye tavsiyeler..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-hidden"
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
              className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Mülakatı Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Interviews List */}
      <div className="space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Kayıtlı Mülakat ve Simülasyonlar ({activeInterviews.length})
        </h4>

        {activeInterviews.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300">
            <Video className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Henüz mülakat hazırlığı kaydı eklenmedi.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Öğrenciyle yapılan prova mülakatları veya resmi randevuları listelemek için "Yeni Mülakat" butonuna tıklayın.
            </p>
            <button
              onClick={openNewForm}
              className="px-4 py-2 rounded-xl bg-purple-50 text-purple-700 font-bold text-xs hover:bg-purple-100 cursor-pointer"
            >
              İlk Mülakatı Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeInterviews.map(item => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-purple-300 transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="text-base font-black text-slate-900">{item.institutionOrUniversity}</h5>
                      <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black border ${getResultBadge(item.result)}`}>
                        {item.result}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-purple-700 mt-1">
                      {item.interviewType} • <span className="text-slate-500">{item.format} ({item.interviewDate})</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <span className="px-2.5 py-1 rounded-xl bg-purple-50 text-purple-800 text-xs font-black flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      Akıcılık: {item.englishFluencyScore}/10
                    </span>
                    <button
                      onClick={() => { setEditingItem(item); setIsAddingOrEditing(true); }}
                      className="p-2 rounded-xl text-slate-400 hover:text-purple-600 hover:bg-slate-50 cursor-pointer"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-50 cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {item.expectedOrAskedQuestions && (
                  <div className="text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <span className="font-bold text-slate-800 block mb-1">Sorulan / Hazırlanan Sorular:</span>
                    <p className="text-slate-600">{item.expectedOrAskedQuestions}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div className="bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                    <span className="text-emerald-800 block font-bold text-[9px] uppercase">Güçlü Yanlar</span>
                    <span className="text-slate-700 block mt-0.5">{item.studentStrongAnswers || '—'}</span>
                  </div>
                  <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                    <span className="text-amber-800 block font-bold text-[9px] uppercase">Gelişime Açık</span>
                    <span className="text-slate-700 block mt-0.5">{item.answersToImprove || '—'}</span>
                  </div>
                </div>

                {item.coachFeedback && (
                  <div className="text-xs bg-purple-50/60 p-2.5 rounded-xl border border-purple-100 text-slate-700">
                    <span className="font-bold text-purple-900 mr-1">Koç Notu:</span>
                    {item.coachFeedback}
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
