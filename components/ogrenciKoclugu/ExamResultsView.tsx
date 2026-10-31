import React, { useState } from 'react';
import { 
  BarChart3, 
  Plus, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  Sparkles,
  PieChart,
  Trash2
} from 'lucide-react';
import { 
  ExtendedCoachingStudent, 
  DetailedExamRecord, 
  ExamCategoryType, 
  ExamErrorAnalysisItem, 
  ExamErrorReason 
} from './types';

interface ExamResultsViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

const ERROR_REASONS: ExamErrorReason[] = [
  'Bilgi Eksikliği',
  'Dikkat Hatası',
  'Soruyu Yanlış Okuma',
  'Süre Yetmedi',
  'İki Seçenek Arasında Kalma',
  'Kaygı / Panik',
  'İşlem Hatası',
  'Diğer'
];

export const ExamResultsView: React.FC<ExamResultsViewProps> = ({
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
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);

  // New exam form
  const [examType, setExamType] = useState<ExamCategoryType>('LGS');
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState(new Date().toISOString().split('T')[0]);
  const [turkishNet, setTurkishNet] = useState(18.0);
  const [mathNet, setMathNet] = useState(14.5);
  const [scienceNet, setScienceNet] = useState(17.0);
  const [socialNet, setSocialNet] = useState(10.0);
  const [otherNet, setOtherNet] = useState(19.0);
  const [score, setScore] = useState(450.0);
  const [rank, setRank] = useState('240 / 22.000');

  // Error Item Add form inside exam view
  const [errorSubject, setErrorSubject] = useState('Matematik');
  const [errorTopic, setErrorTopic] = useState('');
  const [errorQuestionNo, setErrorQuestionNo] = useState(1);
  const [errorReason, setErrorReason] = useState<ExamErrorReason>('Dikkat Hatası');
  const [errorNote, setErrorNote] = useState('');

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  const exams = currentStudent.detailedExams || [];
  const activeExam = exams.find(e => e.id === selectedExamId) || exams[0];

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examName.trim()) return;

    const totalNet = Math.round((turkishNet + mathNet + scienceNet + socialNet + otherNet) * 100) / 100;

    const newExam: DetailedExamRecord = {
      id: `ex-${Date.now()}`,
      studentId: currentStudent.id,
      examType,
      examName: examName.trim(),
      date: examDate,
      turkishNet,
      mathNet,
      scienceNet,
      socialNet,
      otherNet,
      totalNet,
      score,
      rank,
      errorAnalysis: []
    };

    onUpdateStudent({
      ...currentStudent,
      detailedExams: [newExam, ...exams],
      updatedAt: new Date().toISOString()
    });

    setIsModalOpen(false);
    setSelectedExamId(newExam.id);
    setExamName('');
  };

  const handleAddErrorItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeExam) return;

    const newError: ExamErrorAnalysisItem = {
      questionNo: errorQuestionNo,
      subject: errorSubject,
      topic: errorTopic.trim(),
      errorReason,
      note: errorNote.trim()
    };

    const updatedExams = exams.map(ex => {
      if (ex.id === activeExam.id) {
        return {
          ...ex,
          errorAnalysis: [...(ex.errorAnalysis || []), newError]
        };
      }
      return ex;
    });

    onUpdateStudent({
      ...currentStudent,
      detailedExams: updatedExams,
      updatedAt: new Date().toISOString()
    });

    setErrorTopic('');
    setErrorNote('');
    setErrorQuestionNo(prev => prev + 1);
  };

  const handleDeleteExam = (examId: string) => {
    const updated = exams.filter(e => e.id !== examId);
    onUpdateStudent({
      ...currentStudent,
      detailedExams: updated,
      updatedAt: new Date().toISOString()
    });
  };

  // Calculate 8 Error Types distribution for active exam
  const errorCounts: Record<string, number> = {};
  ERROR_REASONS.forEach(r => { errorCounts[r] = 0; });
  (activeExam?.errorAnalysis || []).forEach(err => {
    errorCounts[err.errorReason] = (errorCounts[err.errorReason] || 0) + 1;
  });

  return (
    <div id="exam-results-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Deneme Sınavları & 8 Hata Türü Analizi
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin net artışını izleyin, yanlış yapılan soruları psikolojik ve bilişsel hata türlerine göre teşhis edin.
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
            <span>Yeni Deneme Gir</span>
          </button>
        </div>
      </div>

      {exams.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Exams Selector List */}
          <div className="space-y-3">
            <span className="text-xs font-extrabold text-slate-600 uppercase tracking-wider block">
              Kayıtlı Denemeler ({exams.length})
            </span>

            {exams.map((ex) => {
              const isSelected = activeExam && activeExam.id === ex.id;
              return (
                <div
                  key={ex.id}
                  onClick={() => setSelectedExamId(ex.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 text-xs ${
                    isSelected 
                      ? 'bg-orange-50/80 border-orange-300 shadow-xs' 
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900 text-sm">
                        {ex.examName}
                      </span>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {ex.examType}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-slate-500 text-[11px] font-semibold">
                      <span>{ex.date}</span>
                      <span>•</span>
                      <span className="font-bold text-orange-700">Toplam: {ex.totalNet} Net</span>
                      {ex.score > 0 && <span>• Puan: {ex.score}</span>}
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteExam(ex.id);
                    }}
                    className="text-slate-300 hover:text-red-500 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column (2 Cols): Active Exam Detail & 8 Error Distribution */}
          <div className="lg:col-span-2 space-y-6">
            {activeExam && (
              <>
                {/* Active Exam Summary Card */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-base font-black text-slate-900">
                        {activeExam.examName}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        Tarih: {activeExam.date} • Sıralama: {activeExam.rank || 'Belirtilmedi'}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">Toplam Net</span>
                        <span className="text-2xl font-black text-orange-600">{activeExam.totalNet}</span>
                      </div>
                      {activeExam.score > 0 && (
                        <div className="text-right pl-3 border-l border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold block uppercase">Puan</span>
                          <span className="text-2xl font-black text-slate-900">{activeExam.score}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Subject Nets Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 font-bold block">Türkçe</span>
                      <span className="font-black text-slate-800 text-sm">{activeExam.turkishNet} Net</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 font-bold block">Matematik</span>
                      <span className="font-black text-slate-800 text-sm">{activeExam.mathNet} Net</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 font-bold block">Fen Bilimleri</span>
                      <span className="font-black text-slate-800 text-sm">{activeExam.scienceNet} Net</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 font-bold block">Sosyal</span>
                      <span className="font-black text-slate-800 text-sm">{activeExam.socialNet} Net</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
                      <span className="text-[10px] text-slate-400 font-bold block">Diğer (İng/Din)</span>
                      <span className="font-black text-slate-800 text-sm">{activeExam.otherNet || 0} Net</span>
                    </div>
                  </div>

                </div>

                {/* 8 Error Categories Breakdown Card */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-black text-slate-900">
                        8 Hata Türü Analizi & Yanlış Dağılımı
                      </h4>
                      <p className="text-xs text-slate-500">
                        Hatanın sebebi bilgi eksikliği mi yoksa dikkat ve süre mi?
                      </p>
                    </div>
                    <span className="text-xs font-black text-orange-600 bg-orange-50 px-2.5 py-1 rounded-xl">
                      Toplam {(activeExam.errorAnalysis || []).length} Hata Teşhisi
                    </span>
                  </div>

                  {/* 8 Pills Grid with error counts */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    {ERROR_REASONS.map((reason) => {
                      const count = errorCounts[reason] || 0;
                      return (
                        <div 
                          key={reason}
                          className={`p-2.5 rounded-xl border transition-all ${
                            count > 0 
                              ? 'bg-orange-50/70 border-orange-200 text-orange-950 font-bold' 
                              : 'bg-slate-50/60 border-slate-100 text-slate-400 font-medium'
                          }`}
                        >
                          <span className="text-[11px] block">{reason}</span>
                          <span className={`text-base font-black ${count > 0 ? 'text-orange-700' : 'text-slate-300'}`}>
                            {count} Hata
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Detailed Errors Table */}
                  {(activeExam.errorAnalysis || []).length > 0 && (
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-700 block mb-2">
                        Teşhis Edilen Sorular:
                      </span>
                      <div className="space-y-2 text-xs">
                        {activeExam.errorAnalysis.map((err, i) => (
                          <div key={i} className="p-2.5 bg-slate-50 rounded-xl flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded-lg bg-orange-100 text-orange-800 font-black text-[11px] flex items-center justify-center">
                                #{err.questionNo}
                              </span>
                              <span className="font-bold text-slate-800">{err.subject}</span>
                              {err.topic && <span className="text-slate-500 font-medium">({err.topic})</span>}
                              {err.note && <span className="text-slate-600 italic">- {err.note}</span>}
                            </div>
                            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-white border border-slate-200 text-orange-800">
                              {err.errorReason}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add New Error Item Form */}
                  <form onSubmit={handleAddErrorItem} className="pt-3 border-t border-slate-100 space-y-3 text-xs">
                    <span className="font-extrabold text-slate-800 block text-xs">
                      + Soru Hata Analizi Ekle:
                    </span>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Soru No</label>
                        <input
                          type="number"
                          value={errorQuestionNo}
                          onChange={(e) => setErrorQuestionNo(parseInt(e.target.value) || 1)}
                          className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Ders</label>
                        <input
                          type="text"
                          value={errorSubject}
                          onChange={(e) => setErrorSubject(e.target.value)}
                          className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Konu</label>
                        <input
                          type="text"
                          placeholder="Örn: Çarpanlar"
                          value={errorTopic}
                          onChange={(e) => setErrorTopic(e.target.value)}
                          className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-medium"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Hata Nedeni</label>
                        <select
                          value={errorReason}
                          onChange={(e) => setErrorReason(e.target.value as any)}
                          className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                        >
                          {ERROR_REASONS.map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Özel hata notu (Örn: Sorunun altını çizmediği için olumsuz kökü kaçırdı)"
                        value={errorNote}
                        onChange={(e) => setErrorNote(e.target.value)}
                        className="flex-1 p-2 bg-slate-50 border border-slate-300 rounded-xl"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-slate-900 hover:bg-orange-600 text-white rounded-xl font-bold transition-colors cursor-pointer shrink-0"
                      >
                        Hatayı Kaydet
                      </button>
                    </div>
                  </form>

                </div>
              </>
            )}
          </div>

        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-3">
          <BarChart3 className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-black text-slate-800">
            Kayıtlı deneme sınavı bulunmuyor.
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Öğrencinin girdiği ilk LGS veya YKS denemesini kaydederek 8 hata türü analizini başlatabilirsiniz.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-black hover:bg-orange-700 cursor-pointer"
          >
            + İlk Denemeyi Ekle
          </button>
        </div>
      )}

      {/* Add Exam Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900">Yeni Deneme Sınavı Girişi</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleAddExam} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sınav Türü</label>
                  <select
                    value={examType}
                    onChange={(e) => setExamType(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  >
                    <option value="LGS">LGS Denemesi</option>
                    <option value="TYT">YKS TYT Denemesi</option>
                    <option value="AYT">YKS AYT Denemesi</option>
                    <option value="Okul Denemesi">Okul Denemesi</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sınav Tarihi</label>
                  <input
                    type="date"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Deneme Adı / Yayın *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Kurumsal Türkiye Geneli LGS Denemesi 2"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              {/* Net Inputs */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Türkçe Net</label>
                  <input
                    type="number"
                    step="0.01"
                    value={turkishNet}
                    onChange={(e) => setTurkishNet(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Matematik Net</label>
                  <input
                    type="number"
                    step="0.01"
                    value={mathNet}
                    onChange={(e) => setMathNet(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Fen Net</label>
                  <input
                    type="number"
                    step="0.01"
                    value={scienceNet}
                    onChange={(e) => setScienceNet(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sosyal Net</label>
                  <input
                    type="number"
                    step="0.01"
                    value={socialNet}
                    onChange={(e) => setSocialNet(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Diğer (İng/Din) Net</label>
                  <input
                    type="number"
                    step="0.01"
                    value={otherNet}
                    onChange={(e) => setOtherNet(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Toplam Puan</label>
                  <input
                    type="number"
                    step="0.1"
                    value={score}
                    onChange={(e) => setScore(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sıralama (Genel)</label>
                  <input
                    type="text"
                    placeholder="Örn: 180 / 15.000"
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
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
                  Denemeyi Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
