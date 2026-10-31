
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, Legend
} from 'recharts';
import EnneagramChart from '../components/EnneagramChart';
import { 
  Brain, Zap, Trophy, Target, CheckCircle2, AlertCircle, Compass, Sparkles, 
  User, Calendar, Search, LogOut, Bell, TrendingUp, Users, Activity,
  FileText, Download, ChevronRight, Clock, ShieldAlert, Briefcase, Award, Heart, Star,
  GraduationCap, Mail, Phone, Plus, Filter, MoreVertical, Send, LayoutDashboard, List, UserCheck, ShieldClose,
  Save, School, FolderGit2, BookOpen, Trash2
} from 'lucide-react';
import { Student, WeeklyTracking, AIAnalysis, IntroForm } from '../types';
import { enrichStudentWithCoachingData } from '../services/coachingDataService';
import { StudentDetailHeader } from '../components/coaching/StudentDetailHeader';
import { StudentKPIOverview } from '../components/coaching/StudentKPIOverview';
import { HomeworksModule } from '../components/coaching/HomeworksModule';
import { WeeklyPlanModule } from '../components/coaching/WeeklyPlanModule';
import { ScheduleModule } from '../components/coaching/ScheduleModule';
import { GoalsModule } from '../components/coaching/GoalsModule';
import { MockExamsModule } from '../components/coaching/MockExamsModule';
import { SchoolExamsModule } from '../components/coaching/SchoolExamsModule';
import { CoachingSessionsModule } from '../components/coaching/CoachingSessionsModule';
import { UniversityTargetsModule } from '../components/coaching/UniversityTargetsModule';
import { PortfolioModule } from '../components/coaching/PortfolioModule';
import { ParentReportsModule } from '../components/coaching/ParentReportsModule';
import { DocumentsModule } from '../components/coaching/DocumentsModule';
import { StudentProgramWorkspace } from '../components/bnoKoclukGelisim/components/StudentProgramWorkspace';

type CRMActiveTab = 
  | 'bno_kocluk_gelisim'
  | 'overview' 
  | 'homeworks' 
  | 'weekly_plan' 
  | 'schedule' 
  | 'goals' 
  | 'mock_exams' 
  | 'school_exams' 
  | 'coaching_sessions' 
  | 'university_targets' 
  | 'portfolio' 
  | 'parent_reports' 
  | 'documents' 
  | 'career' 
  | 'intro' 
  | 'meetings' 
  | 'weekly' 
  | 'ai' 
  | 'reports' 
  | 'info';

interface Meeting {
  id: number;
  sessionNo: number;
  date: string;
  type: 'Yüz Yüze' | 'Online';
  attendance: 'Katıldı' | 'Katılmadı';
  notes: string;
  homework: string;
  nextTarget: string;
}

const CRM: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<CRMActiveTab>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminInput, setAdminInput] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  
  // Coach Notes Edit State
  const [kocNotes, setKocNotes] = useState<Partial<IntroForm>>({});
  
  // Meeting Form
  const [meetingForm, setMeetingForm] = useState<Partial<Meeting>>({
    sessionNo: 1,
    type: 'Online',
    attendance: 'Katıldı',
    date: new Date().toISOString().split('T')[0]
  });

  // Load Data
  const loadData = () => {
    const rawData = localStorage.getItem('yuka_crm_students');
    let data: Student[] = [];
    try {
      const parsed = rawData ? JSON.parse(rawData) : [];
      data = Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Failed to parse students data", e);
      data = [];
    }
    setStudents(data);
  };

  useEffect(() => {
    loadData();
    const adminStatus = sessionStorage.getItem('yuka_admin');
    if (adminStatus === 'true') setIsAdmin(true);
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminInput.toUpperCase() === 'FERZAN') {
      setIsAdmin(true);
      setShowLogin(false);
      sessionStorage.setItem('yuka_admin', 'true');
    } else {
      alert('Hatalı admin adı!');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('yuka_admin');
    setSelectedStudent(null);
  };

  const updateStudentInList = (updatedStudent: Student) => {
    const updatedList = students.map(s => s.id === updatedStudent.id ? updatedStudent : s);
    localStorage.setItem('yuka_crm_students', JSON.stringify(updatedList));
    setStudents(updatedList);
    setSelectedStudent(updatedStudent);
  };

  const handleDeleteStudent = (studentId: string | number, studentName?: string) => {
    const confirmMsg = studentName 
      ? `"${studentName}" isimli öğrenciyi ve tüm koçluk/gelişim bilgilerini silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`
      : 'Bu öğrenciyi ve tüm kayıtlarını silmek istediğinize emin misiniz?';
    if (window.confirm(confirmMsg)) {
      const updated = students.filter(s => s.id.toString() !== studentId.toString());
      localStorage.setItem('yuka_crm_students', JSON.stringify(updated));
      setStudents(updated);
      if (selectedStudent && selectedStudent.id.toString() === studentId.toString()) {
        setSelectedStudent(null);
      }
      try {
        localStorage.removeItem(`bno_workspace_data_${studentId}`);
        localStorage.removeItem(`abroad_bundle_${studentId}`);
      } catch {}
      window.dispatchEvent(new Event('storage'));
    }
  };

  const handleClearAllStudents = () => {
    if (window.confirm("DİKKAT: Aktif koçluk alan TÜM öğrenci listesi ve ilişkili tüm bilgiler (oturumlar, ödevler, hedefler, notlar) tamamen silinecektir. Emin misiniz?")) {
      localStorage.setItem('yuka_crm_students', JSON.stringify([]));
      setStudents([]);
      setSelectedStudent(null);
      window.dispatchEvent(new Event('storage'));
      alert("Aktif koçluk alan tüm öğrenci listesi ve bilgileri başarıyla temizlendi.");
    }
  };

  const handleSaveKocNotes = () => {
    if (!selectedStudent || !selectedStudent.introForm) return;
    
    const updatedIntroForm: IntroForm = {
      ...selectedStudent.introForm,
      ...kocNotes,
      status: 'reviewed',
      updatedAt: new Date().toISOString()
    };
    
    const updatedStudent: Student = {
      ...selectedStudent,
      introForm: updatedIntroForm,
      statusTag: 'Görüşme Sürecinde' // Mark as in progress once reviewed
    };
    
    updateStudentInList(updatedStudent);
    alert('Koç notları ve form durumu güncellendi.');
  };

  useEffect(() => {
    if (selectedStudent?.introForm) {
      setKocNotes({
        coachStrengthNotes: selectedStudent.introForm.coachStrengthNotes || '',
        coachRiskNotes: selectedStudent.introForm.coachRiskNotes || '',
        coachMotivationLevel: selectedStudent.introForm.coachMotivationLevel || 5,
        coachGoalClarity: selectedStudent.introForm.coachGoalClarity || 5,
        coachGeneralEvaluation: selectedStudent.introForm.coachGeneralEvaluation || ''
      });
    }
  }, [selectedStudent]);

  // Dashboard Stats
  const stats = useMemo(() => {
    const total = students.length;
    const active = students.filter(s => s.statusTag === 'Görüşme Sürecinde').length;
    const testCompleted = students.filter(s => s.testStatus === 'Tamamlandı').length;
    const reportsReady = students.filter(s => s.statusTag === 'Rapor Hazır').length;
    const meetingsThisWeek = students.filter(s => {
      if (!s.nextMeetingDate) return false;
      const next = new Date(s.nextMeetingDate);
      const diff = (next.getTime() - new Date().getTime()) / (1000 * 3600 * 24);
      return diff >= 0 && diff <= 7;
    }).length;
    const followUpNeeded = students.filter(s => s.statusTag === 'Takip Gerekli').length;

    return { total, active, testCompleted, reportsReady, meetingsThisWeek, followUpNeeded };
  }, [students]);

  // Alarms
  const alarms = useMemo(() => {
    const list: { id: string, studentName: string, type: string, message: string }[] = [];
    
    students.forEach(s => {
      // 1. Test not completed
      if (s.testStatus !== 'Tamamlandı') {
        list.push({ id: s.id.toString(), studentName: s.studentName, type: 'Test Bekleniyor', message: 'Kariyer testi henüz tamamlanmadı.' });
      }

      // 2. 7 days no follow-up
      const lastTracking = s.weeklyTrackings?.[s.weeklyTrackings.length - 1];
      if (lastTracking) {
        const diff = (new Date().getTime() - new Date(lastTracking.date).getTime()) / (1000 * 3600 * 24);
        if (diff > 7) {
          list.push({ id: s.id.toString(), studentName: s.studentName, type: 'Takip Girilmedi', message: `${Math.floor(diff)} gündür takip girilmedi.` });
        }
      }

      // 3. Motivation drop
      if (s.weeklyTrackings && s.weeklyTrackings.length >= 2) {
        const last = s.weeklyTrackings[s.weeklyTrackings.length - 1].motivasyonSkor;
        const prev = s.weeklyTrackings[s.weeklyTrackings.length - 2].motivasyonSkor;
        if (last < prev && last <= 4) {
          list.push({ id: s.id.toString(), studentName: s.studentName, type: 'Motivasyon Düşüşü', message: 'Haftalık motivasyon skoru düştü!' });
        }
      }

      // 4. Report not created
      if (s.testStatus === 'Tamamlandı' && s.statusTag !== 'Rapor Hazır' && s.statusTag !== 'Tamamlandı') {
        list.push({ id: s.id.toString(), studentName: s.studentName, type: 'Rapor Bekleniyor', message: 'Analiz tamamlandı ama rapor oluşturulmadı.' });
      }
    });

    return list;
  }, [students]);

  const addMeeting = () => {
    if (!selectedStudent || !meetingForm.notes) return;
    const meeting: Meeting = {
      id: Date.now(),
      sessionNo: meetingForm.sessionNo || 1,
      date: meetingForm.date || new Date().toISOString(),
      type: meetingForm.type as any || 'Online',
      attendance: meetingForm.attendance as any || 'Katıldı',
      notes: meetingForm.notes || '',
      homework: meetingForm.homework || '',
      nextTarget: meetingForm.nextTarget || ''
    };
    const updatedStudent = {
      ...selectedStudent,
      meetings: [...(selectedStudent.meetings || []), meeting],
      completedSessions: (selectedStudent.completedSessions || 0) + (meeting.attendance === 'Katıldı' ? 1 : 0)
    };
    updateStudentInList(updatedStudent);
    setMeetingForm({ ...meetingForm, notes: '', homework: '', nextTarget: '', sessionNo: (meeting.sessionNo + 1) });
  };

  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      s.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (s.studentSchool && s.studentSchool.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [students, searchTerm]);

  return (
    <div className="min-h-screen bg-[#FDFCF8] pt-8 pb-16">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Header */}
        <div className="mb-10 flex flex-col lg:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-brand-purple text-white rounded-[1.5rem] flex items-center justify-center text-3xl shadow-2xl rotate-3">🛡️</div>
              <div>
                 <h1 className="text-3xl font-black text-brand-purple tracking-tighter uppercase italic leading-none">Eğitsel İşler Akademisi</h1>
                 <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">Öğrenci Koçluk Sistemi Admin Paneli</p>
              </div>
           </div>

           <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
              <Link 
                to="/aday-crm"
                className="bg-brand-orange text-white px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-purple transition-all shadow-lg flex items-center gap-2 whitespace-nowrap"
              >
                <span>ADAY / GÖRÜŞME CRM</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              {isAdmin ? (
                <div className="flex items-center gap-3">
                   <div className="bg-emerald-50 text-emerald-600 px-6 py-4 rounded-2xl border border-emerald-100 flex items-center gap-3 shadow-sm">
                      <UserCheck className="w-5 h-5" />
                      <span className="font-black text-[10px] uppercase tracking-widest leading-none">Koç: FERZAN</span>
                   </div>
                   <button onClick={handleLogout} className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-red-600 transition-all shadow-xl">
                      <LogOut className="w-5 h-5" />
                   </button>
                </div>
              ) : (
                <button onClick={() => setShowLogin(true)} className="bg-brand-purple text-white px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-orange transition-all shadow-xl shadow-brand-purple/20">ADMİN GİRİŞİ</button>
              )}
              <div className="relative w-full lg:w-96">
                <input 
                  type="text" 
                  placeholder="Öğrenci, okul veya program ara..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  className="w-full bg-white border-2 border-slate-100 rounded-3xl px-12 py-5 outline-none focus:border-brand-purple font-bold text-sm shadow-sm transition-all" 
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <Filter className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 cursor-pointer hover:text-brand-purple transition-colors" />
              </div>
           </div>
        </div>

        {/* Dashboard Stats */}
        {isAdmin && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-10 animate-fade-in-up">
            {[
              { label: 'Toplam Öğrenci', value: stats.total, icon: <Users />, color: 'purple' },
              { label: 'Aktif Öğrenci', value: stats.active, icon: <Activity />, color: 'emerald' },
              { label: 'Testi Bitenler', value: stats.testCompleted, icon: <Brain />, color: 'orange' },
              { label: 'Raporu Hazır', value: stats.reportsReady, icon: <FileText />, color: 'blue' },
              { label: 'Haftalık Görüşme', value: stats.meetingsThisWeek, icon: <Calendar />, color: 'yellow' },
              { label: 'Takip Gerekli', value: stats.followUpNeeded, icon: <ShieldAlert />, color: 'red' },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-50 shadow-xl shadow-slate-200/40 group hover:-translate-y-1 transition-all">
                <div className={`w-12 h-12 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl flex items-center justify-center mb-4 shadow-inner group-hover:scale-110 transition-transform`}>
                  {stat.icon}
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className={`text-4xl font-black text-slate-900 italic tracking-tighter`}>{stat.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Alert Cards */}
        {isAdmin && alarms.length > 0 && (
          <div className="mb-10 bg-red-50/30 border-2 border-red-50 rounded-[3rem] p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <Bell className="w-6 h-6 text-red-600 animate-swing origin-top" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full border-2 border-red-50 animate-pulse"></span>
              </div>
              <h3 className="text-sm font-black text-red-600 uppercase tracking-[0.2em] italic">Kritik Sistem Uyarıları</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {alarms.map((alarm, idx) => (
                 <div key={idx} className="bg-white p-5 rounded-[2rem] border border-red-100 shadow-sm flex items-start gap-4 group cursor-pointer hover:shadow-xl transition-all" onClick={() => {
                   const s = students.find(st => st.id.toString() === alarm.id);
                   if (s) { setSelectedStudent(s); setActiveTab('ai'); }
                 }}>
                   <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center shrink-0">
                     <AlertCircle className="w-5 h-5" />
                   </div>
                   <div>
                     <p className="font-black text-slate-900 uppercase italic tracking-tighter text-sm">{alarm.studentName}</p>
                     <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest mt-1 leading-tight">{alarm.message}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* Student Table */}
        <div className="bg-white rounded-[4rem] shadow-2xl border border-slate-50 overflow-hidden">
           <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30 flex-wrap gap-4">
              <div className="flex items-center gap-4">
                 <List className="w-6 h-6 text-brand-purple" />
                 <div>
                    <h3 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Kayıtlı Öğrenci Listesi</h3>
                    <p className="text-xs text-slate-400 font-semibold">{filteredStudents.length} aktif koçluk öğrencisi</p>
                 </div>
              </div>
              <div className="flex items-center gap-2">
                 {students.length > 0 && (
                    <button 
                      onClick={handleClearAllStudents}
                      className="px-4 py-2.5 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer mr-2"
                      title="Aktif koçluk alan tüm öğrenci listesini ve tüm bilgilerini sil"
                    >
                       <Trash2 className="w-4 h-4" />
                       <span>Tüm Listeyi Sil</span>
                    </button>
                 )}
                 <button className="p-3 bg-white border border-slate-100 rounded-xl shadow-sm text-slate-400 hover:text-brand-purple transition-all">
                    <Download className="w-5 h-5" />
                 </button>
                 <button className="p-3 bg-white border border-slate-100 rounded-xl shadow-sm text-slate-400 hover:text-brand-purple transition-all">
                    <Plus className="w-5 h-5" />
                 </button>
              </div>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full">
                 <thead>
                    <tr className="bg-slate-50/50">
                       <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Öğrenci & İletişim</th>
                       <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Yaş / Sınıf / Okul</th>
                       <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Program & Paket</th>
                       <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Test & Rapor</th>
                       <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Görüşme Takvimi</th>
                       <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Durum</th>
                       <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Eylem</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-16 text-center">
                          <div className="max-w-md mx-auto space-y-3">
                            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-3xl flex items-center justify-center mx-auto text-2xl">
                              <Trash2 className="w-8 h-8 text-slate-400" />
                            </div>
                            <h4 className="text-lg font-black text-slate-700 uppercase tracking-tight">Kayıtlı Öğrenci Bulunmuyor</h4>
                            <p className="text-xs font-semibold text-slate-400">
                              Aktif koçluk alan öğrenci listesi ve tüm bilgileri temizlendi. Yeni öğrenci eklemek veya aday CRM'den kayıt aktarmak için yukarıdaki panelleri kullanabilirsiniz.
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map(student => (
                      <tr key={student.id} className="hover:bg-brand-purple/5 transition-all group">
                         <td className="p-8">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 bg-slate-100 text-brand-purple rounded-2xl flex items-center justify-center font-black group-hover:bg-brand-purple group-hover:text-white transition-all text-xl">{student.studentName.charAt(0)}</div>
                               <div>
                                  <p className="font-black text-slate-900 italic uppercase tracking-tighter group-hover:text-brand-purple transition-colors">{student.studentName}</p>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{student.studentEmail || student.studentPhone}</p>
                               </div>
                            </div>
                         </td>
                         <td className="p-8">
                            <div className="space-y-1">
                               <p className="font-bold text-slate-700 text-sm">{student.studentSchool || '-'}</p>
                               <div className="flex items-center gap-2">
                                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{student.studentGrade}</span>
                                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{student.studentAge || '15'} Yaş</span>
                               </div>
                            </div>
                         </td>
                         <td className="p-8 font-medium">
                            <p className="text-sm font-bold text-slate-700">{student.programName || 'BNO Kariyer'}</p>
                            <p className="text-[10px] text-brand-orange font-black uppercase tracking-widest">{student.packageType || 'Standart'}</p>
                         </td>
                         <td className="p-8">
                            <div className="space-y-2">
                               <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${student.testStatus === 'Tamamlandı' ? 'text-emerald-600' : 'text-slate-300'}`}>
                                  <div className={`w-2 h-2 rounded-full ${student.testStatus === 'Tamamlandı' ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
                                  Test: {student.testStatus || 'Beklemede'}
                               </div>
                               <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${student.statusTag === 'Rapor Hazır' || student.statusTag === 'Tamamlandı' ? 'text-blue-600' : 'text-slate-300'}`}>
                                  <div className={`w-2 h-2 rounded-full ${student.statusTag === 'Rapor Hazır' || student.statusTag === 'Tamamlandı' ? 'bg-blue-500' : 'bg-slate-200'}`}></div>
                                  Rapor: {student.statusTag === 'Rapor Hazır' || student.statusTag === 'Tamamlandı' ? 'Hazır' : 'Hazırlanmadı'}
                               </div>
                            </div>
                         </td>
                         <td className="p-8">
                            <div className="space-y-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                               <p>Son: {student.lastSessionDate || '-'}</p>
                               <p className="text-brand-purple">Sıradaki: {student.nextMeetingDate || 'Tanımlanmadı'}</p>
                            </div>
                         </td>
                         <td className="p-8">
                            <span className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.15em] shadow-sm ${
                              student.statusTag === 'Yeni Kayıt' ? 'bg-slate-100 text-slate-500' :
                              student.statusTag === 'Takip Gerekli' ? 'bg-red-50 text-red-600 border border-red-100' :
                              student.statusTag === 'Görüşme Sürecinde' ? 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20' :
                              student.statusTag === 'Tamamlandı' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                              'bg-brand-orange/10 text-brand-orange border border-brand-orange/20'
                            }`}>
                               {student.statusTag || 'Yeni Kayıt'}
                            </span>
                         </td>
                         <td className="p-8 text-right">
                            <div className="flex items-center justify-end gap-2">
                               <button 
                                 onClick={() => { setSelectedStudent(enrichStudentWithCoachingData(student)); setActiveTab('overview'); }}
                                 className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-brand-purple hover:text-white transition-all shadow-xl group/btn cursor-pointer"
                                 title="Öğrenci Dosyasını Aç"
                               >
                                  <ChevronRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                               </button>
                               <button
                                 onClick={(e) => {
                                   e.stopPropagation();
                                   handleDeleteStudent(student.id, student.studentName);
                                 }}
                                 className="w-12 h-12 bg-white border border-red-100 rounded-2xl flex items-center justify-center text-red-400 hover:bg-red-600 hover:text-white transition-all shadow-sm cursor-pointer"
                                 title="Öğrenciyi Sil"
                               >
                                  <Trash2 className="w-5 h-5" />
                               </button>
                            </div>
                         </td>
                      </tr>
                    )))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* Modal: Login */}
        {showLogin && (
           <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
             <div className="absolute inset-0 bg-brand-purple/40 backdrop-blur-xl" onClick={() => setShowLogin(false)}></div>
             <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl relative z-10 w-full max-w-md border-t-8 border-brand-purple animate-fade-in-up">
                <div className="text-center mb-8">
                   <div className="w-20 h-20 bg-brand-purple text-white rounded-[2rem] flex items-center justify-center text-3xl mx-auto shadow-2xl mb-4 rotate-6">🔑</div>
                   <h2 className="text-3xl font-black text-brand-purple uppercase italic tracking-tighter">ADMİN GİRİŞİ</h2>
                </div>
                <form onSubmit={handleAdminLogin} className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-4">GÜVENLİK ANAHTARI</label>
                      <input 
                        type="text" 
                        value={adminInput}
                        onChange={(e) => setAdminInput(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-purple font-bold"
                        placeholder="Anahtarı girin..."
                        autoFocus
                      />
                   </div>
                   <button type="submit" className="w-full bg-brand-purple text-white py-6 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all tracking-tighter">İÇERİ GİR</button>
                </form>
             </div>
           </div>
        )}

        {/* Side Panel: Student Detail */}
        {selectedStudent && (
          <div className="fixed inset-0 z-[150] flex justify-end">
            <div className="absolute inset-0 bg-brand-purple/30 backdrop-blur-sm" onClick={() => setSelectedStudent(null)}></div>
            <div className="w-full max-w-[1240px] bg-[#FDFCF8] h-full shadow-2xl relative z-10 flex flex-col border-l-8 border-brand-purple animate-slide-in-right">
               {/* Detail Header */}
               <div className="bg-brand-purple p-12 text-white relative overflow-hidden shrink-0">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                  <div className="absolute top-8 right-8 flex items-center gap-3">
                     <button
                       onClick={() => handleDeleteStudent(selectedStudent.id, selectedStudent.studentName)}
                       className="px-4 py-2.5 bg-red-600/80 hover:bg-red-600 text-white rounded-2xl flex items-center gap-2 font-bold text-xs uppercase tracking-wider transition-all border border-red-400/40 shadow-sm cursor-pointer"
                       title="Bu öğrenciyi ve tüm kayıtlarını sil"
                     >
                        <Trash2 className="w-4 h-4" />
                        <span>Öğrenciyi Sil</span>
                     </button>
                     <button onClick={() => setSelectedStudent(null)} className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-brand-orange transition-all cursor-pointer">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                     </button>
                  </div>
                  <div className="flex items-center gap-6 relative z-10">
                     <div className="w-20 h-20 bg-white text-brand-purple rounded-3xl flex items-center justify-center text-3xl font-black shadow-2xl">{selectedStudent.studentName.charAt(0)}</div>
                     <div>
                        <span className="text-brand-yellow font-black uppercase tracking-[0.4em] text-[10px] block mb-2 italic">ÖĞRENCİ DOSYASI</span>
                        <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none">{selectedStudent.studentName}</h2>
                        <div className="flex items-center gap-4 mt-4">
                           <span className="px-4 py-1.5 bg-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-brand-yellow border border-brand-yellow/30">{selectedStudent.programName || 'Hızli Okuma'}</span>
                           <span className="text-white/60 text-[10px] font-bold uppercase">{selectedStudent.studentSchool} - {selectedStudent.studentGrade}</span>
                        </div>
                     </div>
                  </div>
                  
                  <div className="flex gap-4 mt-8 border-t border-white/10 pt-6 overflow-x-auto scrollbar-hide relative z-10 pb-2">
                     {[
                       { id: 'bno_kocluk_gelisim', label: 'BNO KOÇLUK GELİŞİM', icon: <Award className="w-4 h-4 text-cyan-300" /> },
                       { id: 'overview', label: 'KOÇLUK ÖZETİ & KPI', icon: <Trophy className="w-4 h-4 text-brand-yellow" /> },
                       { id: 'homeworks', label: 'ÖDEVLER', icon: <CheckCircle2 className="w-4 h-4" /> },
                       { id: 'weekly_plan', label: 'HAFTALIK PLAN', icon: <Calendar className="w-4 h-4" /> },
                       { id: 'schedule', label: 'DERS PROGRAMI', icon: <Clock className="w-4 h-4" /> },
                       { id: 'goals', label: 'HEDEFLER', icon: <Target className="w-4 h-4" /> },
                       { id: 'mock_exams', label: 'DENEME SINAVLARI', icon: <TrendingUp className="w-4 h-4" /> },
                       { id: 'school_exams', label: 'OKUL SINAVLARI', icon: <School className="w-4 h-4" /> },
                       { id: 'coaching_sessions', label: 'KOÇLUK SEANSLARI', icon: <Users className="w-4 h-4" /> },
                       { id: 'university_targets', label: 'HEDEF ÜNİVERSİTE', icon: <Compass className="w-4 h-4" /> },
                       { id: 'portfolio', label: 'PORTFOLYO & DİL', icon: <FolderGit2 className="w-4 h-4" /> },
                       { id: 'parent_reports', label: 'VELİ BÜLTENİ', icon: <Send className="w-4 h-4" /> },
                       { id: 'documents', label: 'BELGELER', icon: <FileText className="w-4 h-4" /> },
                       { id: 'intro', label: 'TANIŞMA DOSYASI', icon: <FileText className="w-4 h-4" /> },
                       { id: 'career', label: 'KARİYER TESTLERİ', icon: <Brain className="w-4 h-4" /> },
                       { id: 'meetings', label: 'GÖRÜŞME TAKİBİ', icon: <Calendar className="w-4 h-4" /> },
                       { id: 'weekly', label: 'HAFTALIK PUANLAMA', icon: <TrendingUp className="w-4 h-4" /> },
                       { id: 'ai', label: 'AI ANALİZİ', icon: <Sparkles className="w-4 h-4" /> },
                       { id: 'reports', label: 'RAPOR MERKEZİ', icon: <Download className="w-4 h-4" /> },
                       { id: 'info', label: 'GENEL BİLGİLER', icon: <User className="w-4 h-4" /> },
                     ].map(tab => (
                        <button 
                          key={tab.id} 
                          onClick={() => setActiveTab(tab.id as any)} 
                          className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-2xl transition-all whitespace-nowrap group ${
                            activeTab === tab.id 
                              ? 'bg-brand-yellow text-brand-purple shadow-lg shadow-brand-yellow/20 font-black' 
                              : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                          }`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                     ))}
                  </div>
               </div>

               {/* Detail Content */}
               <div className="flex-grow overflow-y-auto p-6 md:p-12 bg-slate-50/50">
                  {activeTab === 'bno_kocluk_gelisim' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <StudentProgramWorkspace
                        student={selectedStudent}
                        onUpdateStudent={updateStudentInList}
                      />
                    </div>
                  )}

                  {activeTab === 'overview' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <StudentDetailHeader 
                        student={selectedStudent} 
                        activeTab={activeTab} 
                        onTabChange={(tab) => setActiveTab(tab as CRMActiveTab)} 
                      />
                      <StudentKPIOverview 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                        onTabChange={(tab) => setActiveTab(tab as CRMActiveTab)} 
                      />
                    </div>
                  )}

                  {activeTab === 'homeworks' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <HomeworksModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'weekly_plan' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <WeeklyPlanModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'schedule' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <ScheduleModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'goals' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <GoalsModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'mock_exams' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <MockExamsModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'school_exams' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <SchoolExamsModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'coaching_sessions' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <CoachingSessionsModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'university_targets' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <UniversityTargetsModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'portfolio' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <PortfolioModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'parent_reports' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <ParentReportsModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}

                  {activeTab === 'documents' && (
                    <div className="space-y-8 animate-fade-in-up">
                      <DocumentsModule 
                        student={selectedStudent} 
                        onUpdateStudent={updateStudentInList} 
                      />
                    </div>
                  )}
                  {activeTab === 'info' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up">
                       <section className="space-y-6">
                          <h4 className="text-xs font-black text-brand-purple uppercase tracking-[0.3em] flex items-center gap-4">
                             <span className="w-8 h-px bg-brand-purple/20"></span> KİŞİSEL VERİLER
                          </h4>
                          <div className="space-y-4">
                             {[
                               { label: 'Yaş', value: selectedStudent.studentAge || '15', icon: <Clock /> },
                               { label: 'Okul', value: selectedStudent.studentSchool, icon: <GraduationCap /> },
                               { label: 'Sınıf', value: selectedStudent.studentGrade, icon: <LayoutDashboard /> },
                               { label: 'Telefon', value: selectedStudent.studentPhone, icon: <Phone /> },
                               { label: 'E-Posta', value: selectedStudent.studentEmail, icon: <Mail /> }
                             ].map((item, i) => (
                               <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between group hover:border-brand-purple transition-all shadow-sm">
                                  <div className="flex items-center gap-4">
                                     <div className="p-3 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-brand-purple/5 group-hover:text-brand-purple transition-all">{item.icon}</div>
                                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                                  </div>
                                  <span className="font-bold text-slate-700">{item.value || 'Belirtilmedi'}</span>
                               </div>
                             ))}
                          </div>
                       </section>

                       <section className="space-y-6">
                          <h4 className="text-xs font-black text-brand-orange uppercase tracking-[0.3em] flex items-center gap-4">
                             <span className="w-8 h-px bg-brand-orange/20"></span> VELİ & PROGRAM BİLGİSİ
                          </h4>
                          <div className="space-y-4">
                             {[
                               { label: 'Veli Adı', value: selectedStudent.parentName, icon: <User /> },
                               { label: 'Veli Telefon', value: selectedStudent.parentPhone, icon: <Phone /> },
                               { label: 'Program', value: selectedStudent.programName || 'BNO Kariyer Yolculuğu', icon: <Target /> },
                               { label: 'Paket Türü', value: selectedStudent.packageType || 'Premium', icon: <Award /> },
                               { label: 'Görüşme Mevcut', value: `${selectedStudent.completedSessions || 0} / ${selectedStudent.totalSessions || 8}`, icon: <Calendar /> }
                             ].map((item, i) => (
                               <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between group hover:border-brand-orange transition-all shadow-sm">
                                  <div className="flex items-center gap-4">
                                     <div className="p-3 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-brand-orange/5 group-hover:text-brand-orange transition-all">{item.icon}</div>
                                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                                  </div>
                                  <span className="font-bold text-slate-700">{item.value || 'Belirtilmedi'}</span>
                               </div>
                             ))}
                          </div>
                       </section>
                    </div>
                  )}

                  {activeTab === 'intro' && (
                    <div className="space-y-8 animate-fade-in-up">
                      {selectedStudent.introForm ? (
                        <div className="space-y-8">
                          {/* Status Header */}
                          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className={`w-3 h-3 rounded-full ${
                                selectedStudent.introForm.status === 'completed' ? 'bg-emerald-500 animate-pulse' : 
                                selectedStudent.introForm.status === 'reviewed' ? 'bg-blue-500' : 'bg-slate-300'
                              }`}></div>
                              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                Form Durumu: {
                                  selectedStudent.introForm.status === 'completed' ? 'Tamamlandı (İnceleme Bekliyor)' :
                                  selectedStudent.introForm.status === 'reviewed' ? 'İncelendi' : 'Taslak'
                                }
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">Son Güncelleme: {selectedStudent.introForm.updatedAt ? new Date(selectedStudent.introForm.updatedAt).toLocaleDateString('tr-TR') : '-'}</span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Section 1: Kişisel Bilgiler */}
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50">
                              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-6 flex items-center gap-3">
                                <span className="w-10 h-10 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center text-lg">1</span>
                                KİŞİSEL BİLGİLER
                              </h3>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Ad Soyad</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.fullName || '-'}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Yaş</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.age || '-'}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Sınıf</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.grade || '-'}</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Okul</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.school || '-'}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Telefon</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.phone || '-'}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">E-posta</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.email || '-'}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Section 2: Kendini Tanıma */}
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50">
                              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-6 flex items-center gap-3">
                                <span className="w-10 h-10 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center text-lg">2</span>
                                KENDİNİ TANIMA
                              </h3>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">3 Kelime ile Kendisi</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.selfDescriptionThreeWords || '-'}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">En Sevdiği Özellik</p>
                                  <p className="text-sm font-bold text-emerald-600 bg-emerald-50/50 p-4 rounded-2xl">{selectedStudent.introForm.favoritePersonalFeature || '-'}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Geliştirmek İstediği Yön</p>
                                  <p className="text-sm font-bold text-brand-orange bg-brand-orange/5 p-4 rounded-2xl">{selectedStudent.introForm.developmentArea || '-'}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Arkadaş Tanımı</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.friendsDescription || '-'}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mutluluk Kaynakları</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.happinessSources || '-'}</p>
                                </div>
                              </div>
                            </div>

                            {/* Section 3: Akademik Durum */}
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50">
                              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-6 flex items-center gap-3">
                                <span className="w-10 h-10 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center text-lg">3</span>
                                AKADEMİK DURUM
                              </h3>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">En Sevdiği Ders</p>
                                    <p className="text-sm font-bold text-emerald-600 bg-emerald-50 p-4 rounded-2xl">{selectedStudent.introForm.favoriteLesson || '-'}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">En Zorlandığı Ders</p>
                                    <p className="text-sm font-bold text-red-600 bg-red-50 p-4 rounded-2xl">{selectedStudent.introForm.difficultLesson || '-'}</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Dikkat Dağıtıcı Faktörler</p>
                                  <div className="flex flex-wrap gap-2 pt-1">
                                    {selectedStudent.introForm.distractionFactors?.map(f => (
                                      <span key={f} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">{f}</span>
                                    )) || '-'}
                                  </div>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Başarı Algısı / Nedeni</p>
                                  <div className="bg-slate-50 p-4 rounded-2xl space-y-2">
                                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                      selectedStudent.introForm.successSelfEvaluation === 'Evet' ? 'bg-emerald-500 text-white' :
                                      selectedStudent.introForm.successSelfEvaluation === 'Kısmen' ? 'bg-brand-orange text-white' : 'bg-red-500 text-white'
                                    }`}>
                                      {selectedStudent.introForm.successSelfEvaluation || 'Belirtilmedi'}
                                    </span>
                                    <p className="text-sm font-bold text-slate-700">{selectedStudent.introForm.successReason || '-'}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Section 4: Hedef ve Kariyer */}
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50">
                              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-6 flex items-center gap-3">
                                <span className="w-10 h-10 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center text-lg">4</span>
                                HEDEF VE KARİYER
                              </h3>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Hedef Meslek</p>
                                  <p className="text-sm font-black text-brand-purple bg-brand-purple/5 p-4 rounded-2xl italic">{selectedStudent.introForm.futureProfession || '-'}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">İlgi Duyduğu Meslekler</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.interestedProfessions || '-'}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Hayalindeki Hayat</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.dreamLife || '-'}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Kendi Hedefi mi?</p>
                                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                    selectedStudent.introForm.personalGoalCheck === 'Evet' ? 'bg-emerald-500 text-white' : 'bg-brand-orange text-white'
                                  }`}>
                                    {selectedStudent.introForm.personalGoalCheck || 'Belirtilmedi'}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Section 5: Zaman Yönetimi */}
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50">
                              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-6 flex items-center gap-3">
                                <span className="w-10 h-10 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center text-lg">5</span>
                                ZAMAN YÖNETİMİ
                              </h3>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Telefon Kullanım Süresi</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.dailyPhoneUsage || '-'}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Plan Yapma Alışkanlığı</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.planningHabit || '-'}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Erteleme Alışkanlığı</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.procrastinationHabit || '-'}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Section 6: Motivasyon ve Duygusal Durum */}
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50">
                              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-6 flex items-center gap-3">
                                <span className="w-10 h-10 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center text-lg">6</span>
                                MOTİVASYON VE DUYGUSAL
                              </h3>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">En Büyük Motivasyon Kaynağı</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.motivationSource || '-'}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Başarısızlık Korkusu</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.fearOfFailure || '-'}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Kendine Güven</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.selfConfidence || '-'}</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Sınav Hissiyatı</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.examFeeling || '-'}</p>
                                </div>
                              </div>
                            </div>

                            {/* Section 7: Aile ve Sosyal Çevre */}
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50">
                              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-6 flex items-center gap-3">
                                <span className="w-10 h-10 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center text-lg">7</span>
                                AİLE VE SOSYAL ÇEVRE
                              </h3>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Aile Beklentisi</p>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.familyExpectation || '-'}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Aile Desteği</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.familySupport || '-'}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Arkadaş Çevresi Etkisi</p>
                                    <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl">{selectedStudent.introForm.friendEnvironmentEffect || '-'}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Coach notes Section */}
                          <div className="bg-brand-purple p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
                            <h3 className="text-2xl font-black text-brand-yellow uppercase italic tracking-tighter mb-8 flex items-center gap-4">
                               <Award className="w-8 h-8" /> KOÇ ANALİZ NOTLARI
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                               <div className="space-y-2">
                                  <label className="text-[10px] font-black text-white/60 uppercase tracking-widest ml-4">GÜÇLÜ KASLAR (TANIŞMA ANALİZİ)</label>
                                  <textarea 
                                    value={kocNotes.coachStrengthNotes}
                                    onChange={e => setKocNotes({...kocNotes, coachStrengthNotes: e.target.value})}
                                    className="w-full bg-white/10 border-2 border-white/10 rounded-[2rem] p-6 text-white text-sm outline-none focus:border-brand-yellow h-32 placeholder:text-white/20"
                                    placeholder="Öğrencinin öne çıkan pozitif özellikleri..."
                                  />
                               </div>
                               <div className="space-y-2">
                                  <label className="text-[10px] font-black text-white/60 uppercase tracking-widest ml-4">RİSK ALANLARI</label>
                                  <textarea 
                                    value={kocNotes.coachRiskNotes}
                                    onChange={e => setKocNotes({...kocNotes, coachRiskNotes: e.target.value})}
                                    className="w-full bg-white/10 border-2 border-white/10 rounded-[2rem] p-6 text-white text-sm outline-none focus:border-brand-yellow h-32 placeholder:text-white/20"
                                    placeholder="Dikkat edilmesi gereken, motivasyon düşüren unsurlar..."
                                  />
                               </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                               <div className="space-y-4">
                                  <div className="flex justify-between px-4">
                                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">MOTİVASYON SEVİYESİ</label>
                                    <span className="text-brand-yellow font-black italic">{kocNotes.coachMotivationLevel}/10</span>
                                  </div>
                                  <input 
                                    type="range" min="1" max="10" step="1"
                                    value={kocNotes.coachMotivationLevel}
                                    onChange={e => setKocNotes({...kocNotes, coachMotivationLevel: parseInt(e.target.value)})}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-yellow"
                                  />
                               </div>
                               <div className="space-y-4">
                                  <div className="flex justify-between px-4">
                                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">HEDEF NETLİĞİ</label>
                                    <span className="text-brand-yellow font-black italic">{kocNotes.coachGoalClarity}/10</span>
                                  </div>
                                  <input 
                                    type="range" min="1" max="10" step="1"
                                    value={kocNotes.coachGoalClarity}
                                    onChange={e => setKocNotes({...kocNotes, coachGoalClarity: parseInt(e.target.value)})}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-yellow"
                                  />
                               </div>
                            </div>

                            <div className="space-y-2 mb-8">
                               <label className="text-[10px] font-black text-white/60 uppercase tracking-widest ml-4">GENEL DEĞERLENDİRME VE İLK GÖRÜŞME HAZIRLIĞI</label>
                               <textarea 
                                 value={kocNotes.coachGeneralEvaluation}
                                 onChange={e => setKocNotes({...kocNotes, coachGeneralEvaluation: e.target.value})}
                                 className="w-full bg-white/10 border-2 border-white/10 rounded-[2rem] p-6 text-white text-sm outline-none focus:border-brand-yellow h-32 placeholder:text-white/20"
                                 placeholder="Görüşme öncesi genel strateji notları..."
                               />
                            </div>

                            <button 
                              onClick={handleSaveKocNotes}
                              className="w-full bg-brand-yellow text-brand-purple py-6 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-white transition-all flex items-center justify-center gap-3"
                            >
                               <Save className="w-5 h-5" /> NOTLARI KAYDET VE ONAYLA
                            </button>
                          </div>
                        </div>

                      ) : (
                        <div className="p-20 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm opacity-50 italic">Tanışma dosyası (formu) henüz doldurulmadı.</div>
                      )}
                    </div>
                  )}

                  {activeTab === 'career' && (
                    <div className="space-y-12 animate-fade-in-up">
                       <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50">
                          <div className="flex justify-between items-center mb-10">
                             <div>
                                <h3 className="text-2xl font-black text-brand-purple uppercase italic tracking-tighter">KARİYER PROFİL ANALİZİ</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Multi-Boyutlu Envanter Sonuçları</p>
                             </div>
                             <button className="bg-brand-purple/10 text-brand-purple px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-purple hover:text-white transition-all shadow-sm">KOÇ NOTU EKLE</button>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                             {[
                               { label: 'Enneagram Profili', value: 'Tip 3: Başaran', icon: <UserCheck />, color: 'blue' },
                               { label: 'İzotomi Eğilimi', value: 'Duygusal-Zihinsel', icon: <Zap />, color: 'orange' },
                               { label: 'NLP Motivasyon', value: 'Acıdan Kaçan', icon: <Activity />, color: 'red' },
                               { label: 'Öğrenme Tarzı', value: 'Kinestetik', icon: <Brain />, color: 'purple' },
                             ].map((item, i) => (
                               <div key={i} className={`p-6 bg-slate-50 rounded-2xl border border-slate-100`}>
                                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">{item.label}</span>
                                  <p className="font-black text-slate-900 uppercase italic tracking-tight">{item.value}</p>
                               </div>
                             ))}
                          </div>

                          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                             <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                                   <CheckCircle2 className="w-4 h-4" /> Güçlü Yönler
                                </h4>
                                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 text-xs font-bold text-emerald-900 leading-relaxed">
                                   Disiplinli çalışma, Sonuç odaklılık, Sosyal zeka, Hızlı öğrenme kapasitesi.
                                </div>
                             </div>
                             <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-brand-orange uppercase tracking-widest flex items-center gap-2">
                                   <AlertCircle className="w-4 h-4" /> Gelişim Alanları
                                </h4>
                                <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 text-xs font-bold text-brand-orange leading-relaxed">
                                   Esneklik becerisi, Duygusal dayanıklılık, Stres yönetimi, Planlama derinliği.
                                </div>
                             </div>
                             <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-brand-purple uppercase tracking-widest flex items-center gap-2">
                                   <Compass className="w-4 h-4" /> Uygun Meslek Alanları
                                </h4>
                                <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 text-xs font-bold text-brand-purple leading-relaxed">
                                   Yüksek Teknoloji, Stratejik Yönetim, Girişimcilik, Kreatif Direktörlük.
                                </div>
                             </div>
                             <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-red-600 uppercase tracking-widest flex items-center gap-2">
                                   <ShieldAlert className="w-4 h-4" /> Riskli Alanlar
                                </h4>
                                <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-xs font-bold text-red-900 leading-relaxed">
                                   Aşırı rekabetçilik altında tükenme, Hiyerarşik baskı, Sabırsızlık.
                                </div>
                             </div>
                          </div>
                          
                          <div className="mt-10 p-8 border-t border-slate-100">
                             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">MİMAR KOÇ NOTU</h4>
                             <div className="bg-slate-50 p-6 rounded-2xl italic font-medium text-slate-600 text-sm">
                                "Öğrenci yüksek motivasyonlu ancak başarısızlık korkusu baskın. Gelecek senaryolarında sonuçtan ziyade sürece odaklanması için NLP çalışmaları planlandığı gibi uygulanmalı."
                             </div>
                          </div>
                       </section>
                    </div>
                  )}

                  {activeTab === 'meetings' && (
                    <div className="space-y-12 animate-fade-in-up">
                       {/* Add Meeting Form */}
                       <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50">
                          <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-8">YENİ GÖRÜŞME KAYDI</h3>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                             <div className="space-y-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Görüşme No</label>
                                <input type="number" value={meetingForm.sessionNo} onChange={e => setMeetingForm({...meetingForm, sessionNo: parseInt(e.target.value)})} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none" />
                             </div>
                             <div className="space-y-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Tarih</label>
                                <input type="date" value={meetingForm.date} onChange={e => setMeetingForm({...meetingForm, date: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none" />
                             </div>
                             <div className="space-y-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Tür</label>
                                <select value={meetingForm.type} onChange={e => setMeetingForm({...meetingForm, type: e.target.value as any})} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none appearance-none">
                                   <option>Online</option>
                                   <option>Yüz Yüze</option>
                                </select>
                             </div>
                             <div className="space-y-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Katılım</label>
                                <select value={meetingForm.attendance} onChange={e => setMeetingForm({...meetingForm, attendance: e.target.value as any})} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none appearance-none">
                                   <option>Katıldı</option>
                                   <option>Katılmadı</option>
                                </select>
                             </div>
                          </div>
                          <div className="space-y-6">
                             <div className="space-y-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Görüşme Notları</label>
                                <textarea value={meetingForm.notes} onChange={e => setMeetingForm({...meetingForm, notes: e.target.value})} placeholder="Seans sırasında alınan önemli kararlar, öğrenci gözlemleri..." className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 h-32 font-medium outline-none text-sm" />
                             </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Verilen Ödev / Görev</label>
                                   <input value={meetingForm.homework} onChange={e => setMeetingForm({...meetingForm, homework: e.target.value})} placeholder="Örn: 2 adet TYT denemesi, Kitap bitirme..." className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none text-sm" />
                                </div>
                                <div className="space-y-2">
                                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Sonraki Görüşme Hedefi</label>
                                   <input value={meetingForm.nextTarget} onChange={e => setMeetingForm({...meetingForm, nextTarget: e.target.value})} placeholder="Örn: Zaman yönetimi teknikleri..." className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none text-sm" />
                                </div>
                             </div>
                             <button onClick={addMeeting} className="w-full bg-brand-purple text-white py-6 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all mt-4">KAYIT EKLE</button>
                          </div>
                       </section>

                       {/* Past Meetings List */}
                       <div className="space-y-6">
                          <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest italic">GEÇMİŞ GÖRÜŞMELER</h4>
                          <div className="space-y-4">
                             {(selectedStudent.meetings || []).map((m: Meeting) => (
                               <div key={m.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                                     <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 bg-slate-50 text-brand-purple rounded-2xl flex items-center justify-center font-black text-lg border border-slate-100 shadow-inner group-hover:bg-brand-purple group-hover:text-white transition-all">S{m.sessionNo}</div>
                                        <div>
                                           <p className="font-black text-slate-900 uppercase italic tracking-tighter text-lg">{m.type} Seans</p>
                                           <div className="flex items-center gap-3">
                                              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(m.date).toLocaleDateString('tr-TR')}</span>
                                              <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${m.attendance === 'Katıldı' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>{m.attendance}</span>
                                           </div>
                                        </div>
                                     </div>
                                     <div className="flex gap-2">
                                        <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-brand-purple transition-all"><Edit className="w-4 h-4" /></button>
                                        <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-red-500 transition-all"><ShieldClose className="w-4 h-4" /></button>
                                     </div>
                                  </div>
                                  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                                     <div className="md:col-span-1 p-6 bg-slate-50/50 rounded-2xl">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2">SEANS NOTLARI</span>
                                        <p className="text-xs text-slate-600 leading-relaxed font-medium">{m.notes}</p>
                                     </div>
                                     <div className="p-6 bg-slate-50/50 rounded-2xl">
                                        <span className="text-[9px] font-black text-brand-orange uppercase tracking-widest block mb-2">VERİLEN ÖDEV</span>
                                        <p className="text-xs text-slate-700 font-bold">{m.homework || 'Yok'}</p>
                                     </div>
                                     <div className="p-6 bg-slate-50/50 rounded-2xl">
                                        <span className="text-[9px] font-black text-brand-purple uppercase tracking-widest block mb-2">SONRAKİ HEDEF</span>
                                        <p className="text-xs text-slate-700 font-bold">{m.nextTarget || 'Yok'}</p>
                                     </div>
                                  </div>
                               </div>
                             ))}
                             {(!selectedStudent.meetings || selectedStudent.meetings.length === 0) && (
                               <div className="p-12 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100 italic text-slate-400 font-bold">Herhangi bir görüşme kaydı bulunmamaktadır.</div>
                             )}
                          </div>
                       </div>
                    </div>
                  )}

                  {activeTab === 'weekly' && (
                    <div className="space-y-12 animate-fade-in-up">
                       <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50">
                          <div className="flex items-center justify-between mb-10">
                             <div>
                                <h3 className="text-2xl font-black text-brand-purple uppercase italic tracking-tighter">HAFTALIK GELİŞİM PANELİ</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Öğrenci Performans Skorları</p>
                             </div>
                             <div className="flex gap-4">
                                <button className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-xl font-black text-[10px] uppercase shadow-sm">TAKİP FORMU GÖNDER</button>
                             </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
                             {/* Individual Weekly Cards */}
                             {(selectedStudent.weeklyTrackings || []).slice(-4).map((track, i) => (
                               <div key={i} className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
                                  <div className="flex items-center justify-between mb-6">
                                     <span className="text-[10px] font-black text-brand-purple uppercase italic">Hafta {track.haftaNo}</span>
                                     <span className="text-[10px] text-slate-400 font-medium">{new Date(track.date).toLocaleDateString('tr-TR')}</span>
                                  </div>
                                  <div className="space-y-3">
                                     {[
                                       { label: 'Akademik', val: track.akademikSkor, color: 'purple' },
                                       { label: 'Özgüven', val: track.ozGuvenSkor, color: 'blue' },
                                       { label: 'Duygusal', val: track.duygusalSkor, color: 'orange' },
                                       { label: 'Sosyal', val: track.sosyalSkor, color: 'emerald' },
                                       { label: 'Disiplin', val: track.disiplinSkor, color: 'red' },
                                       { label: 'Hedef Netliği', val: track.hedefNetligiSkor, color: 'indigo' },
                                     ].map((s, idx) => (
                                       <div key={idx}>
                                          <div className="flex justify-between text-[8px] font-black uppercase mb-1">
                                             <span className="text-slate-400">{s.label}</span>
                                             <span className={`text-${s.color}-600`}>{s.val}/10</span>
                                          </div>
                                          <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                                             <div className={`h-full bg-brand-${s.color === 'purple' ? 'purple' : s.color === 'orange' ? 'orange' : s.color === 'blue' ? 'purple' : 'purple'} transition-all`} style={{ width: `${(s.val || 0) * 10}%`, backgroundColor: s.color === 'red' ? '#ef4444' : s.color === 'emerald' ? '#10b981' : s.color === 'blue' ? '#3b82f6' : s.color === 'indigo' ? '#6366f1' : undefined }}></div>
                                          </div>
                                       </div>
                                     ))}
                                  </div>
                               </div>
                             ))}
                          </div>

                          {/* Detail Charts */}
                          <div className="h-[350px] w-full bg-slate-50/50 p-8 rounded-[3rem] border border-slate-100">
                             <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={selectedStudent.weeklyTrackings || []}>
                                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                   <XAxis dataKey="haftaNo" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                                   <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} domain={[0, 10]} />
                                   <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                                   <Legend iconType="circle" wrapperStyle={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', paddingTop: 20 }} />
                                    <Line name="Duygusal" type="monotone" dataKey="duygusalSkor" stroke="#f97316" strokeWidth={3} dot={{ r: 4, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }} />
                                    <Line name="Akademik" type="monotone" dataKey="akademikSkor" stroke="#a855f7" strokeWidth={3} dot={{ r: 4, fill: '#a855f7', strokeWidth: 2, stroke: '#fff' }} />
                                    <Line name="Özgüven" type="monotone" dataKey="ozGuvenSkor" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} />
                                </LineChart>
                             </ResponsiveContainer>
                          </div>
                       </section>
                    </div>
                  )}

                  {activeTab === 'reports' && (
                    <div className="space-y-12 animate-fade-in-up">
                        <section className="bg-white p-12 rounded-[4rem] shadow-xl border border-slate-50 text-center">
                            <div className="w-24 h-24 bg-brand-purple text-brand-yellow rounded-3xl flex items-center justify-center text-5xl mx-auto mb-8 shadow-2xl rotate-3">📄</div>
                            <h3 className="text-3xl font-black text-brand-purple uppercase italic tracking-tighter mb-4">RAPOR MERKEZİ</h3>
                            <p className="text-slate-400 font-medium max-w-xl mx-auto mb-12 italic">Öğrencinin tüm gelişim verilerini tek bir PDF dosyasında birleştirip veli ile paylaşın.</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                               {[
                                 { label: 'ÖĞRENCİ RAPORU OLUŞTUR', icon: <User />, color: 'purple', sub: 'Karakter ve İlerleme Özeti' },
                                 { label: 'VELİ RAPORU OLUŞTUR', icon: <Users />, color: 'orange', sub: 'Ebeveyn Yol Haritası ve Öneriler' },
                                 { label: 'PDF DOSYASI İNDİR', icon: <Download />, color: 'slate-900', sub: 'Tüm Sayfaları İçeren Dosya' },
                                 { label: 'E-POSTA OLARAK GÖNDER', icon: <Send />, color: 'blue', sub: 'Velinin Mail Adresine Gönderme' },
                               ].map((btn, i) => (
                                 <button key={i} className={`flex flex-col items-center gap-4 p-8 bg-${btn.color === 'slate-900' ? 'slate-900' : 'white'} ${btn.color === 'slate-900' ? 'text-white' : 'text-slate-900'} rounded-[2.5rem] border-2 border-slate-50 hover:border-brand-purple transition-all shadow-lg group`}>
                                    <div className={`w-12 h-12 bg-slate-50 text-brand-purple rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>{btn.icon}</div>
                                    <div>
                                       <p className="text-[10px] font-black uppercase tracking-widest">{btn.label}</p>
                                       <p className="text-[8px] text-slate-400 font-bold uppercase mt-1">{btn.sub}</p>
                                    </div>
                                 </button>
                               ))}
                            </div>
                        </section>
                    </div>
                  )}
                  
                  {activeTab === 'ai' && (
                    <div className="space-y-8 animate-fade-in-up">
                       {/* Similar to AI tab in CRM but maybe more streamlined */}
                       {selectedStudent.aiAnalyses && selectedStudent.aiAnalyses.length > 0 ? (
                         [...selectedStudent.aiAnalyses].reverse().map((analysis, idx) => (
                           <div key={analysis.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden">
                              <div className="flex items-center gap-4 mb-4">
                                 <Sparkles className="w-6 h-6 text-brand-purple" />
                                 <h4 className="text-xl font-black text-brand-purple italic uppercase tracking-tighter">MİMAR KOÇ DESTEK ANALİZİ</h4>
                              </div>
                              <p className="text-[10px] text-slate-400 font-black uppercase mb-8 border-b pb-4">{new Date(analysis.date).toLocaleString('tr-TR')}</p>
                              
                              <div className="space-y-6">
                                 <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">AI ÖZETİ</span>
                                    <p className="text-sm text-slate-600 font-medium leading-relaxed italic">"{analysis.summary}"</p>
                                 </div>
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-6 bg-red-50/50 rounded-2xl border border-red-100">
                                       <span className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-4 block">KRİTİK RİSKLER</span>
                                       <ul className="space-y-2">
                                          {analysis.keyRisks.map((r, i) => <li key={i} className="text-xs font-bold text-red-900 flex items-center gap-2"><span>•</span> {r}</li>)}
                                       </ul>
                                    </div>
                                    <div className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                                       <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-4 block">GÜÇLÜ KASLAR</span>
                                       <ul className="space-y-2">
                                          {analysis.strengths.map((s, i) => <li key={i} className="text-xs font-bold text-emerald-900 flex items-center gap-2"><span>•</span> {s}</li>)}
                                       </ul>
                                    </div>
                                 </div>
                                 <div className="p-6 bg-brand-purple text-white rounded-2xl shadow-xl">
                                    <span className="text-[10px] font-black text-brand-yellow uppercase tracking-widest mb-4 block">SIRADAKİ GÖRÜŞME ODAĞI</span>
                                    <p className="text-sm font-bold leading-relaxed">"{analysis.nextSessionFocus}"</p>
                                 </div>
                              </div>
                           </div>
                         ))
                       ) : (
                         <div className="p-20 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm opacity-50 italic">AI analizi bulunmamaktadır.</div>
                       )}
                    </div>
                  )}
               </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// Helper for dynamic colors
const statColor: Record<string, string> = {
  purple: 'brand-purple',
  blue: 'blue-500',
  orange: 'brand-orange',
  emerald: 'emerald-500',
  red: 'red-600'
};

const Edit = (props: any) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
);

export default CRM;
