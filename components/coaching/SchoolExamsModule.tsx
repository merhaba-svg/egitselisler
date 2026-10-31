import React, { useState } from 'react';
import { Student, StudentSchoolExam } from '../../types';
import { 
  GraduationCap, Plus, Calendar, Trash2, Edit3, 
  X, CheckCircle2, TrendingUp, BarChart2, Award
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const SchoolExamsModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const exams = student.schoolExams || [];
  const [selectedTerm, setSelectedTerm] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<StudentSchoolExam | null>(null);

  const [formData, setFormData] = useState<Partial<StudentSchoolExam>>({
    subject: 'Matematik',
    examType: 'Yazılı',
    examName: '',
    date: new Date().toISOString().split('T')[0],
    score: 85,
    maxScore: 100,
    classAverage: 65,
    term: '1. Dönem 1. Yazılı',
    note: ''
  });

  const terms = ['Tümü', '1. Dönem 1. Yazılı', '1. Dönem 2. Yazılı', '2. Dönem 1. Yazılı', '2. Dönem 2. Yazılı', 'Diğer'];

  // GPA calculation
  const totalScoreSum = exams.reduce((acc, e) => acc + (e.score || 0), 0);
  const averageScore = exams.length > 0 ? Number((totalScoreSum / exams.length).toFixed(1)) : 0;

  const handleOpenAddModal = () => {
    setEditingExam(null);
    setFormData({
      subject: 'Matematik',
      examType: 'Yazılı',
      examName: '',
      date: new Date().toISOString().split('T')[0],
      score: 85,
      maxScore: 100,
      classAverage: 65,
      term: '1. Dönem 1. Yazılı',
      note: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (exam: StudentSchoolExam) => {
    setEditingExam(exam);
    setFormData({ ...exam });
    setIsModalOpen(true);
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.examName) return;

    let updatedList: StudentSchoolExam[];

    if (editingExam) {
      updatedList = exams.map(ex => ex.id === editingExam.id ? { ...ex, ...formData } as StudentSchoolExam : ex);
    } else {
      const newExam: StudentSchoolExam = {
        id: `se-${Date.now()}`,
        studentId: student.id,
        subject: formData.subject || 'Matematik',
        examType: formData.examType as any || 'Yazılı',
        examName: formData.examName || '',
        date: formData.date || new Date().toISOString().split('T')[0],
        score: Number(formData.score) || 0,
        maxScore: Number(formData.maxScore) || 100,
        classAverage: Number(formData.classAverage) || undefined,
        term: formData.term as any || '1. Dönem 1. Yazılı',
        note: formData.note || ''
      };
      updatedList = [newExam, ...exams];
    }

    onUpdateStudent({
      ...student,
      schoolExams: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeleteExam = (id: string) => {
    if (confirm('Bu okul sınav kaydını silmek istediğinize emin misiniz?')) {
      const updatedList = exams.filter(e => e.id !== id);
      onUpdateStudent({
        ...student,
        schoolExams: updatedList
      });
    }
  };

  const filteredExams = selectedTerm === 'all'
    ? exams
    : exams.filter(e => e.term === selectedTerm);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-brand-orange" />
            Okul Sınavları & Not Dökümü
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin yazılı sınavları, sözlüler, projeler ve sınıf ortalaması karşılaştırmaları
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Okul Sınavı Ekle
        </button>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Genel Not Ortalaması (GPA)</span>
          <p className="text-3xl font-black text-brand-purple">{averageScore} / 100</p>
          <span className="text-[11px] text-emerald-600 font-bold">
            {averageScore >= 85 ? 'Takdir Belgesi Seviyesi' : averageScore >= 70 ? 'Teşekkür Seviyesi' : 'Gelişim Gerekli'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Girilen Sınav / Proje</span>
          <p className="text-3xl font-black text-brand-orange">{exams.length} Not</p>
          <span className="text-[11px] text-slate-500 font-medium">Tüm dersler dahil</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">En Yüksek Not</span>
          <p className="text-3xl font-black text-emerald-600">
            {exams.length > 0 ? Math.max(...exams.map(e => e.score)) : 0}
          </p>
          <span className="text-[11px] text-slate-500 font-bold">Başarı Zirvesi</span>
        </div>
      </div>

      {/* 3. Term Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {terms.map(t => {
          const val = t === 'Tümü' ? 'all' : t;
          return (
            <button
              key={t}
              onClick={() => setSelectedTerm(val)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedTerm === val
                  ? 'bg-brand-purple text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-purple-50 border border-slate-100'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* 4. Exams Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExams.length > 0 ? (
          filteredExams.map(exam => (
            <div 
              key={exam.id}
              className="bg-white rounded-3xl p-6 shadow-md border border-purple-50 space-y-3 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 bg-brand-purple/10 text-brand-purple rounded-md">
                      {exam.subject}
                    </span>
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-md">
                      {exam.examType}
                    </span>
                    <span className="text-[10px] font-bold text-brand-orange bg-orange-50 px-2 py-0.5 rounded-md">
                      {exam.term}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-1">
                    {exam.examName}
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-2xl font-black text-brand-purple">{exam.score}</span>
                  <span className="text-xs text-slate-400 font-bold"> / {exam.maxScore}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-medium border-t border-slate-100">
                <div className="flex items-center gap-1 text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Tarih: {exam.date}</span>
                </div>
                {exam.classAverage && (
                  <div className="text-right text-slate-600 font-bold">
                    Sınıf Ortalaması: <span className="text-brand-orange">{exam.classAverage}</span>
                  </div>
                )}
              </div>

              {exam.note && (
                <p className="text-xs text-slate-600 font-medium bg-slate-50 p-2.5 rounded-xl">
                  {exam.note}
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button 
                  onClick={() => handleOpenEditModal(exam)}
                  className="p-1.5 text-slate-400 hover:text-brand-purple rounded-lg"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDeleteExam(exam.id)}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-2 bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Okul Sınavı Bulunamadı</h4>
            <p className="text-xs text-slate-400">Bu döneme ait kayıtlı okul sınavı bulunmuyor.</p>
          </div>
        )}
      </div>

      {/* 5. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-brand-orange" />
                {editingExam ? 'Okul Sınavını Düzenle' : 'Yeni Okul Sınavı Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveExam} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Ders *</label>
                  <input 
                    type="text"
                    placeholder="Örn: Matematik"
                    value={formData.subject || ''}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınav Türü</label>
                  <select 
                    value={formData.examType}
                    onChange={(e) => setFormData({ ...formData, examType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Yazılı">Yazılı</option>
                    <option value="Quiz">Quiz</option>
                    <option value="Sözlü">Sözlü</option>
                    <option value="Proje">Proje</option>
                    <option value="Performans">Performans</option>
                    <option value="Ödev">Ödev</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınav / Proje Adı *</label>
                <input 
                  type="text"
                  placeholder="Örn: 1. Dönem 1. Ortak Yazılı Sınavı"
                  value={formData.examName || ''}
                  onChange={(e) => setFormData({ ...formData, examName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Alınan Puan</label>
                  <input 
                    type="number"
                    value={formData.score || 0}
                    onChange={(e) => setFormData({ ...formData, score: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Maksimum Puan</label>
                  <input 
                    type="number"
                    value={formData.maxScore || 100}
                    onChange={(e) => setFormData({ ...formData, maxScore: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınıf Ortalaması</label>
                  <input 
                    type="number"
                    placeholder="Örn: 68"
                    value={formData.classAverage || ''}
                    onChange={(e) => setFormData({ ...formData, classAverage: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Dönem</label>
                  <select 
                    value={formData.term}
                    onChange={(e) => setFormData({ ...formData, term: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    {terms.filter(t => t !== 'Tümü').map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tarih</label>
                  <input 
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Sınav Notu & Değerlendirme</label>
                <textarea 
                  rows={2}
                  placeholder="Başarılı olunan konular, kaybedilen puanların sebepleri..."
                  value={formData.note || ''}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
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
