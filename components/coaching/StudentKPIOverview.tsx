import React, { useState } from 'react';
import { Student } from '../../types';
import { calculateStudentKPIs } from '../../services/coachingDataService';
import { 
  CheckCircle2, Clock, TrendingUp, Target, Award, AlertCircle, 
  Calendar, BookOpen, UserCheck, MessageSquare, ArrowRight, 
  Flame, Sparkles, CheckSquare, FileText, ChevronRight, Save
} from 'lucide-react';

interface Props {
  student: Student;
  onNavigateTab: (tabId: string) => void;
  onUpdateStudent: (updated: Student) => void;
}

export const StudentKPIOverview: React.FC<Props> = ({ student, onNavigateTab, onUpdateStudent }) => {
  const kpis = calculateStudentKPIs(student);
  const [quickNote, setQuickNote] = useState(student.coachQuickNote || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveQuickNote = () => {
    const updated: Student = {
      ...student,
      coachQuickNote: quickNote
    };
    onUpdateStudent(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const upcomingHomeworks = (student.homeworks || [])
    .filter(h => h.status !== 'Tamamlandı' && h.status !== 'İptal')
    .slice(0, 3);

  const activeGoals = (student.studentGoals || [])
    .filter(g => g.status === 'Aktif')
    .slice(0, 3);

  const upcomingEvents = (student.calendarEvents || [])
    .filter(e => e.status !== 'Tamamlandı')
    .slice(0, 3);

  const latestSession = (student.coachingSessionsList && student.coachingSessionsList.length > 0)
    ? student.coachingSessionsList[student.coachingSessionsList.length - 1]
    : null;

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. TOP STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        {/* Homeworks Card */}
        <div 
          onClick={() => onNavigateTab('homeworks')}
          className="bg-white rounded-3xl p-6 shadow-xl border border-purple-50 hover:border-brand-purple/30 hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Ödev Tamamlama</span>
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-brand-purple flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-brand-purple italic tracking-tight">%{kpis.homeworkCompletionRate}</span>
            <span className="text-xs text-slate-400 font-bold">{kpis.completedHomeworks}/{kpis.totalHomeworks} Ödev</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-brand-purple to-purple-600 h-full rounded-full transition-all duration-500" 
              style={{ width: `${kpis.homeworkCompletionRate}%` }}
            />
          </div>
          {kpis.delayedHomeworks > 0 && (
            <p className="text-[11px] font-bold text-red-500 mt-2 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {kpis.delayedHomeworks} geciken ödev var
            </p>
          )}
        </div>

        {/* Study Hours Card */}
        <div 
          onClick={() => onNavigateTab('weeklyPlan')}
          className="bg-white rounded-3xl p-6 shadow-xl border border-purple-50 hover:border-brand-orange/30 hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Haftalık Çalışma</span>
            <div className="w-10 h-10 rounded-2xl bg-orange-50 text-brand-orange flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 italic tracking-tight">{kpis.totalStudyTimeString}</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-brand-orange to-amber-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${kpis.weeklyComplianceRate}%` }}
            />
          </div>
          <p className="text-[11px] font-bold text-slate-500 mt-2 flex items-center justify-between">
            <span>Uyum: %{kpis.weeklyComplianceRate}</span>
            <span className="text-brand-orange">{kpis.solvedQuestions} Soru Çözüldü</span>
          </p>
        </div>

        {/* Mock Exam Net Card */}
        <div 
          onClick={() => onNavigateTab('mockExams')}
          className="bg-white rounded-3xl p-6 shadow-xl border border-purple-50 hover:border-emerald-500/30 hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Son Deneme Neti</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-600 italic tracking-tight">{kpis.lastMockNet}</span>
            <span className="text-xs text-slate-400 font-bold">Net</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold">
            <span className={`px-2 py-0.5 rounded-full text-[11px] ${kpis.netChange >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
              {kpis.netChangeSign} Net
            </span>
            <span className="text-slate-400 text-[11px]">önceki denemeye göre</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium mt-1 truncate">
            {kpis.lastMock?.examName || 'Son Deneme'}
          </p>
        </div>

        {/* Active Goals Card */}
        <div 
          onClick={() => onNavigateTab('goals')}
          className="bg-white rounded-3xl p-6 shadow-xl border border-purple-50 hover:border-blue-500/30 hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Aktif Hedefler</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-blue-600 italic tracking-tight">{kpis.activeGoalsCount}</span>
            <span className="text-xs text-slate-400 font-bold">Hedef Takipte</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: '75%' }} />
          </div>
          <p className="text-[11px] font-bold text-slate-500 mt-2 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-brand-orange" />
            Yüksek öncelikli 2 hedef var
          </p>
        </div>

        {/* Portfolio Progress Card */}
        <div 
          onClick={() => onNavigateTab('portfolio')}
          className="bg-white rounded-3xl p-6 shadow-xl border border-purple-50 hover:border-brand-yellow/50 hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Portfolyo & Başvuru</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-600 italic tracking-tight">%{kpis.avgPortfolioProgress}</span>
            <span className="text-xs text-slate-400 font-bold">Hazır</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-400 to-brand-orange h-full rounded-full" 
              style={{ width: `${kpis.avgPortfolioProgress}%` }}
            />
          </div>
          <p className="text-[11px] font-bold text-slate-500 mt-2 truncate">
            IELTS & Niyet Mektubu aktif
          </p>
        </div>
      </div>

      {/* 2. WEEKLY PRIORITIES & COACH QUICK NOTE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Bu Haftanın Odak Noktası */}
        <div className="lg:col-span-7 bg-gradient-to-br from-purple-50 via-white to-orange-50/40 rounded-[2.5rem] p-8 shadow-xl border border-purple-100/80 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-purple text-white flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-brand-yellow" />
              </div>
              <div>
                <h3 className="text-lg font-black text-brand-purple uppercase italic tracking-tight">
                  Bu Haftanın Öncelikleri & Odak Noktası
                </h3>
                <p className="text-xs text-slate-500 font-medium">Koçluk stratejisi ve haftalık aksiyon planı</p>
              </div>
            </div>
            <button 
              onClick={() => onNavigateTab('coachingSessions')}
              className="text-xs font-black text-brand-purple hover:text-brand-orange transition-colors flex items-center gap-1 uppercase tracking-wider"
            >
              <span>Tüm Seanslar</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {latestSession ? (
            <div className="space-y-4 text-xs">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-brand-purple">
                  <span className="flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-brand-orange" />
                    Son Görüşme Kararları (Seans #{latestSession.sessionNo} - {latestSession.date})
                  </span>
                  <span className="text-slate-400 font-medium">{latestSession.durationMinutes} Dk ({latestSession.sessionType})</span>
                </div>
                <p className="text-slate-700 font-medium leading-relaxed bg-slate-50 p-3 rounded-xl">
                  {latestSession.decisions}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-purple-50 space-y-1">
                  <span className="text-[10px] font-black text-brand-orange uppercase tracking-wider block">Gelecek Hafta Hedefi</span>
                  <p className="text-slate-800 font-bold">{latestSession.nextWeekGoals}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-purple-50 space-y-1">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider block">Atanan Öncelikli Ödev</span>
                  <p className="text-slate-800 font-bold">{latestSession.assignedHomework}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500 italic">Henüz kaydedilmiş koçluk seansı bulunmuyor.</p>
          )}

          {/* Quick Coach Note Box */}
          <div className="bg-white/80 rounded-2xl p-5 border border-purple-100 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black text-brand-purple uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-brand-orange" />
                Hızlı Koç Notu & Hatırlatma
              </label>
              {isSaved && (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 animate-pulse">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Kaydedildi!
                </span>
              )}
            </div>
            <textarea 
              value={quickNote}
              onChange={(e) => setQuickNote(e.target.value)}
              rows={2}
              placeholder="Öğrenci hakkında bu haftalık hızlı koç notunu buraya yazın..."
              className="w-full text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-brand-purple transition-all resize-none"
            />
            <div className="flex justify-end">
              <button 
                onClick={handleSaveQuickNote}
                className="px-4 py-2 bg-brand-purple text-white text-xs font-bold rounded-xl hover:bg-brand-orange transition-all shadow-md flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                Notu Kaydet
              </button>
            </div>
          </div>
        </div>

        {/* Right: Upcoming Homeworks & Deadlines */}
        <div className="lg:col-span-5 bg-white rounded-[2.5rem] p-8 shadow-xl border border-purple-50 space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-brand-orange flex items-center justify-center shadow-md">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-brand-purple uppercase italic tracking-tight">
                    Yaklaşan Ödevler
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">Teslim bekleyen kritik ödevler</p>
                </div>
              </div>
              <button 
                onClick={() => onNavigateTab('homeworks')}
                className="text-xs font-black text-brand-orange hover:text-brand-purple transition-colors flex items-center gap-1 uppercase tracking-wider"
              >
                <span>Tümü</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {upcomingHomeworks.length > 0 ? (
                upcomingHomeworks.map(hw => (
                  <div 
                    key={hw.id}
                    onClick={() => onNavigateTab('homeworks')}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-brand-purple/20 bg-slate-50/60 hover:bg-purple-50/30 transition-all cursor-pointer space-y-2 group"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-brand-purple px-2 py-0.5 bg-purple-100/60 rounded-md">
                        {hw.subject}
                      </span>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        hw.status === 'Gecikti' ? 'bg-red-100 text-red-600' :
                        hw.status === 'Devam Ediyor' ? 'bg-blue-100 text-blue-600' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {hw.status}
                      </span>
                    </div>
                    <p className="font-bold text-slate-800 text-xs group-hover:text-brand-purple transition-colors">
                      {hw.title}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-brand-orange" />
                        Son: {hw.dueDate}
                      </span>
                      <span>%{hw.completionPercentage} Tamamlandı</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl">
                  Teslim bekleyen ödev bulunmuyor.
                </div>
              )}
            </div>
          </div>

          {/* Quick Action Button to Add Homework */}
          <button 
            onClick={() => onNavigateTab('homeworks')}
            className="w-full py-3 bg-slate-50 hover:bg-purple-50 text-brand-purple border-2 border-dashed border-purple-200 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all mt-4"
          >
            <CheckSquare className="w-4 h-4 text-brand-orange" />
            Ödev Ekle / Yönet
          </button>
        </div>
      </div>

      {/* 3. BOTTOM ROW: ACTIVE GOALS & UPCOMING DATES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Active Goals Tracker */}
        <div className="lg:col-span-6 bg-white rounded-[2.5rem] p-8 shadow-xl border border-purple-50 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-md">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-brand-purple uppercase italic tracking-tight">
                  Aktif Hedefler
                </h3>
                <p className="text-xs text-slate-400 font-medium">Öğrencinin takipteki başarı kriterleri</p>
              </div>
            </div>
            <button 
              onClick={() => onNavigateTab('goals')}
              className="text-xs font-black text-brand-purple hover:text-brand-orange transition-colors flex items-center gap-1 uppercase tracking-wider"
            >
              <span>Tüm Hedefler</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {activeGoals.map(goal => (
              <div key={goal.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 truncate max-w-[70%]">{goal.title}</span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                    {goal.goalType}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                  <span>Şu an: {goal.currentValue} {goal.unit}</span>
                  <span className="text-brand-orange">Hedef: {goal.targetValue} {goal.unit}</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${goal.progressPercentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events & Calendar Preview */}
        <div className="lg:col-span-6 bg-white rounded-[2.5rem] p-8 shadow-xl border border-purple-50 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-md">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-brand-purple uppercase italic tracking-tight">
                  Yaklaşan Takvim Etkinlikleri
                </h3>
                <p className="text-xs text-slate-400 font-medium">Sınavlar, seanslar ve teslim tarihleri</p>
              </div>
            </div>
            <button 
              onClick={() => onNavigateTab('calendar')}
              className="text-xs font-black text-emerald-600 hover:text-brand-purple transition-colors flex items-center gap-1 uppercase tracking-wider"
            >
              <span>Takvim Görünümü</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {upcomingEvents.map(event => (
              <div 
                key={event.id}
                onClick={() => onNavigateTab(event.linkTab || 'calendar')}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/40 border border-slate-100 hover:border-emerald-200 transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    {event.category}
                  </span>
                  <p className="text-xs font-bold text-slate-800">{event.title}</p>
                </div>
                <div className="text-right text-xs">
                  <p className="font-black text-brand-purple">{event.date}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{event.startTime || 'Tüm Gün'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
