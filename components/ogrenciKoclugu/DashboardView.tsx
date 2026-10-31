import React from 'react';
import { 
  Users, 
  CalendarCheck, 
  CheckSquare, 
  BarChart3, 
  AlertTriangle, 
  Clock, 
  ArrowUpRight, 
  UserCheck, 
  FileText, 
  Calendar,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Target
} from 'lucide-react';
import { ExtendedCoachingStudent } from './types';

interface DashboardViewProps {
  students?: ExtendedCoachingStudent[];
  onSelectStudent: (id: string) => void;
  onOpenNewStudentModal: () => void;
  onNavigateToTab?: (tab: any) => void;
  onSelectTab?: (tab: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  students = [],
  onSelectStudent,
  onOpenNewStudentModal,
  onNavigateToTab,
  onSelectTab
}) => {
  const navigate = onNavigateToTab || onSelectTab || (() => {});
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  
  // Aggregated Stats
  const totalStudents = activeStudents.length;
  
  const allSessions = activeStudents.flatMap(s => s.detailedSessions || []);
  const allTasks = activeStudents.flatMap(s => s.detailedTasks || []);
  const pendingTasks = allTasks.filter(t => t.status !== 'Tamamlandı');
  
  const allExams = activeStudents.flatMap(s => s.detailedExams || []);
  const averageTotalNet = allExams.length > 0 
    ? Math.round((allExams.reduce((acc, ex) => acc + (ex.totalNet || 0), 0) / allExams.length) * 10) / 10 
    : 0;

  // Attention Needed Students:
  // e.g. no session in last 14 days, or tasks overdue, or selfAssessment marked hard
  const attentionStudents = activeStudents.filter(s => {
    const overdueTasks = (s.detailedTasks || []).filter(t => t.status !== 'Tamamlandı' && new Date(t.dueDate) < new Date());
    const needsSession = !s.lastSessionDate || (new Date().getTime() - new Date(s.lastSessionDate).getTime()) > (10 * 24 * 3600 * 1000);
    return overdueTasks.length > 0 || needsSession;
  });

  return (
    <div id="coaching-dashboard-view" className="space-y-6">
      
      {/* Welcome & Quick Action Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-700">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 text-[11px] font-bold">
              🎯 Canlı Koçluk Kokpiti
            </span>
            <span className="text-xs text-slate-400">
              {new Date().toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Öğrenci Koçluğu Yönetim Merkezi
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl font-normal leading-relaxed">
            Öğrencilerin öz disiplin, zaman yönetimi, deneme analizi ve 12 haftalık gelişim basamaklarını tek ekrandan yönetin.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
          <button
            onClick={() => navigate('gorusmeler')}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl text-xs font-bold text-slate-200 transition-all cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-orange-400" />
            <span>Görüşme Planla</span>
          </button>
          <button
            onClick={() => navigate('denemeler')}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl text-xs font-bold text-slate-200 transition-all cursor-pointer"
          >
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            <span>Deneme Girişi</span>
          </button>
          <button
            onClick={onOpenNewStudentModal}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-600 hover:bg-orange-500 rounded-xl text-xs font-black text-white shadow-lg shadow-orange-600/30 transition-all cursor-pointer"
          >
            <UserCheck className="w-4 h-4" />
            <span>Yeni Öğrenci Ekle</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Active Students */}
        <div 
          onClick={() => navigate('ogrenciler')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-400 group-hover:text-orange-600 flex items-center">
              Tümünü Gör <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500">Aktif Koçluk Alan Öğrenciler</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{totalStudents}</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> Düzenli Takipte
            </span>
          </div>
        </div>

        {/* Card 2: Total Sessions */}
        <div 
          onClick={() => navigate('gorusmeler')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-400 group-hover:text-blue-600 flex items-center">
              Görüşmeler <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500">Tamamlanan Koçluk Görüşmeleri</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{allSessions.length}</span>
            <span className="text-xs font-semibold text-slate-500">Oturum Kayıtlı</span>
          </div>
        </div>

        {/* Card 3: Pending Tasks */}
        <div 
          onClick={() => navigate('gorevler')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-105 transition-transform">
              <CheckSquare className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-400 group-hover:text-amber-600 flex items-center">
              Görevler <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500">Açık Görev & Hedefler</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{pendingTasks.length}</span>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
              Haftalık Takipte
            </span>
          </div>
        </div>

        {/* Card 4: Mock Exams & Net Avg */}
        <div 
          onClick={() => navigate('denemeler')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 group-hover:scale-105 transition-transform">
              <BarChart3 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-400 group-hover:text-purple-600 flex items-center">
              Denemeler <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500">Kayıtlı Deneme Sınavları</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{allExams.length}</span>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
              Ort. {averageTotalNet} Net
            </span>
          </div>
        </div>
      </div>

      {/* 2-Column Section: Attention Needed & Upcoming Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols): Attention Needed & Student Progress Cards */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Students Quick Progress Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-600" />
                <h3 className="text-sm font-black text-slate-900 tracking-tight">
                  Aktif Öğrenciler & Haftalık Odak Durumu
                </h3>
              </div>
              <button
                onClick={() => navigate('ogrenciler')}
                className="text-xs font-bold text-orange-600 hover:text-orange-800 transition-colors"
              >
                Tüm Detaylı Liste →
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {activeStudents.map((student) => {
                const completedSessionsCount = (student.detailedSessions || []).length;
                const activeGoalsCount = (student.detailedGoals || []).filter(g => g.status === 'Devam Ediyor').length;
                const activeTasksCount = (student.detailedTasks || []).filter(t => t.status !== 'Tamamlandı').length;

                return (
                  <div 
                    key={student.id}
                    onClick={() => onSelectStudent(student.id)}
                    className="p-4 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-100 to-slate-200 border border-slate-300 flex items-center justify-center font-black text-slate-700 text-sm shrink-0">
                        {student.studentName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-black text-slate-900 hover:text-orange-600 transition-colors">
                            {student.studentName}
                          </h4>
                          <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                            {student.studentGrade}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">
                          {student.studentSchool || 'Okul Belirtilmedi'} • Koç: {student.assignedCoach || 'Erdem Yuca'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
                      <div className="bg-orange-50 text-orange-800 border border-orange-200/60 px-2.5 py-1 rounded-lg">
                        <span className="font-semibold text-slate-500 mr-1">Öncelik:</span>
                        <span className="font-extrabold">{student.thisWeekPriority || student.coachInitialEvaluation?.priorityDevelopmentArea || 'Öz Disiplin'}</span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-600 font-semibold bg-slate-100 px-2.5 py-1 rounded-lg">
                        <span>{completedSessionsCount} Görüşme</span>
                        <span>•</span>
                        <span>{activeTasksCount} Görev</span>
                      </div>

                      <span className="text-slate-400 text-xs flex items-center font-bold text-orange-600">
                        Öğrenci Kartı <ChevronRight className="w-4 h-4 ml-0.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Attention & Action Alerts */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-black text-slate-900 tracking-tight">
                Öncelikli İlgi & Takip Bekleyen Konular
              </h3>
            </div>

            {attentionStudents.length > 0 ? (
              <div className="space-y-2.5">
                {attentionStudents.map((s) => (
                  <div 
                    key={s.id}
                    onClick={() => onSelectStudent(s.id)}
                    className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between text-xs cursor-pointer hover:bg-amber-100/70 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                      <div>
                        <span className="font-bold text-slate-900">{s.studentName}</span>
                        <span className="text-slate-500 mx-1.5">•</span>
                        <span className="text-amber-900 font-medium">
                          Görüşme veya görev takibi zamanı geldi. Öncelik: {s.thisWeekPriority || 'Haftalık Kontrol'}
                        </span>
                      </div>
                    </div>
                    <span className="font-extrabold text-amber-800 text-[11px] underline">
                      İncele →
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-500 py-3 text-center bg-slate-50 rounded-xl">
                Tüm öğrencilerin haftalık planları ve görüşmeleri güncel durumda.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: 12-Week Program Overview & Quick Tools */}
        <div className="space-y-6">
          
          {/* 12-Week Coaching Flow Mini Progress */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-orange-600" />
                <h3 className="text-sm font-black text-slate-900">
                  12 Haftalık Koçluk Programı
                </h3>
              </div>
              <span className="text-[11px] font-extrabold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
                Standart Müfredat
              </span>
            </div>

            <p className="text-xs text-slate-500 mb-3 leading-relaxed">
              Öğrenci koçluğu yalnızca sohbet değil; 12 haftalık yapılandırılmış bir öz disiplin ve farkındalık yolculuğudur.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-800 block">1. Dönem: Temel & Farkındalık</span>
                  <span className="text-[11px] text-slate-500">1-4. Haftalar (Profil, Öz Disiplin, Değerler)</span>
                </div>
                <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                  Aktif
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-800 block">2. Dönem: Zaman & Harekete Geçiş</span>
                  <span className="text-[11px] text-slate-500">5-8. Haftalar (Hedef, 168 Saat, Erteleme)</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-200 px-2 py-0.5 rounded-md">
                  Planlandı
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-800 block">3. Dönem: Sınav & Kendi Sistemi</span>
                  <span className="text-[11px] text-slate-500">9-12. Haftalar (Sınav Yönetimi, Rapor)</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-200 px-2 py-0.5 rounded-md">
                  Hazır
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate('gelisim_alanlari')}
              className="mt-4 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
            >
              12 Yetkinlik Alanını Gör →
            </button>
          </div>

          {/* Coaching Tools Quick Links */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-orange-600" />
              <h3 className="text-sm font-black text-slate-900">
                Sık Kullanılan Koçluk Formları
              </h3>
            </div>
            
            <div className="space-y-2 text-xs">
              <button
                onClick={() => navigate('formlar')}
                className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 hover:text-orange-800 border border-slate-200/60 transition-colors flex items-center justify-between group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-orange-800">168 Saatlik Zaman Analizi Şablonu</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600" />
              </button>
              <button
                onClick={() => navigate('formlar')}
                className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 hover:text-orange-800 border border-slate-200/60 transition-colors flex items-center justify-between group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-orange-800">8 Hata Türü Deneme Analizi</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600" />
              </button>
              <button
                onClick={() => navigate('formlar')}
                className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 hover:text-orange-800 border border-slate-200/60 transition-colors flex items-center justify-between group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-orange-800">5 Dakika Erteleme Kırıcı Protokol</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600" />
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
