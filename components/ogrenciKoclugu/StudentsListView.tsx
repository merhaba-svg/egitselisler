import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  UserPlus, 
  Phone, 
  Mail, 
  Calendar, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  GraduationCap, 
  FileText,
  Target,
  MoreVertical,
  LayoutGrid,
  Table as TableIcon,
  Trash2
} from 'lucide-react';
import { ExtendedCoachingStudent } from './types';

interface StudentsListViewProps {
  students?: ExtendedCoachingStudent[];
  onSelectStudent: (id: string) => void;
  onOpenNewStudentModal: () => void;
  onArchiveStudent?: (id: string) => void;
  onDeleteStudent?: (id: string) => void;
  onClearAllStudents?: () => void;
}

export const StudentsListView: React.FC<StudentsListViewProps> = ({
  students = [],
  onSelectStudent,
  onOpenNewStudentModal,
  onArchiveStudent = () => {},
  onDeleteStudent,
  onClearAllStudents
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);

  // Filter logic
  const filteredStudents = activeStudents.filter(s => {
    const matchesQuery = 
      s.studentName.toLowerCase().includes(filterQuery.toLowerCase()) ||
      s.studentSchool.toLowerCase().includes(filterQuery.toLowerCase()) ||
      s.parentName.toLowerCase().includes(filterQuery.toLowerCase()) ||
      (s.thisWeekPriority && s.thisWeekPriority.toLowerCase().includes(filterQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || s.programStatus === statusFilter;

    let matchesGrade = true;
    if (gradeFilter === 'LGS') {
      matchesGrade = s.studentGrade.includes('8') || s.studentGrade.includes('LGS');
    } else if (gradeFilter === 'YKS') {
      matchesGrade = s.studentGrade.includes('11') || s.studentGrade.includes('12') || s.studentGrade.includes('YKS') || s.studentGrade.includes('Mezun');
    } else if (gradeFilter === 'ORTAOKUL') {
      matchesGrade = s.studentGrade.includes('5') || s.studentGrade.includes('6') || s.studentGrade.includes('7');
    }

    return matchesQuery && matchesStatus && matchesGrade;
  });

  return (
    <div id="students-list-view" className="space-y-6">
      
      {/* Header Controls: Filters & Search */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Öğrenci adı, okul, veli veya öncelik ara..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          
          {/* Grade filter */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
            <button
              onClick={() => setGradeFilter('ALL')}
              className={`px-3 py-1 rounded-lg transition-all ${gradeFilter === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'}`}
            >
              Tümü ({activeStudents.length})
            </button>
            <button
              onClick={() => setGradeFilter('LGS')}
              className={`px-3 py-1 rounded-lg transition-all ${gradeFilter === 'LGS' ? 'bg-orange-500 text-white shadow-xs' : 'hover:text-slate-900'}`}
            >
              LGS
            </button>
            <button
              onClick={() => setGradeFilter('YKS')}
              className={`px-3 py-1 rounded-lg transition-all ${gradeFilter === 'YKS' ? 'bg-blue-600 text-white shadow-xs' : 'hover:text-slate-900'}`}
            >
              YKS
            </button>
            <button
              onClick={() => setGradeFilter('ORTAOKUL')}
              className={`px-3 py-1 rounded-lg transition-all ${gradeFilter === 'ORTAOKUL' ? 'bg-purple-600 text-white shadow-xs' : 'hover:text-slate-900'}`}
            >
              Ara Sınıf
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs text-slate-600">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'}`}
              title="Kart Görünümü"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'}`}
              title="Tablo Görünümü"
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Clear List / Wipe All Students Button */}
          {onClearAllStudents && safeStudents.length > 0 && (
            <button
              onClick={onClearAllStudents}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 rounded-xl text-xs font-black shadow-xs transition-all cursor-pointer"
              title="Aktif koçluk alan tüm öğrenci listesini ve bilgilerini sil"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Listeyi ve Bilgileri Temizle</span>
            </button>
          )}

          {/* New Student CTA */}
          <button
            onClick={onOpenNewStudentModal}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-xs transition-all cursor-pointer ml-auto md:ml-0"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Yeni Öğrenci</span>
          </button>
        </div>
      </div>

      {/* Empty State when no students match filter or when list is cleared */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-12 text-center max-w-xl mx-auto my-8">
          <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-2">Aktif Koçluk Alan Öğrenci Bulunmuyor</h3>
          <p className="text-sm text-slate-500 mb-6 leading-relaxed">
            {safeStudents.length === 0
              ? 'Aktif koçluk alan öğrenci listesi ve tüm bilgileri temizlendi. Yeni bir öğrenci kaydı oluşturmak için "Yeni Öğrenci" butonunu kullanabilirsiniz.'
              : 'Arama kriterlerinize veya seçili filtreye uygun öğrenci bulunamadı.'}
          </p>
          {safeStudents.length === 0 && (
            <button
              onClick={onOpenNewStudentModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-xl text-xs transition-colors shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              Yeni Öğrenci Kaydı Oluştur
            </button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStudents.map((student) => {
            const completedSessions = (student.detailedSessions || []).length;
            const activeGoals = (student.detailedGoals || []).filter(g => g.status === 'Devam Ediyor').length;
            const openTasks = (student.detailedTasks || []).filter(t => t.status !== 'Tamamlandı').length;
            const latestExam = (student.detailedExams || [])[0];

            return (
              <div
                key={student.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-300 hover:shadow-md transition-all p-5 flex flex-col justify-between group"
              >
                <div>
                  {/* Top row: Avatar & Status & Delete */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-base shadow-sm">
                        {student.studentName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-base font-black text-slate-900 group-hover:text-orange-600 transition-colors">
                          {student.studentName}
                        </h3>
                        <p className="text-xs font-semibold text-slate-500">
                          {student.studentGrade} • {student.studentSchool || 'Okul Belirtilmedi'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {student.programStatus || 'Aktif'}
                      </span>
                      {onDeleteStudent && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteStudent(student.id);
                          }}
                          className="p-1 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Öğrenciyi Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Priority & Focus Area */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-semibold text-[11px]">Öncelikli Gelişim:</span>
                      <span className="font-extrabold text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded-md text-[10px]">
                        {student.thisWeekPriority || student.coachInitialEvaluation?.priorityDevelopmentArea || 'Öz Disiplin'}
                      </span>
                    </div>
                    {student.thisWeekFocus && (
                      <div className="text-[11px] text-slate-600 line-clamp-1 font-medium">
                        🎯 <span className="font-semibold">{student.thisWeekFocus}</span>
                      </div>
                    )}
                  </div>

                  {/* Mini Stats Badges */}
                  <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-slate-100 text-center mb-4 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">Görüşme</span>
                      <span className="font-black text-slate-800">{completedSessions}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">Aktif Hedef</span>
                      <span className="font-black text-slate-800">{activeGoals}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">Açık Görev</span>
                      <span className="font-black text-slate-800">{openTasks}</span>
                    </div>
                  </div>

                  {/* Contact Preview */}
                  <div className="space-y-1 text-[11px] text-slate-500 mb-4">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{student.studentPhone || 'Telefon yok'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-600">Veli:</span>
                      <span>{student.parentName || 'Belirtilmedi'} ({student.parentPhone || '-'})</span>
                    </div>
                  </div>
                </div>

                {/* Card Action CTA */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectStudent(student.id)}
                    className="flex-1 py-2.5 bg-slate-900 hover:bg-orange-600 text-white rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Öğrenci Kartını Aç</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  {onDeleteStudent && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteStudent(student.id);
                      }}
                      className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 rounded-xl transition-colors cursor-pointer"
                      title="Öğrenciyi Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-black border-b border-slate-200">
              <tr>
                <th className="p-3.5">Öğrenci Adı</th>
                <th className="p-3.5">Sınıf & Okul</th>
                <th className="p-3.5">Öncelikli Gelişim Alanı</th>
                <th className="p-3.5">İletişim & Veli</th>
                <th className="p-3.5 text-center">Görüşme / Görev</th>
                <th className="p-3.5 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-3.5 font-bold text-slate-900">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center font-black text-xs">
                        {student.studentName.slice(0, 2).toUpperCase()}
                      </div>
                      <span>{student.studentName}</span>
                    </div>
                  </td>
                  <td className="p-3.5 text-slate-600 font-medium">
                    <div>{student.studentGrade}</div>
                    <div className="text-[11px] text-slate-400">{student.studentSchool}</div>
                  </td>
                  <td className="p-3.5">
                    <span className="font-extrabold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md text-[11px]">
                      {student.thisWeekPriority || student.coachInitialEvaluation?.priorityDevelopmentArea || 'Öz Disiplin'}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-500 text-[11px]">
                    <div>{student.studentPhone || '-'}</div>
                    <div className="font-medium text-slate-600">Veli: {student.parentName}</div>
                  </td>
                  <td className="p-3.5 text-center font-bold text-slate-700">
                    {(student.detailedSessions || []).length} Oturum / {(student.detailedTasks || []).length} Görev
                  </td>
                  <td className="p-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onSelectStudent(student.id)}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-orange-600 text-white rounded-lg text-xs font-black transition-colors"
                      >
                        Kartı Aç
                      </button>
                      {onDeleteStudent && (
                        <button
                          onClick={() => onDeleteStudent(student.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Öğrenciyi Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
