import React, { useState } from 'react';
import { Student, StudentMockExam, MockExamSubjectNet } from '../../types';
import { 
  Award, Plus, TrendingUp, Calendar, Trash2, Edit3, 
  X, ChevronRight, BarChart2, CheckCircle2, AlertCircle, ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, 
  Tooltip, CartesianGrid, Legend, AreaChart, Area 
} from 'recharts';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const MockExamsModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const exams = [...(student.mockExams || [])].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<StudentMockExam | null>(null);

  // Form State
  const defaultSubjectsTYT: MockExamSubjectNet[] = [
    { subject: 'Türkçe', questionCount: 40, correct: 30, wrong: 6, empty: 4, net: 28.5 },
    { subject: 'Sosyal Bilimler', questionCount: 20, correct: 14, wrong: 3, empty: 3, net: 13.25 },
    { subject: 'Temel Matematik', questionCount: 40, correct: 22, wrong: 4, empty: 14, net: 21.0 },
    { subject: 'Fen Bilimleri', questionCount: 20, correct: 11, wrong: 5, empty: 4, net: 9.75 }
  ];

  const [formData, setFormData] = useState<Partial<StudentMockExam>>({
    examName: '',
    examType: 'TYT',
    publisher: '',
    date: new Date().toISOString().split('T')[0],
    totalScore: 380,
    rank: 2500,
    totalParticipants: 70000,
    percentile: 3.5,
    generalNote: '',
    subjects: defaultSubjectsTYT
  });

  // Calculate Net
  const calculateTotalNet = (subjects: MockExamSubjectNet[]) => {
    return Number(subjects.reduce((acc, s) => acc + (s.net || 0), 0).toFixed(2));
  };

  const handleSubjectChange = (index: number, field: keyof MockExamSubjectNet, value: any) => {
    const currentSubs = [...(formData.subjects || [])];
    const item = { ...currentSubs[index], [field]: Number(value) || 0 };
    
    // Auto calc net: D - Y/4
    const correct = field === 'correct' ? Number(value) : item.correct;
    const wrong = field === 'wrong' ? Number(value) : item.wrong;
    const calcNet = Number((correct - (wrong / 4)).toFixed(2));
    item.net = Math.max(0, calcNet);
    item.empty = Math.max(0, (item.questionCount || 0) - (correct + wrong));

    currentSubs[index] = item;
    setFormData({
      ...formData,
      subjects: currentSubs,
      totalNet: calculateTotalNet(currentSubs)
    });
  };

  const handleOpenAddModal = () => {
    setEditingExam(null);
    setFormData({
      examName: '',
      examType: 'TYT',
      publisher: 'Bilgi Sarmal',
      date: new Date().toISOString().split('T')[0],
      totalScore: 385,
      rank: 2200,
      totalParticipants: 75000,
      percentile: 2.9,
      generalNote: '',
      subjects: defaultSubjectsTYT,
      totalNet: calculateTotalNet(defaultSubjectsTYT)
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (exam: StudentMockExam) => {
    setEditingExam(exam);
    setFormData({ ...exam });
    setIsModalOpen(true);
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.examName || !formData.date) return;

    const computedNet = calculateTotalNet(formData.subjects || []);
    let updatedList: StudentMockExam[];

    if (editingExam) {
      updatedList = exams.map(ex => ex.id === editingExam.id ? {
        ...ex,
        ...formData,
        totalNet: computedNet
      } as StudentMockExam : ex);
    } else {
      const newExam: StudentMockExam = {
        id: `me-${Date.now()}`,
        studentId: student.id,
        examName: formData.examName || 'Deneme Sınavı',
        examType: formData.examType as any || 'TYT',
        publisher: formData.publisher || 'Kurumsal Yayın',
        date: formData.date || new Date().toISOString().split('T')[0],
        totalScore: Number(formData.totalScore) || 0,
        rank: Number(formData.rank) || undefined,
        totalParticipants: Number(formData.totalParticipants) || undefined,
        percentile: Number(formData.percentile) || undefined,
        generalNote: formData.generalNote || '',
        totalNet: computedNet,
        subjects: formData.subjects || defaultSubjectsTYT
      };
      updatedList = [...exams, newExam];
    }

    onUpdateStudent({
      ...student,
      mockExams: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeleteExam = (id: string) => {
    if (confirm('Bu deneme sınavı kaydını silmek istediğinize emin misiniz?')) {
      const updatedList = exams.filter(e => e.id !== id);
      onUpdateStudent({
        ...student,
        mockExams: updatedList
      });
    }
  };

  // Chart data
  const chartData = exams.map((ex, idx) => ({
    name: ex.examName.length > 15 ? ex.examName.substring(0, 15) + '...' : ex.examName,
    date: ex.date,
    totalNet: ex.totalNet,
    puan: ex.totalScore,
    turkce: ex.subjects.find(s => s.subject.includes('Türk'))?.net || 0,
    mat: ex.subjects.find(s => s.subject.includes('Mat'))?.net || 0,
    fen: ex.subjects.find(s => s.subject.includes('Fen'))?.net || 0,
    sosyal: ex.subjects.find(s => s.subject.includes('Sos'))?.net || 0,
  }));

  const latestExam = exams.length > 0 ? exams[exams.length - 1] : null;
  const prevExam = exams.length > 1 ? exams[exams.length - 2] : null;
  const netDiff = latestExam && prevExam ? Number((latestExam.totalNet - prevExam.totalNet).toFixed(2)) : 0;

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-brand-orange" />
            Deneme Sınavları & Net Takibi
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin TYT/AYT/LGS deneme netleri, ders bazlı dağılımı ve gelişim grafiği
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Deneme Sınavı Ekle
        </button>
      </div>

      {/* 2. Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Son Deneme Neti</span>
          <p className="text-3xl font-black text-brand-purple">{latestExam?.totalNet || 0} Net</p>
          <span className="text-[11px] text-slate-500 font-bold">{latestExam?.examName || 'Kayıt Yok'}</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Net Değişimi</span>
          <p className={`text-3xl font-black ${netDiff >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            {netDiff >= 0 ? `+${netDiff}` : netDiff} Net
          </p>
          <span className="text-[11px] text-slate-500 font-medium">Bir önceki denemeye kıyasla</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Son Sınav Puanı</span>
          <p className="text-3xl font-black text-brand-orange">{latestExam?.totalScore || 0}</p>
          <span className="text-[11px] text-slate-500 font-bold">
            {latestExam?.percentile ? `%${latestExam.percentile} Yüzdelik Dilim` : 'Genel Puan'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Toplam Girilen Deneme</span>
          <p className="text-3xl font-black text-slate-800">{exams.length} Deneme</p>
          <span className="text-[11px] text-slate-500 font-medium">Analiz ve takipte</span>
        </div>
      </div>

      {/* 3. Recharts Net Progression Trend */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-purple-50 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-brand-orange" />
                Toplam Net Gelişim Eğrisi
              </h3>
              <p className="text-xs text-slate-400 font-medium">Zaman içindeki net artışı ve sınav performansı</p>
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4318FF" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#4318FF" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis domain={['dataMin - 5', 'dataMax + 5']} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1b4b', borderRadius: '1rem', border: 'none', color: '#fff', fontSize: '12px' }} 
                />
                <Area type="monotone" dataKey="totalNet" name="Toplam Net" stroke="#4318FF" strokeWidth={3} fillOpacity={1} fill="url(#colorNet)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 4. Detailed Exam Cards List */}
      <div className="space-y-4">
        {exams.length > 0 ? (
          exams.map((exam, idx) => (
            <div 
              key={exam.id}
              className="bg-white rounded-3xl p-6 shadow-md border border-purple-50 space-y-4 hover:shadow-lg transition-all"
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 bg-brand-purple text-white rounded-full">
                      {exam.examType}
                    </span>
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                      {exam.publisher}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {exam.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-1">
                    {exam.examName}
                  </h3>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-bold block">Toplam Net</span>
                    <span className="text-2xl font-black text-brand-purple">{exam.totalNet} Net</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-bold block">Puan / Sıra</span>
                    <span className="text-lg font-black text-brand-orange">
                      {exam.totalScore} Puan {exam.rank ? `(${exam.rank}.)` : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleOpenEditModal(exam)}
                      className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteExam(exam.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Subject Breakdown Net Table */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {exam.subjects.map(sub => (
                  <div key={sub.subject} className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1 text-xs">
                    <span className="font-bold text-slate-700 block truncate">{sub.subject}</span>
                    <div className="flex items-center justify-between font-medium text-[11px] text-slate-500">
                      <span>{sub.correct} D / {sub.wrong} Y / {sub.empty} B</span>
                      <span className="font-black text-brand-purple text-sm">{sub.net} Net</span>
                    </div>
                  </div>
                ))}
              </div>

              {exam.generalNote && (
                <div className="bg-purple-50/40 p-3 rounded-2xl text-xs text-slate-700 font-medium">
                  <span className="font-bold text-brand-purple">Koç Değerlendirmesi / Sınav Notu: </span>
                  {exam.generalNote}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <Award className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Deneme Sınavı Bulunamadı</h4>
            <p className="text-xs text-slate-400">Henüz kaydedilmiş deneme sınavı bulunmuyor.</p>
          </div>
        )}
      </div>

      {/* 5. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-orange" />
                {editingExam ? 'Deneme Sınavını Düzenle' : 'Yeni Deneme Sınavı Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveExam} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınav Türü</label>
                  <select 
                    value={formData.examType}
                    onChange={(e) => setFormData({ ...formData, examType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="TYT">TYT</option>
                    <option value="AYT">AYT</option>
                    <option value="LGS">LGS</option>
                    <option value="MSÜ">MSÜ</option>
                    <option value="Okul Denemesi">Okul Denemesi</option>
                    <option value="Dil">Dil (YDT)</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınav Adı *</label>
                  <input 
                    type="text"
                    placeholder="Örn: 3D TYT Simülasyon-2"
                    value={formData.examName || ''}
                    onChange={(e) => setFormData({ ...formData, examName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Yayın / Kurum</label>
                  <input 
                    type="text"
                    placeholder="Örn: Özdebir / 3D"
                    value={formData.publisher || ''}
                    onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınav Tarihi</label>
                  <input 
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Toplam Puan</label>
                  <input 
                    type="number"
                    step="0.01"
                    value={formData.totalScore || 0}
                    onChange={(e) => setFormData({ ...formData, totalScore: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Genel Sıralama</label>
                  <input 
                    type="number"
                    placeholder="Örn: 2400"
                    value={formData.rank || ''}
                    onChange={(e) => setFormData({ ...formData, rank: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Yüzdelik Dilim (%)</label>
                  <input 
                    type="number"
                    step="0.01"
                    placeholder="Örn: 3.4"
                    value={formData.percentile || ''}
                    onChange={(e) => setFormData({ ...formData, percentile: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              {/* Subject Breakdown Inputs */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-brand-purple">
                    Ders Bazlı Net Girişi (Otomatik Hesaplanır)
                  </span>
                  <span className="text-xs font-black text-emerald-600">
                    Toplam Net: {calculateTotalNet(formData.subjects || [])}
                  </span>
                </div>

                <div className="space-y-2">
                  {(formData.subjects || []).map((sub, idx) => (
                    <div key={idx} className="grid grid-cols-5 gap-2 items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="font-bold text-slate-800 truncate col-span-1">{sub.subject}</span>
                      <div>
                        <label className="text-[10px] text-slate-400 block">Doğru</label>
                        <input 
                          type="number" 
                          value={sub.correct}
                          onChange={(e) => handleSubjectChange(idx, 'correct', e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-center"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 block">Yanlış</label>
                        <input 
                          type="number" 
                          value={sub.wrong}
                          onChange={(e) => handleSubjectChange(idx, 'wrong', e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-center"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 block">Boş</label>
                        <input 
                          type="number" 
                          value={sub.empty}
                          disabled
                          className="w-full bg-slate-100 border border-slate-200 rounded-lg p-1.5 text-xs text-center text-slate-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-brand-purple font-bold block">Net</label>
                        <input 
                          type="number" 
                          value={sub.net}
                          disabled
                          className="w-full bg-purple-50 font-black border border-purple-200 rounded-lg p-1.5 text-xs text-center text-brand-purple"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınav & Koç Notu</label>
                <textarea 
                  rows={2}
                  placeholder="Deneme sonrası öğrencinin kaygı durumu, zaman yönetimi analizi..."
                  value={formData.generalNote || ''}
                  onChange={(e) => setFormData({ ...formData, generalNote: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold uppercase tracking-wider transition-all"
                >
                  Vazgeç
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-brand-purple hover:bg-brand-orange text-white rounded-xl font-black uppercase tracking-wider shadow-lg transition-all"
                >
                  {editingExam ? 'Değişiklikleri Kaydet' : 'Sınavı Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
