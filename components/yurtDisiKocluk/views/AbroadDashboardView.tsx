import React from 'react';
import { 
  Users, 
  Clock, 
  GraduationCap, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  FileText,
  Award,
  ArrowRight,
  TrendingUp,
  Globe2
} from 'lucide-react';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { getAbroadStudentBundle } from '../storage';
import { AbroadSubMenu, AbroadStepKey } from '../types';

interface AbroadDashboardViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId?: string | null;
  onSelectStudent?: (studentId: string) => void;
  onNavigateSubMenu?: (submenu: AbroadSubMenu) => void;
  student?: ExtendedCoachingStudent;
  bundle?: any;
  onNavigateStep?: (stepKey: AbroadStepKey) => void;
}

export const AbroadDashboardView: React.FC<AbroadDashboardViewProps> = ({
  students = [],
  selectedStudentId,
  onSelectStudent,
  onNavigateSubMenu,
  student,
  bundle: propBundle,
  onNavigateStep
}) => {
  const effectiveStudents: ExtendedCoachingStudent[] = 
    (students && students.length > 0)
      ? students
      : (student?.id ? [student] : []);

  const activeStudents = (effectiveStudents || []).filter(s => s && s.id && !s.isArchived);

  const handleSubMenuNav = (submenu: AbroadSubMenu) => {
    if (onNavigateSubMenu) {
      onNavigateSubMenu(submenu);
    } else if (onNavigateStep) {
      // Map submenu to stepKey if possible
      const mapping: Record<string, AbroadStepKey> = {
        'baslangic_profili': 'initialProfile',
        'kendini_tanima': 'selfDiscovery',
        'meslek_kesfi': 'careerExploration',
        'bolum_karari': 'degreeDecision',
        'ulke_tercihleri': 'countryPreferences',
        'akademik_hazirlik': 'academicPreparation',
        'ingilizce_hazirlik': 'englishTracking',
        'profil_gelistirme': 'activityProfile',
        'universite_arastirma': 'universityResearch',
        'basvuru_belgeleri': 'applicationMaterials',
        'universite_basvurulari': 'finalUniversityList'
      };
      const mapped = mapping[submenu] || 'initialProfile';
      onNavigateStep(mapped);
    }
  };

  const handleStudentSelect = (id: string) => {
    if (onSelectStudent) {
      onSelectStudent(id);
    }
  };

  // Aggregated analytics across all students
  let count10 = 0;
  let count11 = 0;
  let count12 = 0;
  let waitingForDegree = 0;
  let approachingEnglishExam = 0;
  let approachingDeadlinesCount = 0;
  let missingDocumentsCount = 0;

  interface UpcomingTaskRow {
    studentId: string;
    studentName: string;
    task: string;
    dueDate: string;
    status: string;
  }

  interface UpcomingDeadlineRow {
    studentId: string;
    studentName: string;
    university: string;
    major: string;
    deadline: string;
    daysLeft: number;
  }

  const weeklyTasksList: UpcomingTaskRow[] = [];
  const deadlinesList: UpcomingDeadlineRow[] = [];

  const today = new Date();

  activeStudents.forEach(s => {
    const bundle = getAbroadStudentBundle(s.id);
    const grade = (s.studentGrade || bundle.profile?.grade || '').toLowerCase();
    
    if (grade.includes('10')) count10++;
    else if (grade.includes('11')) count11++;
    else if (grade.includes('12')) count12++;

    // Degree decision
    if (!bundle.degreeSummary?.primaryDegreeGoal && (!bundle.degreeDecisions || bundle.degreeDecisions.length === 0)) {
      waitingForDegree++;
    }

    // English exam approaching
    if (bundle.englishTracking?.plannedExamDate) {
      const examDate = new Date(bundle.englishTracking.plannedExamDate);
      const diffDays = Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
      if (diffDays >= 0 && diffDays <= 60) {
        approachingEnglishExam++;
      }
    }

    // Deadlines
    (bundle.applications || []).filter(a => !a.deletedAt).forEach(app => {
      if (app.deadline) {
        const dDate = new Date(app.deadline);
        const diff = Math.ceil((dDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
        if (diff >= 0 && diff <= 90) {
          approachingDeadlinesCount++;
          deadlinesList.push({
            studentId: s.id,
            studentName: s.studentName,
            university: app.universityName,
            major: app.degreeProgram,
            deadline: app.deadline,
            daysLeft: diff
          });
        }
      }
      if (!app.documentsCompleted && app.status === 'Hazırlanıyor') {
        missingDocumentsCount++;
      }
    });

    // Check application checklist
    if (bundle.applicationChecklist?.missingTopics) {
      missingDocumentsCount++;
    }

    // Tasks from sessions / roadmap
    (bundle.roadmap || []).filter(r => r.status === 'Devam Ediyor').slice(0, 2).forEach(r => {
      weeklyTasksList.push({
        studentId: s.id,
        studentName: s.studentName,
        task: `${r.phaseTitle}: ${r.title}`,
        dueDate: r.targetDate || 'Bu Hafta',
        status: r.status
      });
    });
  });

  // Sort deadlines by closest days left
  deadlinesList.sort((a, b) => a.daysLeft - b.daysLeft);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/20">
            <Globe2 className="w-3.5 h-3.5" />
            <span>10 - 12. Sınıf Yurt Dışı Üniversite Koçluğu Portalı</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Yurt Dışı Üniversite Hazırlık Yönetim Paneli
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Öğrencilerin kendini tanıma ve güçlü yön keşfinden; meslek, bölüm ve ülke kararına; akademik/dil takibinden kabul ve vize sürecine kadar tüm 17 aşamayı tek noktadan yönetin.
          </p>
        </div>
      </div>

      {/* 8 Primary Dashboard Metrics as specified in prompt */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Active */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-blue-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Toplam Aktif Öğrenci</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900">{activeStudents.length}</div>
          <span className="text-[11px] font-bold text-slate-400 mt-1 block">Yurt Dışı Aday Portföyü</span>
        </div>

        {/* 10. Sınıf */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-indigo-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">10. Sınıf Öğrencileri</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-indigo-700">{count10}</div>
          <span className="text-[11px] font-bold text-indigo-500 mt-1 block">Keşif & Profil Başlangıcı</span>
        </div>

        {/* 11. Sınıf */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-purple-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">11. Sınıf Öğrencileri</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-purple-700">{count11}</div>
          <span className="text-[11px] font-bold text-purple-500 mt-1 block">Sınav & Profil Güçlendirme</span>
        </div>

        {/* 12. Sınıf */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-rose-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">12. Sınıf Öğrencileri</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-rose-700">{count12}</div>
          <span className="text-[11px] font-bold text-rose-500 mt-1 block">Başvuru & Karar Dönemi</span>
        </div>

        {/* Bölüm Kararı Bekleyenler */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-amber-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Bölüm Kararı Bekleyenler</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-amber-600">{waitingForDegree}</div>
          <span className="text-[11px] font-bold text-slate-400 mt-1 block">Keşif aşamasında</span>
        </div>

        {/* İngilizce Sınavı Yaklaşanlar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-emerald-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">İngilizce Sınavı Yaklaşan</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-emerald-700">{approachingEnglishExam}</div>
          <span className="text-[11px] font-bold text-emerald-600 mt-1 block">Önümüzdeki 60 gün içinde</span>
        </div>

        {/* Başvuru Deadline Yaklaşanlar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-red-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Deadline Yaklaşan</span>
            <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-red-600">{approachingDeadlinesCount}</div>
          <span className="text-[11px] font-bold text-red-500 mt-1 block">Kritik son tarihler</span>
        </div>

        {/* Eksik Belgesi Olanlar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-orange-400 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Eksik Belgesi Olanlar</span>
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-orange-600">{missingDocumentsCount}</div>
          <span className="text-[11px] font-bold text-orange-500 mt-1 block">Takip ve tamamlama</span>
        </div>

      </div>

      {/* Two Essential Lower Sections required by prompt */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* BU HAFTA YAPILACAKLAR */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
                Bu Hafta Yapılacaklar
              </h3>
            </div>
            <button
              onClick={() => handleSubMenuNav('yol_haritasi')}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              Tüm Yol Haritası <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            {weeklyTasksList.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                Bu hafta için devam eden kritik görev bulunmuyor.
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                    <th className="pb-2.5 font-bold">Öğrenci</th>
                    <th className="pb-2.5 font-bold">Görev</th>
                    <th className="pb-2.5 font-bold">Son Tarih</th>
                    <th className="pb-2.5 font-bold text-right">Durum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {weeklyTasksList.slice(0, 6).map((item, idx) => (
                    <tr 
                      key={idx} 
                      className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                      onClick={() => handleStudentSelect(item.studentId)}
                    >
                      <td className="py-3 font-bold text-slate-900 whitespace-nowrap">
                        {item.studentName}
                      </td>
                      <td className="py-3 text-slate-600 max-w-[200px] truncate" title={item.task}>
                        {item.task}
                      </td>
                      <td className="py-3 text-slate-500 font-semibold whitespace-nowrap">
                        {item.dueDate}
                      </td>
                      <td className="py-3 text-right">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* YAKLAŞAN DEADLINE'LAR */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
                Yaklaşan Deadline'lar
              </h3>
            </div>
            <button
              onClick={() => handleSubMenuNav('universite_basvurulari')}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              Tüm Başvurular <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            {deadlinesList.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                Önümüzdeki 90 gün içinde acil başvuru son tarihi bulunmuyor.
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold">
                    <th className="pb-2.5 font-bold">Üniversite</th>
                    <th className="pb-2.5 font-bold">Öğrenci</th>
                    <th className="pb-2.5 font-bold">Bölüm</th>
                    <th className="pb-2.5 font-bold">Deadline</th>
                    <th className="pb-2.5 font-bold text-right">Kalan Gün</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {deadlinesList.slice(0, 6).map((dl, idx) => (
                    <tr 
                      key={idx} 
                      className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                      onClick={() => handleStudentSelect(dl.studentId)}
                    >
                      <td className="py-3 font-bold text-slate-900 whitespace-nowrap">
                        {dl.university}
                      </td>
                      <td className="py-3 text-slate-600 whitespace-nowrap">
                        {dl.studentName}
                      </td>
                      <td className="py-3 text-slate-500 max-w-[150px] truncate" title={dl.major}>
                        {dl.major}
                      </td>
                      <td className="py-3 font-bold text-slate-800 whitespace-nowrap">
                        {dl.deadline}
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          dl.daysLeft <= 15
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}>
                          {dl.daysLeft} gün
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
