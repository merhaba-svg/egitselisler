import React, { useState } from 'react';
import { 
  Award, 
  Plus, 
  Calendar, 
  Save, 
  Sparkles, 
  Trash2, 
  CheckCircle2, 
  TrendingUp,
  BookOpen
} from 'lucide-react';
import { EnglishTrackingRecord, EnglishExamType, EnglishMockExamResult } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveEnglishTracking } from '../storage';

interface EnglishTrackingViewProps {
  student: ExtendedCoachingStudent;
  initialRecord?: EnglishTrackingRecord;
  onRecordUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

export const EnglishTrackingView: React.FC<EnglishTrackingViewProps> = ({
  student,
  initialRecord,
  onRecordUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const [formData, setFormData] = useState<EnglishTrackingRecord>(() => {
    if (initialRecord) return initialRecord;
    return {
      id: `eng-${student.id}`,
      studentId: student.id,
      currentEnglishLevel: 'B2',
      targetEnglishLevel: 'C1',
      examType: 'IELTS',
      targetScore: '7.5',
      currentScore: '6.5',
      plannedExamDate: '',
      subScores: {
        reading: 7.0,
        writing: 6.0,
        listening: 7.5,
        speaking: 6.5
      },
      mockExamResults: [
        {
          id: 'mock-1',
          date: new Date().toISOString().split('T')[0],
          examType: 'IELTS Academic Deneme',
          totalScore: '6.5',
          reading: '7.0',
          writing: '6.0',
          listening: '7.5',
          speaking: '6.0',
          notes: 'Task 2 essay yapısında gelişme gerekiyor, listening gayet iyi.'
        }
      ],
      studyPlan: 'Haftada 3 gün 45 dk akademik makale okuma, haftada 1 IELTS Task 2 essay yazımı ve koç kontrolü, her gün 20 dk podcast dinleme.',
      coachEvaluation: 'Öğrencinin anlama becerileri yüksek, yazılı ifade ve kelime çeşitliliği üzerine yoğunlaşılacak.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  // Modal / inline mock exam adding
  const [isAddingMock, setIsAddingMock] = useState(false);
  const [mockItem, setMockItem] = useState<EnglishMockExamResult>({
    id: `mock-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    examType: 'IELTS Deneme',
    totalScore: '',
    reading: '',
    writing: '',
    listening: '',
    speaking: '',
    notes: ''
  });

  const handleSaveMock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mockItem.totalScore) {
      showToast('Lütfen toplam skoru girin.', 'error');
      return;
    }

    const updatedMocks = [mockItem, ...(formData.mockExamResults || [])];
    const updatedForm = { ...formData, mockExamResults: updatedMocks };
    setFormData(updatedForm);
    saveEnglishTracking(updatedForm);
    setIsAddingMock(false);
    showToast('Deneme sınavı kaydı eklendi!', 'success');
    onRecordUpdated();
  };

  const handleDeleteMock = (id: string) => {
    onRequestDeleteConfirm(
      'Deneme Sınavını Sil',
      'Deneme Sınav Sonucu',
      () => {
        const updated = (formData.mockExamResults || []).filter(m => m.id !== id);
        const updatedForm = { ...formData, mockExamResults: updated };
        setFormData(updatedForm);
        saveEnglishTracking(updatedForm);
        showToast('Deneme sınavı silindi.', 'success');
        onRecordUpdated();
      }
    );
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      saveEnglishTracking(formData);
      showToast('İngilizce takip planı başarıyla kaydedildi!', 'success');
      onRecordUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kaydetme başarısız.', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              7. Adım: İngilizce Gelişim Takibi
            </h3>
            <p className="text-xs font-medium text-slate-500">
              IELTS, TOEFL veya Duolingo hazırlığı, beceri bazlı alt puanlar, deneme sınavı arşivi ve haftalık rutin.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSaveGeneral}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Save className="w-4 h-4" /> Değişiklikleri Kaydet
        </button>
      </div>

      <form onSubmit={handleSaveGeneral} className="space-y-8">
        
        {/* GENEL SEVİYE & HEDEFLER */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
              Genel Seviye ve Sınav Planı
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mevcut Seviye</label>
              <select
                value={formData.currentEnglishLevel}
                onChange={(e) => setFormData({ ...formData, currentEnglishLevel: e.target.value })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="A1">A1 - Başlangıç</option>
                <option value="A2">A2 - Temel</option>
                <option value="B1">B1 - Orta Öncesi</option>
                <option value="B2">B2 - Orta / Bağımsız</option>
                <option value="C1">C1 - İleri / Akademik Yetkinlik</option>
                <option value="C2">C2 - Ana Dile Yakın Yetkinlik</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Seviye</label>
              <select
                value={formData.targetEnglishLevel}
                onChange={(e) => setFormData({ ...formData, targetEnglishLevel: e.target.value })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="B2">B2 Seviyesi</option>
                <option value="C1">C1 Seviyesi (Standart Lisans)</option>
                <option value="C2">C2 Seviyesi</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sınav Türü</label>
              <select
                value={formData.examType}
                onChange={(e) => setFormData({ ...formData, examType: e.target.value as EnglishExamType })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="IELTS">IELTS Academic</option>
                <option value="TOEFL">TOEFL iBT</option>
                <option value="Duolingo English Test">Duolingo English Test</option>
                <option value="Cambridge">Cambridge (CAE / CPE)</option>
                <option value="Henüz Belirlenmedi">Henüz Belirlenmedi</option>
                <option value="Diğer">Diğer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mevcut Skor</label>
              <input
                type="text"
                value={formData.currentScore}
                onChange={(e) => setFormData({ ...formData, currentScore: e.target.value })}
                placeholder="Örn: 6.5 veya 85"
                className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Skor</label>
              <input
                type="text"
                value={formData.targetScore}
                onChange={(e) => setFormData({ ...formData, targetScore: e.target.value })}
                placeholder="Örn: 7.5 veya 105"
                className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Planlanan Sınav Tarihi</label>
              <input
                type="date"
                value={formData.plannedExamDate}
                onChange={(e) => setFormData({ ...formData, plannedExamDate: e.target.value })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* BECERİ BAZLI PUANLAMA (Reading, Writing, Listening, Speaking) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
              Beceri Bazlı Puanlama (Reading, Writing, Listening, Speaking)
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { key: 'reading', label: 'Reading (Okuma)' },
              { key: 'writing', label: 'Writing (Yazma)' },
              { key: 'listening', label: 'Listening (Dinleme)' },
              { key: 'speaking', label: 'Speaking (Konuşma)' }
            ].map(skill => {
              const val = (formData.subScores as any)[skill.key] || 6;
              return (
                <div key={skill.key} className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-700">{skill.label}</span>
                    <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-blue-100 text-blue-800">
                      {val}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={9}
                    step={0.5}
                    value={val}
                    onChange={(e) => setFormData({
                      ...formData,
                      subScores: {
                        ...formData.subScores,
                        [skill.key]: Number(e.target.value)
                      }
                    })}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
                    <span>1.0</span>
                    <span>9.0</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* DENEME SINAVI GEÇMİŞİ */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Deneme Sınavı Geçmişi ({(formData.mockExamResults || []).length})
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setIsAddingMock(true)}
              className="px-4 py-2 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Deneme Sınavı Ekle
            </button>
          </div>

          {/* Add Mock Modal/Inline */}
          {isAddingMock && (
            <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-200/80 space-y-4">
              <h5 className="text-xs font-black uppercase text-purple-900">Yeni Deneme Sınavı Sonucu Ekle</h5>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                <div className="col-span-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Sınav Adı</label>
                  <input
                    type="text"
                    value={mockItem.examType}
                    onChange={(e) => setMockItem({ ...mockItem, examType: e.target.value })}
                    className="w-full text-xs font-bold p-2 bg-white border border-purple-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Tarih</label>
                  <input
                    type="date"
                    value={mockItem.date}
                    onChange={(e) => setMockItem({ ...mockItem, date: e.target.value })}
                    className="w-full text-xs font-bold p-2 bg-white border border-purple-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Toplam Skor</label>
                  <input
                    type="text"
                    value={mockItem.totalScore}
                    onChange={(e) => setMockItem({ ...mockItem, totalScore: e.target.value })}
                    placeholder="Örn: 7.0"
                    className="w-full text-xs font-bold p-2 bg-white border border-purple-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Reading</label>
                  <input
                    type="text"
                    value={mockItem.reading}
                    onChange={(e) => setMockItem({ ...mockItem, reading: e.target.value })}
                    placeholder="7.5"
                    className="w-full text-xs font-bold p-2 bg-white border border-purple-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Writing</label>
                  <input
                    type="text"
                    value={mockItem.writing}
                    onChange={(e) => setMockItem({ ...mockItem, writing: e.target.value })}
                    placeholder="6.5"
                    className="w-full text-xs font-bold p-2 bg-white border border-purple-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Listening</label>
                  <input
                    type="text"
                    value={mockItem.listening}
                    onChange={(e) => setMockItem({ ...mockItem, listening: e.target.value })}
                    placeholder="7.5"
                    className="w-full text-xs font-bold p-2 bg-white border border-purple-200 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Notlar & Gelişim Alanı</label>
                <input
                  type="text"
                  value={mockItem.notes}
                  onChange={(e) => setMockItem({ ...mockItem, notes: e.target.value })}
                  placeholder="Hata yapılan soru tipleri, dikkat edilecek noktalar..."
                  className="w-full text-xs p-2 bg-white border border-purple-200 rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingMock(false)}
                  className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="button"
                  onClick={handleSaveMock}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-lg cursor-pointer"
                >
                  Sonucu Ekle
                </button>
              </div>
            </div>
          )}

          {/* Mock Exam Table */}
          <div className="overflow-x-auto">
            {(formData.mockExamResults || []).length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl">
                Kayıtlı deneme sınavı bulunmuyor.
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                    <th className="pb-3 font-bold">Tarih</th>
                    <th className="pb-3 font-bold">Sınav</th>
                    <th className="pb-3 font-bold">Toplam Skor</th>
                    <th className="pb-3 font-bold">Reading</th>
                    <th className="pb-3 font-bold">Writing</th>
                    <th className="pb-3 font-bold">Listening</th>
                    <th className="pb-3 font-bold">Speaking</th>
                    <th className="pb-3 font-bold">Notlar</th>
                    <th className="pb-3 font-bold text-right">Sil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {formData.mockExamResults.map(m => (
                    <tr key={m.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 text-slate-500 whitespace-nowrap">{m.date}</td>
                      <td className="py-3 font-bold text-slate-900">{m.examType}</td>
                      <td className="py-3 font-black text-blue-600">{m.totalScore}</td>
                      <td className="py-3 font-semibold text-slate-700">{m.reading || '—'}</td>
                      <td className="py-3 font-semibold text-slate-700">{m.writing || '—'}</td>
                      <td className="py-3 font-semibold text-slate-700">{m.listening || '—'}</td>
                      <td className="py-3 font-semibold text-slate-700">{m.speaking || '—'}</td>
                      <td className="py-3 text-slate-500 max-w-[200px] truncate">{m.notes || '—'}</td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteMock(m.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* ÇALIŞMA PLANI & KOÇ DEĞERLENDİRMESİ */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
              Çalışma Planı ve Koç Değerlendirmesi
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Günlük / Haftalık İngilizce Rutini (Çalışma Planı)
              </label>
              <textarea
                rows={3}
                value={formData.studyPlan}
                onChange={(e) => setFormData({ ...formData, studyPlan: e.target.value })}
                placeholder="Örn: Haftada 3 gün kelime ezberi, her pazar 1 saat essay yazımı..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Koç Değerlendirmesi
              </label>
              <textarea
                rows={3}
                value={formData.coachEvaluation}
                onChange={(e) => setFormData({ ...formData, coachEvaluation: e.target.value })}
                placeholder="Öğrencinin dil gelişim temposu, eksik olduğu alanlar ve öneriler..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> İngilizce Planını Kaydet
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
