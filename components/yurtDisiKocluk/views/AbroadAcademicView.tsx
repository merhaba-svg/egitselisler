import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  TrendingUp, 
  Trash2, 
  Edit3, 
  Save, 
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { CourseGradeTrackingItem, AcademicOverallTracking } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveCourseGrade, saveAcademicOverall } from '../storage';

interface AbroadAcademicViewProps {
  student: ExtendedCoachingStudent;
  courses: CourseGradeTrackingItem[];
  academicOverall?: AcademicOverallTracking;
  onUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

export const AbroadAcademicView: React.FC<AbroadAcademicViewProps> = ({
  student,
  courses = [],
  academicOverall,
  onUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const activeCourses = courses.filter(c => !c.deletedAt);

  const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<CourseGradeTrackingItem | null>(null);

  const [overallData, setOverallData] = useState<AcademicOverallTracking>(() => {
    return academicOverall || {
      id: `acad-${student.id}`,
      studentId: student.id,
      overallGPA: '88.5',
      termGPA: '91.2',
      strongestCourses: 'Matematik, İngilizce, Fizik',
      coursesNeedingImprovement: 'Kimya, Biyoloji',
      academicRisks: 'Kimya sınavı hazırlık süresi yetersiz kalabilir',
      coachNote: 'Öğrencinin sayısal ders ortalaması kabul profiliyle uyumlu, kimya desteği planlandı.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  const openNewCourse = () => {
    setEditingItem({
      id: `course-${Date.now()}`,
      studentId: student.id,
      courseName: '',
      currentGrade: 85,
      targetGrade: 95,
      strengthOrGrowth: 'Güçlü',
      actionPlanThisTerm: '',
      lastEvaluationDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsAddingOrEditing(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.courseName) {
      showToast('Lütfen ders adını girin.', 'error');
      return;
    }

    try {
      saveCourseGrade(editingItem);
      showToast('Ders takip kaydı kaydedildi!', 'success');
      setIsAddingOrEditing(false);
      setEditingItem(null);
      onUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt başarısız.', 'error');
    }
  };

  const handleDeleteCourse = (item: CourseGradeTrackingItem) => {
    onRequestDeleteConfirm(
      'Ders Kaydını Sil',
      item.courseName,
      () => {
        try {
          saveCourseGrade(item, true);
          showToast('Ders kaydı silindi.', 'success');
          onUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const handleSaveOverall = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      saveAcademicOverall(overallData);
      showToast('Genel akademik durum kaydedildi!', 'success');
      onUpdated();
    } catch (err) {
      showToast('Kayıt başarısız.', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              6. Adım: Akademik Gelişim Takibi
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Ders bazlı mevcut ve hedef notlar, dönemlik eylem planları ve genel GPA izleme.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewCourse}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Yeni Ders Ekle
        </button>
      </div>

      {/* Add / Edit Course Form */}
      {isAddingOrEditing && editingItem && (
        <form onSubmit={handleSaveCourse} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-base font-black text-slate-900">
              {editingItem.courseName ? `Ders Düzenle: ${editingItem.courseName}` : 'Yeni Ders Takibi Ekle'}
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ders Adı *</label>
              <input
                type="text"
                value={editingItem.courseName}
                onChange={(e) => setEditingItem({ ...editingItem, courseName: e.target.value })}
                placeholder="Örn: İleri Matematik, Fizik, İngilizce Edebiyat"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mevcut Not (100 üzerinden)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={editingItem.currentGrade}
                onChange={(e) => setEditingItem({ ...editingItem, currentGrade: Number(e.target.value) })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Not</label>
              <input
                type="number"
                min={0}
                max={100}
                value={editingItem.targetGrade}
                onChange={(e) => setEditingItem({ ...editingItem, targetGrade: Number(e.target.value) })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Durum</label>
              <select
                value={editingItem.strengthOrGrowth}
                onChange={(e) => setEditingItem({ ...editingItem, strengthOrGrowth: e.target.value as 'Güçlü' | 'Gelişime Açık' })}
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
              >
                <option value="Güçlü">Güçlü Ders</option>
                <option value="Gelişime Açık">Gelişime Açık</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Son Değerlendirme Tarihi</label>
              <input
                type="date"
                value={editingItem.lastEvaluationDate}
                onChange={(e) => setEditingItem({ ...editingItem, lastEvaluationDate: e.target.value })}
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">Bu Dönem Yapılacak Eylem Planı</label>
              <input
                type="text"
                value={editingItem.actionPlanThisTerm}
                onChange={(e) => setEditingItem({ ...editingItem, actionPlanThisTerm: e.target.value })}
                placeholder="Örn: Haftalık soru çözümü, özel etüt, deneme analizi..."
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
              <Save className="w-4 h-4" /> Dersi Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Courses List Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">
          Ders Bazlı Akademik Takip ({activeCourses.length})
        </h4>

        {activeCourses.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            Henüz ders takip kaydı eklenmedi. "Yeni Ders Ekle" butonu ile ekleyebilirsiniz.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                  <th className="pb-3 font-bold">Ders</th>
                  <th className="pb-3 font-bold">Mevcut Not</th>
                  <th className="pb-3 font-bold">Hedef Not</th>
                  <th className="pb-3 font-bold">Fark / Hedef</th>
                  <th className="pb-3 font-bold">Durum</th>
                  <th className="pb-3 font-bold">Bu Dönem Yapılacak</th>
                  <th className="pb-3 font-bold">Son Değerlendirme</th>
                  <th className="pb-3 font-bold text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeCourses.map(course => {
                  const diff = course.targetGrade - course.currentGrade;
                  return (
                    <tr key={course.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 font-bold text-slate-900">{course.courseName}</td>
                      <td className="py-3.5 font-black text-slate-700">{course.currentGrade}</td>
                      <td className="py-3.5 font-black text-blue-600">{course.targetGrade}</td>
                      <td className="py-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          diff <= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {diff <= 0 ? 'Hedefe Ulaşıldı' : `+${diff} Puan Gerek`}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          course.strengthOrGrowth === 'Güçlü'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {course.strengthOrGrowth}
                        </span>
                      </td>
                      <td className="py-3.5 text-slate-600 max-w-[200px] truncate">{course.actionPlanThisTerm || '—'}</td>
                      <td className="py-3.5 text-slate-400 whitespace-nowrap">{course.lastEvaluationDate || '—'}</td>
                      <td className="py-3.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => { setEditingItem(course); setIsAddingOrEditing(true); }}
                          className="p-1.5 text-slate-400 hover:text-blue-600 cursor-pointer mr-1"
                          title="Düzenle"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                          title="Sil"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* GENEL AKADEMİK DURUM FORMU AS REQUIRED BY PROMPT */}
      <form onSubmit={handleSaveOverall} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
            Genel Akademik Durum & Riskler
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Genel GPA / Ortalama
            </label>
            <input
              type="text"
              value={overallData.overallGPA}
              onChange={(e) => setOverallData({ ...overallData, overallGPA: e.target.value })}
              placeholder="Örn: 92.4 veya 3.85 / 4.0"
              className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Dönem Ortalaması
            </label>
            <input
              type="text"
              value={overallData.termGPA}
              onChange={(e) => setOverallData({ ...overallData, termGPA: e.target.value })}
              placeholder="Örn: 94.0"
              className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              En Güçlü Dersler
            </label>
            <input
              type="text"
              value={overallData.strongestCourses}
              onChange={(e) => setOverallData({ ...overallData, strongestCourses: e.target.value })}
              placeholder="Örn: Matematik, İngilizce, Bilgisayar Bilimi"
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Geliştirilmesi Gereken Dersler
            </label>
            <input
              type="text"
              value={overallData.coursesNeedingImprovement}
              onChange={(e) => setOverallData({ ...overallData, coursesNeedingImprovement: e.target.value })}
              placeholder="Örn: Kimya, Tarih"
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Akademik Riskler
            </label>
            <input
              type="text"
              value={overallData.academicRisks}
              onChange={(e) => setOverallData({ ...overallData, academicRisks: e.target.value })}
              placeholder="Örn: 11. sınıf sayısal ders yükü sebebiyle ek destek gerekebilir"
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Koç Notu
            </label>
            <textarea
              rows={2}
              value={overallData.coachNote}
              onChange={(e) => setOverallData({ ...overallData, coachNote: e.target.value })}
              placeholder="Öğrencinin okul başarısı ve yurt dışı transkript hedefine uygunluğu..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Genel Akademik Durumu Kaydet
          </button>
        </div>
      </form>

    </div>
  );
};
