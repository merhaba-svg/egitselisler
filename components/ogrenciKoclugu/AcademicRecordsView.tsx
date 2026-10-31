import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2, 
  BookOpen, 
  Sparkles,
  Trash2
} from 'lucide-react';
import { ExtendedCoachingStudent, AcademicCourseRecord } from './types';

interface AcademicRecordsViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

export const AcademicRecordsView: React.FC<AcademicRecordsViewProps> = ({
  students = [],
  selectedStudentId,
  onSelectStudent,
  onUpdateStudent
}) => {
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  const currentStudent = selectedStudentId 
    ? safeStudents.find(s => s.id === selectedStudentId) 
    : activeStudents[0];

  const [isModalOpen, setIsModalOpen] = useState(false);

  // New course record form
  const [subject, setSubject] = useState('Matematik');
  const [currentLevel, setCurrentLevel] = useState('Net: 14 / 20');
  const [targetLevel, setTargetLevel] = useState('Net: 18+ / 20');
  const [lastExamScore, setLastExamScore] = useState(85);
  const [previousExamScore, setPreviousExamScore] = useState(75);
  const [missingTopicsText, setMissingTopicsText] = useState('');
  const [coachComment, setCoachComment] = useState('');

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  const records = currentStudent.academicRecords || [];

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;

    const topics = missingTopicsText
      .split('\n')
      .map(t => t.trim())
      .filter(Boolean);

    const newRec: AcademicCourseRecord = {
      id: `acad-${Date.now()}`,
      studentId: currentStudent.id,
      subject: subject.trim(),
      currentLevel: currentLevel.trim(),
      targetLevel: targetLevel.trim(),
      lastExamScore,
      previousExamScore,
      scoreChange: lastExamScore - previousExamScore,
      missingTopics: topics,
      coachComment: coachComment.trim(),
      updatedAt: new Date().toISOString().split('T')[0]
    };

    onUpdateStudent({
      ...currentStudent,
      academicRecords: [...records, newRec],
      updatedAt: new Date().toISOString()
    });

    setIsModalOpen(false);
    setMissingTopicsText('');
    setCoachComment('');
  };

  const handleDeleteRecord = (recId: string) => {
    const updated = records.filter(r => r.id !== recId);
    onUpdateStudent({
      ...currentStudent,
      academicRecords: updated,
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <div id="academic-records-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <GraduationCap className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Akademik Takip & Konu Eksikleri Haritası
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin ders bazındaki mevcut seviyesini, sınav puanı değişimini ve kapatılması gereken konu eksiklerini yönetin.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={currentStudent.id}
            onChange={(e) => onSelectStudent(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
          >
            {activeStudents.map(s => (
              <option key={s.id} value={s.id}>
                {s.studentName} ({s.studentGrade})
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Ders Takibi Ekle</span>
          </button>
        </div>
      </div>

      {/* Course Cards Grid */}
      {records.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {records.map((rec) => {
            const hasScoreChange = rec.scoreChange !== undefined;
            const isPositive = (rec.scoreChange || 0) >= 0;

            return (
              <div
                key={rec.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-200 transition-all p-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  
                  {/* Subject Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center font-black text-xs">
                        {rec.subject.slice(0, 2).toUpperCase()}
                      </div>
                      <h3 className="text-base font-black text-slate-900">
                        {rec.subject}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleDeleteRecord(rec.id)}
                      className="text-slate-300 hover:text-red-500 p-1 transition-colors"
                      title="Dersi Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Level & Target Box */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-semibold">Mevcut Seviye:</span>
                      <span className="font-extrabold text-slate-800">{rec.currentLevel}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-semibold">Hedeflenen Seviye:</span>
                      <span className="font-black text-orange-600">{rec.targetLevel}</span>
                    </div>
                  </div>

                  {/* Exam Score Comparison */}
                  <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100 text-xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-orange-800 block uppercase">Son Sınav Notu</span>
                      <span className="text-lg font-black text-slate-900">{rec.lastExamScore} / 100</span>
                    </div>

                    {hasScoreChange && (
                      <div className={`flex items-center gap-1 font-extrabold text-xs px-2.5 py-1 rounded-lg ${
                        isPositive ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        <span>{isPositive ? `+${rec.scoreChange}` : rec.scoreChange} Puan</span>
                      </div>
                    )}
                  </div>

                  {/* Missing Topics List */}
                  <div className="space-y-1.5 text-xs">
                    <span className="font-extrabold text-slate-600 text-[11px] block">
                      Kapatılacak Konu Eksikleri ({rec.missingTopics.length})
                    </span>
                    {rec.missingTopics.length > 0 ? (
                      <ul className="space-y-1">
                        {rec.missingTopics.map((topic, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-slate-700 font-medium bg-slate-50 px-2 py-1 rounded-md text-[11px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0"></span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-400 italic text-[11px]">Kritik konu eksiği bulunmuyor.</p>
                    )}
                  </div>

                  {/* Coach Observation */}
                  {rec.coachComment && (
                    <div className="pt-2 border-t border-slate-100 text-xs">
                      <span className="text-[10px] font-bold text-slate-400 block">Koç Stratejisi:</span>
                      <p className="text-slate-600 italic mt-0.5">{rec.coachComment}</p>
                    </div>
                  )}

                </div>

                <div className="pt-3 border-t border-slate-100 mt-3 text-[10px] text-slate-400 text-right">
                  Son Güncelleme: {rec.updatedAt}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-3">
          <GraduationCap className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-black text-slate-800">
            Kayıtlı ders takibi bulunmuyor.
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Matematik, Fen, Türkçe gibi dersleri ekleyerek net durumunu ve konu eksiklerini düzenli kaydedin.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-black hover:bg-orange-700 cursor-pointer"
          >
            + İlk Dersi Ekle
          </button>
        </div>
      )}

      {/* Add Course Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900">Yeni Ders Akademik Takibi Ekle</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleAddRecord} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Ders Adı *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Matematik, Fizik, Türkçe"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Mevcut Seviye</label>
                  <input
                    type="text"
                    placeholder="Örn: Net: 14 / 20"
                    value={currentLevel}
                    onChange={(e) => setCurrentLevel(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Hedef Seviye</label>
                  <input
                    type="text"
                    placeholder="Örn: Net: 18+ / 20"
                    value={targetLevel}
                    onChange={(e) => setTargetLevel(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Son Sınav Notu</label>
                  <input
                    type="number"
                    value={lastExamScore}
                    onChange={(e) => setLastExamScore(parseInt(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Önceki Not</label>
                  <input
                    type="number"
                    value={previousExamScore}
                    onChange={(e) => setPreviousExamScore(parseInt(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Konu Eksikleri (Her satıra bir konu)</label>
                <textarea
                  rows={3}
                  placeholder="Üslü İfadelerde EBOB-EKOK Problemleri&#10;Kareköklü Sayılarda Tahmin"
                  value={missingTopicsText}
                  onChange={(e) => setMissingTopicsText(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Koçluk Stratejisi / Notu</label>
                <textarea
                  rows={2}
                  placeholder="Turlama taktiği ve haftalık 50 soru çözümü..."
                  value={coachComment}
                  onChange={(e) => setCoachComment(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-600 text-white rounded-xl font-black hover:bg-orange-700 cursor-pointer"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
