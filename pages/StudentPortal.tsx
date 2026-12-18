
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend
} from 'recharts';
import { 
  ClipboardList, Target, BarChart3, FileText, Send, Plus, 
  CheckCircle2, AlertCircle, TrendingUp, Brain, MessageSquare,
  LogOut, User, School, GraduationCap, Briefcase, Heart, Users, ShieldCheck,
  Star, Zap, Award, Compass, Lightbulb, Sparkles, X, Globe2
} from 'lucide-react';
import { Student, IntroForm, WeeklyTracking, Goal, AIAnalysis } from '../types';
import { analyzeWeeklyProgress } from '../services/geminiService';
import StudentIntroForm from '../components/StudentIntroForm';
import CareerTest from '../components/CareerTest';
import { AbroadCoachingModule } from '../components/yurtDisiKocluk/AbroadCoachingModule';

const StudentPortal: React.FC = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'intro' | 'career-test' | 'weekly' | 'goals' | 'reports' | 'abroad'>('overview');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [introStep, setIntroStep] = useState(1);
  const [introViewMode, setIntroViewMode] = useState<'form' | 'results'>('form');
  const [introData, setIntroData] = useState<Partial<IntroForm>>({});


  // Form States
  const [showIntroForm, setShowIntroForm] = useState(false);
  const [showWeeklyForm, setShowWeeklyForm] = useState(false);
  const [showGoalForm, setShowGoalForm] = useState(false);


  const isAdmin = sessionStorage.getItem('yuka_admin') === 'true';

  useEffect(() => {
    console.log("StudentPortal mounted. Checking session...");
    const data = sessionStorage.getItem('yuka_active_student');
    if (!data) {
      console.log("No student data found, redirecting to BNO");
      navigate('/bno-basari-akademisi?login=true');
      return;
    }
    try {
      const parsedStudent: Student = JSON.parse(data);
      console.log("Student loaded:", parsedStudent.studentName, "Payment:", parsedStudent.paymentStatus);
      setStudent(parsedStudent);
      
      // Payment Check
      if (parsedStudent.paymentStatus !== 'Ödendi') {
        console.log("Payment not completed, redirecting to payment page");
        navigate('/odeme');
        return;
      }
      
      // Initialize intro form data
      if (parsedStudent.introForm) {
        setIntroData(parsedStudent.introForm);
      }
      
      // Cleanup: Remove "YKS kazanmak" goal if it exists (as requested)
      if (parsedStudent.goals && parsedStudent.goals.length > 0) {
        const hasYKS = parsedStudent.goals.some(g => 
          g.baslik.toLowerCase().includes('yks') || 
          g.baslik.toLowerCase().includes('üniversite')
        );
        if (hasYKS) {
          const filteredGoals = parsedStudent.goals.filter(g => 
            !g.baslik.toLowerCase().includes('yks') && 
            !g.baslik.toLowerCase().includes('üniversite')
          );
          const updated = { ...parsedStudent, goals: filteredGoals };
          setStudent(updated);
          sessionStorage.setItem('yuka_active_student', JSON.stringify(updated));
          console.log("Cleanup: YKS related goals removed");
        }
      }
      
      // If intro form is missing, show it
      if (!parsedStudent.introForm || parsedStudent.introForm.status === 'draft') {
        setActiveTab('intro');
        setIntroViewMode('form');
        if (parsedStudent.introForm?.currentStep) {
          setIntroStep(parsedStudent.introForm.currentStep);
        }
      } else {
        setIntroViewMode('results');
      }
    } catch (e) {
      console.error("Error parsing student data", e);
      navigate('/bno-basari-akademisi?login=true');
    }
  }, [navigate]);

  const updateStudentData = (updatedStudent: Student) => {
    setStudent(updatedStudent);
    sessionStorage.setItem('yuka_active_student', JSON.stringify(updatedStudent));
    
    // Sync with CRM data
    const allStudentsRaw = localStorage.getItem('yuka_crm_students');
    if (allStudentsRaw) {
      try {
        const allStudents: Student[] = JSON.parse(allStudentsRaw);
        const updatedList = allStudents.map(s => s.id === updatedStudent.id ? updatedStudent : s);
        localStorage.setItem('yuka_crm_students', JSON.stringify(updatedList));
      } catch (e) {
        console.error("Failed to sync CRM data", e);
      }
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('yuka_active_student');
    navigate('/bno-basari-akademisi?login=true');
  };

  if (!student) return null;

  // --- FORM HANDLERS ---

  const handleIntroSubmit = (data: IntroForm, isDraft = false) => {
    const updatedStudent: Student = {
      ...student,
      introForm: data,
      studentName: data.fullName || student.studentName,
      studentSchool: data.school || student.studentSchool,
      studentGrade: data.grade || student.studentGrade,
      studentAge: data.age || student.studentAge,
      status: isDraft ? 'Draft' : 'Tanışma Dosyası Tamamlandı',
      statusTag: isDraft ? 'Yeni Kayıt' : 'Test Bekleniyor',
    };
    
    updateStudentData(updatedStudent);
    if (!isDraft) {
      setIntroViewMode('results');
      setActiveTab('overview');
    }
  };


  const handleWeeklySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsAnalyzing(true);
    const formData = new FormData(e.currentTarget);
    
    const newTracking: WeeklyTracking = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      haftaNo: (student.weeklyTrackings?.length || 0) + 1,
      akademikSkor: Number(formData.get('akademikSkor')),
      ozGuvenSkor: Number(formData.get('ozGuvenSkor')),
      duygusalSkor: Number(formData.get('duygusalSkor')),
      sosyalSkor: Number(formData.get('sosyalSkor')),
      hedefNetligiSkor: Number(formData.get('hedefNetligiSkor')),
      disiplinSkor: Number(formData.get('disiplinSkor')),
      buHaftakiKazanim: formData.get('buHaftakiKazanim') as string,
      buHaftakiZorluk: formData.get('buHaftakiZorluk') as string,
      hedefTamamlandiMi: formData.get('hedefTamamlandiMi') === 'true',
      nedenTamamlanmadi: formData.get('nedenTamamlanmadi') as string,
      eylemPlani: formData.get('eylemPlani') as string,
    };

    try {
      const analysis = await analyzeWeeklyProgress(
        newTracking,
        student.weeklyTrackings || [],
        student.goals || []
      );

      const updatedStudent: Student = {
        ...student,
        weeklyTrackings: [...(student.weeklyTrackings || []), newTracking],
        aiAnalyses: [...(student.aiAnalyses || []), analysis],
        progressScore: analysis.progressScore,
        riskLevel: analysis.alertLevel === 'high' ? 'Yüksek' : analysis.alertLevel === 'medium' ? 'Orta' : 'Düşük'
      };
      
      updateStudentData(updatedStudent);
      setShowWeeklyForm(false);
    } catch (error) {
      console.error("Analysis failed", error);
      // Still save the tracking even if AI fails
      const updatedStudent: Student = {
        ...student,
        weeklyTrackings: [...(student.weeklyTrackings || []), newTracking],
      };
      updateStudentData(updatedStudent);
      setShowWeeklyForm(false);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApproveGoal = (goalId: string) => {
    if (!student) return;
    const updatedGoals = student.goals?.map(g => 
      g.id === goalId ? { ...g, onayli: true } : g
    );
    updateStudentData({ ...student, goals: updatedGoals || [] });
  };

  const handleDeleteGoal = (goalId: string) => {
    if (!student || !window.confirm('Bu hedefi silmek istediğine emin misin?')) return;
    const updatedGoals = student.goals?.filter(g => g.id !== goalId);
    updateStudentData({ ...student, goals: updatedGoals || [] });
  };

  const handleGoalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newGoal: Goal = {
      id: Math.random().toString(36).substr(2, 9),
      baslik: formData.get('baslik') as string,
      motivasyon: formData.get('motivasyon') as string,
      baslangicTarihi: formData.get('baslangicTarihi') as string,
      bitisTarihi: formData.get('bitisTarihi') as string,
      mevcutDurum: formData.get('mevcutDurum') as string,
      basariKriteri: formData.get('basariKriteri') as string,
      icEngeller: formData.get('icEngeller') as string,
      mikroEylemler: formData.get('mikroEylemler') as string,
      durum: 'Devam Ediyor',
      onayli: false,
    };

    const updatedStudent: Student = {
      ...student,
      goals: [...(student.goals || []), newGoal]
    };
    updateStudentData(updatedStudent);
    setShowGoalForm(false);
  };

  // --- RENDER HELPERS ---

  const renderIntroForm = () => {
    const isCompleted = student.introForm?.status === 'completed' || student.introForm?.status === 'reviewed';

    if (isCompleted && introViewMode === 'results') {
      const form = student.introForm!;
      return (
        <div className="space-y-12 animate-fade-in-up pb-20">
           <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-purple-50 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-32 -mt-32"></div>
             <CheckCircle2 className="w-24 h-24 text-emerald-500 mx-auto mb-8" />
             <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter mb-4">Tanışma Dosyası Tamamlandı</h2>
             <p className="text-slate-500 font-medium max-w-md mx-auto mb-10">Harika! Tanışma dosyanı başarıyla doldurdun. Verdiğin cevaplar gelişim yolculuğun için temel oluşturacak.</p>
             <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => setIntroViewMode('form')}
                  className="bg-slate-100 text-slate-600 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                >
                  CEVAPLARIMI GÖR
                </button>
             </div>
           </div>

            {/* Submitted Answers View */}
            <div className="space-y-12 mb-20 animate-fade-in-up">
              <div className="flex items-center gap-4 mb-4">
                <FileText className="w-8 h-8 text-brand-purple" />
                <h3 className="text-3xl font-black text-brand-purple uppercase italic tracking-tighter">CEVAPLARININ ÖZETİ</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* 1. Kişisel */}
                <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
                  <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4">1. KİŞİSEL BİLGİLER</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ad Soyad</p>
                      <p className="font-bold text-slate-700">{form.fullName}</p>
                    </div>
                    <div className="flex gap-4">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Yaş</p>
                        <p className="font-bold text-slate-700">{form.age}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sınıf</p>
                        <p className="font-bold text-slate-700">{form.grade}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Tanıma */}
                <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
                  <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4">2. KENDİNİ TANIMA</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">3 Kelime</p>
                      <p className="font-bold text-slate-700 leading-relaxed italic">"{form.selfDescriptionThreeWords}"</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">En Sevdiği Özellik</p>
                      <p className="font-bold text-emerald-600 line-clamp-2">{form.favoritePersonalFeature}</p>
                    </div>
                  </div>
                </div>

                {/* 3. Akademik */}
                <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
                  <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4">3. AKADEMİK DURUM</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sevdiği / Zorlandığı Ders</p>
                      <p className="font-bold text-slate-700">{form.favoriteLesson} / {form.difficultLesson}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Başarı Değerlendirmesi</p>
                      <p className="font-bold text-slate-700">{form.successSelfEvaluation}</p>
                    </div>
                  </div>
                </div>

                {/* 4. Hedef */}
                <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
                  <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4">4. HEDEF VE KARİYER</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gelecek Hedefi</p>
                      <p className="font-bold text-brand-purple italic">{form.futureProfession}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Meslek Senin mi?</p>
                      <p className="font-bold text-slate-700">{form.personalGoalCheck}</p>
                    </div>
                  </div>
                </div>

                {/* 5. Zaman */}
                <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
                  <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4">5. ZAMAN YÖNETİMİ</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Telefon Kullanımı</p>
                      <p className="font-bold text-slate-700">{form.dailyPhoneUsage}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Planlama / Erteleme</p>
                      <p className="font-bold text-slate-700">{form.planningHabit} / {form.procrastinationHabit}</p>
                    </div>
                  </div>
                </div>

                {/* 6. Motivasyon */}
                <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
                  <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4">6. MOTİVASYON</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Korku / Güven</p>
                      <p className="font-bold text-slate-700">Korku: {form.fearOfFailure} / Güven: {form.selfConfidence}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sınav Hissiyatı</p>
                      <p className="font-bold text-slate-700 line-clamp-1">{form.examFeeling}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

           <div className="bg-brand-purple text-white p-12 rounded-[4rem] shadow-2xl text-center">
              <Sparkles className="w-12 h-12 text-brand-yellow mx-auto mb-6" />
              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4">GELİŞİM YOLCULUĞUN BAŞLADI</h3>
              <p className="text-white/70 max-w-xl mx-auto mb-8 font-medium">Tanışma dosyanı tamamladın. Şimdi haftalık takip formları ve hedeflerinle ilerlemeye odaklanabilirsin.</p>
           </div>

        </div>
      );
    }

    if (!isCompleted || introViewMode === 'form') {
      return (
        <StudentIntroForm 
          student={student} 
          onSave={handleIntroSubmit} 
          initialData={student.introForm} 
        />
      );
    }
  };

  const renderWeeklyForm = () => (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-3xl rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in-up max-h-[90vh] flex flex-col">
        <div className="bg-brand-orange p-8 text-white flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter">Haftalık Takip Formu</h2>
            <p className="text-white/70 text-sm font-bold uppercase tracking-widest mt-2">Bu haftanı değerlendirelim.</p>
          </div>
          <button onClick={() => setShowWeeklyForm(false)} className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20">✕</button>
        </div>
        <form onSubmit={handleWeeklySubmit} className="p-8 overflow-y-auto space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: 'akademikSkor', label: 'Akademik', icon: '📚' },
              { name: 'ozGuvenSkor', label: 'Özgüven', icon: '🦁' },
              { name: 'duygusalSkor', label: 'Duygusal', icon: '❤️' },
              { name: 'sosyalSkor', label: 'Sosyal', icon: '🤝' },
              { name: 'hedefNetligiSkor', label: 'Hedef Netliği', icon: '🎯' },
              { name: 'disiplinSkor', label: 'Disiplin', icon: '⏰' },
            ].map(field => (
              <div key={field.name} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">{field.icon} {field.label}</label>
                <input type="number" name={field.name} min="1" max="10" defaultValue="7" required className="w-full bg-white border-2 border-slate-200 rounded-xl px-4 py-2 font-black text-brand-purple outline-none focus:border-brand-orange" />
              </div>
            ))}
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Bu Haftaki En Büyük Kazanımın?</label>
              <textarea name="buHaftakiKazanim" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-orange min-h-[80px]" />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Bu Haftaki En Büyük Zorluğun?</label>
              <textarea name="buHaftakiZorluk" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-orange min-h-[80px]" />
            </div>
            <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-xs font-black text-slate-700 uppercase">Haftalık Hedefini Tamamladın mı?</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="hedefTamamlandiMi" value="true" defaultChecked className="accent-brand-orange" />
                  <span className="text-xs font-bold">Evet</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="hedefTamamlandiMi" value="false" className="accent-brand-orange" />
                  <span className="text-xs font-bold">Hayır</span>
                </label>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Gelecek Hafta İçin Aksiyon Planın?</label>
              <textarea name="eylemPlani" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-orange min-h-[80px]" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isAnalyzing}
            className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-4 ${isAnalyzing ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-brand-orange text-white hover:bg-brand-purple'}`}
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-4 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                YAPAY ZEKA ANALİZ EDİYOR...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                RAPORU GÖNDER VE ANALİZ ET
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );

  const renderOverview = () => {
    const lastAnalysis = student.aiAnalyses?.[student.aiAnalyses.length - 1];
    const lastTracking = student.weeklyTrackings?.[student.weeklyTrackings.length - 1];
    
    const izotomiData = [
      { name: 'Akademik', score: lastTracking?.akademikSkor * 10 || 0 },
      { name: 'Özgüven', score: lastTracking?.ozGuvenSkor * 10 || 0 },
      { name: 'Duygusal', score: lastTracking?.duygusalSkor * 10 || 0 },
      { name: 'Sosyal', score: lastTracking?.sosyalSkor * 10 || 0 },
      { name: 'Hedef', score: lastTracking?.hedefNetligiSkor * 10 || 0 },
      { name: 'Disiplin', score: lastTracking?.disiplinSkor * 10 || 0 },
    ];

    const unapprovedGoals = student.goals?.filter(g => !g.onayli && g.durum !== 'Tamamlandı');

    return (
      <div className="space-y-8 animate-fade-in-up">
        {unapprovedGoals && unapprovedGoals.length > 0 && (
          <div className="bg-brand-orange/10 border-2 border-brand-orange p-8 rounded-[3rem] shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 bg-brand-orange text-white rounded-2xl flex items-center justify-center text-3xl shadow-lg ring-4 ring-brand-orange/20">
                🔔
              </div>
              <div>
                <h3 className="text-xl font-black italic tracking-tighter uppercase mb-1 text-brand-orange">
                  BEKLEYEN HEDEFLERİN VAR!
                </h3>
                <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">
                  {unapprovedGoals.length} adet hedefin henüz senin tarafından onaylanmadı.
                </p>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('goals')}
              className="relative z-10 bg-brand-orange text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-purple transition-all shadow-xl"
            >
              HEDEFLERİ İNCELE VE ONAYLA
            </button>
          </div>
        )}

        {(!student.introForm || student.introForm.status === 'draft') && (
          <div className="bg-brand-purple text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl">
                {student.introForm?.status === 'draft' ? '⏳' : '📝'}
              </div>
              <div>
                <h3 className="text-xl font-black italic tracking-tighter uppercase mb-1">
                  {student.introForm?.status === 'draft' ? 'Yarım Kalan Formun Var' : 'Tanışma Dosyanı Tamamla'}
                </h3>
                <p className="text-white/70 text-xs font-bold uppercase tracking-widest">
                  {student.introForm?.status === 'draft' 
                    ? `Adım ${student.introForm.currentStep}'de kalmıştın. Haydi devam edelim!` 
                    : 'Seni daha iyi tanımamız için formu doldurmalısın.'}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('intro')}
              className="relative z-10 bg-brand-yellow text-brand-purple px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-xl"
            >
              {student.introForm?.status === 'draft' ? 'KALDIĞIM YERDEN DEVAM ET' : 'FORMU DOLDURMAYA BAŞLA'}
            </button>
          </div>
        )}

        {student.testStatus !== 'Tamamlandı' && (
          <div className="bg-brand-orange text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl">
                🧭
              </div>
              <div>
                <h3 className="text-xl font-black italic tracking-tighter uppercase mb-1">
                  Kariyer Testini Tamamla
                </h3>
                <p className="text-white/70 text-xs font-bold uppercase tracking-widest">
                  Potansiyelini keşfetmek ve kariyer rotanı çizmek için testi tamamla.
                </p>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('career-test')}
              className="relative z-10 bg-white text-brand-orange px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-purple hover:text-white transition-all shadow-xl"
            >
              TESTİ ŞİMDİ BAŞLAT
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Card */}
          <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] shadow-xl border border-purple-50 relative overflow-hidden">
            <div className="flex justify-between items-start mb-10">
              <div>
                <span className="text-[10px] font-black text-brand-orange uppercase tracking-widest block mb-2">GELİŞİM GRAFİĞİ</span>
                <h3 className="text-3xl font-black text-brand-purple italic uppercase tracking-tighter">İzotomi Denge Çemberi™</h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">İlerleme Skoru</span>
                <p className="text-4xl font-black text-brand-orange italic tracking-tighter">%{student.progressScore || 0}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={izotomiData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} />
                    <Radar
                      name="Denge"
                      dataKey="score"
                      stroke="#f97316"
                      fill="#f97316"
                      fillOpacity={0.5}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                   <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4 flex items-center gap-2">
                     <TrendingUp className="w-4 h-4" /> Son Aksiyon Planı
                   </h4>
                   <p className="text-sm text-slate-600 font-medium italic leading-relaxed">
                     {lastAnalysis?.actionPlan || 'Henüz bir aksiyon planı oluşturulmadı. Haftalık takip formunu doldurarak başlayabilirsin.'}
                   </p>
                </div>
                <div className="bg-brand-purple/5 p-6 rounded-2xl border border-brand-purple/10">
                   <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4 flex items-center gap-2">
                     <MessageSquare className="w-4 h-4" /> Koçun Notu
                   </h4>
                   <p className="text-sm text-brand-purple font-bold italic leading-relaxed">
                     {student.coachNotes || 'Gelişimini yakından takip ediyorum. Harika gidiyorsun!'}
                   </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions & Stats */}
          <div className="space-y-8">
            {isAdmin && (
              <div className="bg-brand-purple text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                <span className="text-[10px] font-black text-brand-yellow uppercase tracking-widest block mb-4 italic">HAFTALIK TAKİP</span>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-6">Yeni Rapor Oluştur</h3>
                <button 
                  onClick={() => setShowWeeklyForm(true)}
                  className="w-full bg-white text-brand-purple py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-orange hover:text-white transition-all shadow-xl flex items-center justify-center gap-3"
                >
                  <Plus className="w-4 h-4" /> FORMU DOLDUR
                </button>
              </div>
            )}

            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-purple-50">
              <span className="text-[10px] font-black text-brand-orange uppercase tracking-widest block mb-6 italic">HEDEFLERİM</span>
              <div className="space-y-4">
                {student.goals?.slice(0, 2).map(goal => (
                  <div key={goal.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${goal.durum === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-600' : 'bg-brand-purple/10 text-brand-purple'}`}>
                      {goal.durum === 'Tamamlandı' ? '✓' : '🎯'}
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs font-black text-brand-purple uppercase tracking-tight truncate">{goal.baslik}</p>
                      <p className="text-[8px] font-bold text-slate-400 uppercase">{goal.durum}</p>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => setActiveTab('goals')}
                  className="w-full py-3 text-[10px] font-black text-brand-purple uppercase tracking-widest hover:text-brand-orange transition-colors"
                >
                  TÜM HEDEFLERİ GÖR →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Motivation Banner */}
        <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="absolute top-0 left-0 w-64 h-64 bg-brand-purple/20 rounded-full blur-3xl -ml-32 -mt-32"></div>
           <div className="relative z-10 max-w-2xl">
              <span className="text-brand-yellow font-black uppercase tracking-[0.4em] text-[10px] block mb-4 italic">HAFTANIN MOTİVASYONU</span>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase leading-tight">"Başarı, her gün tekrarlanan küçük çabaların toplamıdır."</h2>
           </div>
           <div className="relative z-10">
              <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-5xl rotate-6 border border-white/10">✨</div>
           </div>
        </div>
      </div>
    );
  };

  const renderCareerTest = () => {
    if (!student) return null;
    return (
      <div className="animate-fade-in-up">
        <div className="flex items-center gap-4 mb-8">
           <Compass className="w-8 h-8 text-brand-purple" />
           <h2 className="text-3xl font-black text-brand-purple italic uppercase tracking-tighter">BNO Kariyer Testi™</h2>
        </div>
        <CareerTest 
          student={student} 
          onComplete={(updated) => updateStudentData(updated)} 
        />
      </div>
    );
  };

  const SUGGESTED_GOALS = [
    { title: 'ZAMAN YÖNETİMİ', desc: 'Günlük planlama alışkanlığı kazanmak ve ertelemeyi bırakmak.', icon: '⏰', motivation: 'Zamanımı etkili yöneterek hayallerime daha hızlı ulaşmak istiyorum.', criteria: '30 gün boyunca kesintisiz planlı yaşamak.' },
    { title: 'HIZLI OKUMA', desc: 'Okuma hızını ve anlama oranını %50 artırmak.', icon: '📖', motivation: 'Daha az zamanda daha çok bilgi edinmek ve paragraf sorularında hızlanmak.', criteria: 'Dakikada okunan kelime sayısının 150\'den 300\'e çıkması.' },
    { title: 'SORU BARAJI', desc: 'Haftalık 500 soru çözme hedefine ulaşmak.', icon: '📝', motivation: 'Pratiğimi artırarak hata payımı minimize etmek.', criteria: 'Haftalık raporlarda 500+ soru görülmesi.' },
    { title: 'ODAKLANMA GÜCÜ', desc: 'Pomodoro tekniği ile kesintisiz çalışma seansları yapmak.', icon: '🧠', motivation: 'Derin çalışma (Deep Work) kapasitemi geliştirerek verimimi artırmak.', criteria: 'Günde en az 4 derin çalışma seansı tamamlamak.' },
    { title: 'ZİHİN HARİTALARI', desc: 'Not tutarken zihin haritası yöntemini kullanmak.', icon: '🗺️', motivation: 'Bilgileri daha kalıcı hale getirmek ve görsel hafızamı kullanmak.', criteria: 'Her ünite sonunda 1 özet zihin haritası çıkarmak.' },
    { title: 'DÜZENLİ TEKRAR', desc: '24 saat, 7 gün ve 30 gün kuralına göre tekrar yapmak.', icon: '🔄', motivation: 'Öğrendiğim bilgilerin unutulmasını engellemek.', criteria: 'Tekrar çizelgesinin %100 doluluğu.' },
    { title: 'KİTAP DÜSTURU', desc: 'Her ay gelişim odaklı en az 2 kitap bitirmek.', icon: '📚', motivation: 'Vizyonumu genişletmek ve kelime dağarcığımı artırmak.', criteria: 'Her ayın sonunda 2 kitap özeti yazmak.' },
    { title: 'UYKU KALİTESİ', desc: 'Her gün aynı saatte uyamak ve uyanmak.', icon: '🌙', motivation: 'Bilişsel performansımı ve enerjimi zirvede tutmak.', criteria: 'Haftanın 6 günü saat 07:00\'de uyanmak.' },
    { title: 'TEKNOLOJİ DİYETİ', desc: 'Günde maksimum 1 saat sosyal medya kullanımı.', icon: '📱', motivation: 'Ekran bağımlılığından kurtulup gerçek hayata odaklanmak.', criteria: 'Ekran süresi raporunda sosyal medyanın 1 saat altında olması.' },
    { title: 'HOBİ VE DENGESİ', desc: 'Haftada en az 2 saat bir hobiye vakit ayırmak.', icon: '🎨', motivation: 'Mental sağlığımı korumak ve stresimi yönetmek.', criteria: 'Haftada 1 gün hobi günlüğü tutmak.' },
  ];

  const handleAddSuggestedGoal = (suggested: typeof SUGGESTED_GOALS[0]) => {
    if (!student) return;
    
    // Check if already added
    if (student.goals?.some(g => g.baslik === suggested.title)) {
      alert('Bu hedef zaten listenizde bulunuyor.');
      return;
    }

    const today = new Date();
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);

    const newGoal: Goal = {
      id: Math.random().toString(36).substr(2, 9),
      baslik: suggested.title,
      motivasyon: suggested.motivation,
      baslangicTarihi: today.toISOString().split('T')[0],
      bitisTarihi: nextMonth.toISOString().split('T')[0],
      mevcutDurum: 'Başlangıç aşamasındayım.',
      basariKriteri: suggested.criteria,
      icEngeller: 'Alışkanlık değişikliği zorluğu.',
      mikroEylemler: '1. Çizelge oluştur. 2. İlk adımı hemen bugün at. 3. Haftalık kontrol yap.',
      durum: 'Devam Ediyor',
      onayli: true, // Suggested goals are pre-approved
    };

    updateStudentData({
      ...student,
      goals: [...(student.goals || []), newGoal]
    });
  };

  const renderGoals = () => (
    <div className="space-y-12 animate-fade-in-up pb-20">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-brand-purple italic uppercase tracking-tighter">HEDEFLERİM</h2>
      </div>

      {student.goals && student.goals.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {student.goals?.map(goal => (
            <div key={goal.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-purple-50 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${goal.durum === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-600' : 'bg-brand-purple/10 text-brand-purple'}`}>
                  {goal.durum === 'Tamamlandı' ? '🏆' : '🎯'}
                </div>
                <div className="flex gap-2">
                  <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest ${goal.durum === 'Tamamlandı' ? 'bg-emerald-50 text-emerald-600' : 'bg-brand-purple/10 text-brand-purple'}`}>
                    {goal.durum}
                  </span>
                  <button 
                    onClick={() => handleDeleteGoal(goal.id)}
                    className="w-8 h-8 bg-red-50 text-red-500 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm"
                    title="Hedefi Sil"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter mb-4">{goal.baslik}</h3>
              <p className="text-xs text-slate-500 font-medium italic mb-6 line-clamp-2">"{goal.motivasyon}"</p>
              
              <div className="space-y-4 mt-auto">
                {!goal.onayli && goal.durum !== 'Tamamlandı' && (
                  <button 
                    onClick={() => handleApproveGoal(goal.id)}
                    className="w-full py-4 bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> HEDEFİ ONAYLA VE HATIRLATICYI KAPAT
                  </button>
                )}
                <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase">
                  <span>Bitiş Tarihi</span>
                  <span className="text-brand-purple">{new Date(goal.bitisTarihi).toLocaleDateString('tr-TR')}</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${goal.durum === 'Tamamlandı' ? 'w-full bg-emerald-500' : 'w-1/2 bg-brand-orange'}`}></div>
                </div>
                <button className="w-full py-3 bg-slate-50 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">DETAYLARI GÖR</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Suggested Goals Section */}
      <div className="mt-20">
        <div className="flex items-center gap-4 mb-10">
          <Sparkles className="w-8 h-8 text-brand-orange" />
          <h3 className="text-2xl font-black text-brand-purple italic uppercase tracking-tighter">ÖNERİLEN HEDEFLER</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SUGGESTED_GOALS.map((suggested, index) => {
            const isAdded = student.goals?.some(g => g.baslik === suggested.title);
            return (
              <div key={index} className="bg-slate-50 p-8 rounded-[2.5rem] border-2 border-dashed border-slate-200 group hover:border-brand-orange/30 hover:bg-white transition-all flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
                    {suggested.icon}
                  </div>
                  {isAdded && (
                    <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">Eklendi ✓</span>
                  )}
                </div>
                <h4 className="text-lg font-black text-brand-purple uppercase italic leading-tight mb-2">{suggested.title}</h4>
                <p className="text-xs text-slate-500 font-medium mb-6 flex-grow">{suggested.desc}</p>
                <button 
                  onClick={() => handleAddSuggestedGoal(suggested)}
                  disabled={isAdded}
                  className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md ${isAdded ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-white text-brand-purple border border-brand-purple hover:bg-brand-purple hover:text-white'}`}
                >
                  {isAdded ? 'LİSTENE EKLENDİ' : 'HEDEFİ LİSTEME EKLE'}
                </button>
              </div>
            );
          })}
        </div>
      </div>


      {showGoalForm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in-up max-h-[90vh] flex flex-col">
            <div className="bg-brand-purple p-8 text-white flex justify-between items-center">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter">YENİ HEDEF EKLE</h2>
              <button onClick={() => setShowGoalForm(false)} className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20">✕</button>
            </div>
            <form onSubmit={handleGoalSubmit} className="p-8 overflow-y-auto space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Hedef Başlığı</label>
                <input name="baslik" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-purple" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Neden Bu Hedefi İstiyorsun? (Motivasyon)</label>
                <textarea name="motivasyon" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-purple min-h-[80px]" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Başlangıç</label>
                  <input type="date" name="baslangicTarihi" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-purple" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Hedef Tarih</label>
                  <input type="date" name="bitisTarihi" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-purple" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Başarı Kriterin Nedir? (Nasıl Anlayacağız?)</label>
                <input name="basariKriteri" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-purple" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Mikro Eylemler (İlk 3 Adım)</label>
                <textarea name="mikroEylemler" placeholder="1. ... 2. ... 3. ..." required className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold outline-none focus:border-brand-purple min-h-[80px]" />
              </div>
              <button type="submit" className="w-full bg-brand-purple text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all">HEDEFİ KAYDET</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20 selection:bg-brand-purple selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Portal Header */}
        <header className="bg-white rounded-[3.5rem] p-10 md:p-16 shadow-2xl border border-purple-50 mb-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
            <div className="flex items-center gap-8">
              <div className="w-24 h-24 bg-brand-purple text-white rounded-3xl flex items-center justify-center text-4xl font-black italic shadow-2xl rotate-3 uppercase">
                {student.studentName.charAt(0)}
              </div>
              <div>
                <span className="text-brand-orange font-black uppercase tracking-[0.4em] text-[10px] block mb-2">ÖĞRENCİ KOKPİTİ</span>
                <h1 className="text-4xl md:text-5xl font-black text-brand-purple uppercase italic tracking-tighter leading-none">Hoş Geldin, <br/>{student.studentName}</h1>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> SİSTEME GİRİŞ YAPILDI
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
               <button onClick={handleLogout} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs tracking-widest hover:bg-brand-orange transition-all shadow-xl flex items-center gap-2">
                 <LogOut className="w-4 h-4" /> GÜVENLİ ÇIKIŞ
               </button>
            </div>
          </div>
        </header>

        <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
           {[
             { id: 'overview', label: 'GENEL BAKIŞ', icon: <BarChart3 className="w-4 h-4" /> },
             { id: 'intro', label: 'TANIŞMA DOSYASI', icon: <FileText className="w-4 h-4" /> },
             { id: 'career-test', label: 'KARİYER TESTİ', icon: <Compass className="w-4 h-4" /> },
             { id: 'abroad', label: 'YURT DIŞI HAZIRLIK (17 ADIM)', icon: <Globe2 className="w-4 h-4" /> },
             { id: 'reports', label: 'ANALİZ RAPORLARIM', icon: <FileText className="w-4 h-4" /> },
             isAdmin && { id: 'weekly', label: 'HAFTALIK TAKİP', icon: <ClipboardList className="w-4 h-4" /> },
             { id: 'goals', label: 'HEDEFLERİM', icon: <Target className="w-4 h-4" /> },
           ].filter((tab): tab is { id: string, label: string, icon: React.ReactNode } => !!tab).map(tab => (
             <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-3 px-8 py-5 rounded-2xl font-black text-xs tracking-widest transition-all whitespace-nowrap shadow-xl ${activeTab === tab.id ? 'bg-brand-purple text-white' : 'bg-white text-slate-400 hover:text-brand-purple'}`}
             >
               {tab.icon}
               {tab.label}
             </button>
           ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'intro' && renderIntroForm()}
          {activeTab === 'career-test' && renderCareerTest()}

          {activeTab === 'weekly' && (
            <div className="space-y-8 animate-fade-in-up">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-brand-purple italic uppercase tracking-tighter">Haftalık Takip Geçmişi</h2>
                <button 
                  onClick={() => setShowWeeklyForm(true)}
                  className="bg-brand-orange text-white px-8 py-4 rounded-2xl font-black text-xs tracking-widest hover:bg-brand-purple transition-all shadow-xl flex items-center gap-3"
                >
                  <Plus className="w-4 h-4" /> YENİ RAPOR EKLE
                </button>
              </div>
              
              <div className="space-y-6">
                {student.weeklyTrackings?.length ? student.weeklyTrackings.slice().reverse().map((track, idx) => (
                  <div key={track.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-purple-50 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex flex-col items-center justify-center border border-slate-100">
                        <span className="text-[8px] font-black text-slate-400 uppercase">HAFTA</span>
                        <span className="text-2xl font-black text-brand-purple">{track.haftaNo}</span>
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{new Date(track.date).toLocaleDateString('tr-TR')}</p>
                        <h4 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">Haftalık Değerlendirme</h4>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-center px-4 py-2 bg-emerald-50 rounded-xl border border-emerald-100">
                        <p className="text-[8px] font-black text-emerald-600 uppercase">Akademik</p>
                        <p className="text-lg font-black text-emerald-700">{track.akademikSkor}/10</p>
                      </div>
                      <div className="text-center px-4 py-2 bg-brand-orange/5 rounded-xl border border-brand-orange/10">
                        <p className="text-[8px] font-black text-brand-orange uppercase">Duygusal</p>
                        <p className="text-lg font-black text-brand-orange">{track.duygusalSkor}/10</p>
                      </div>
                    </div>
                    <button className="bg-slate-900 text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-purple transition-all">DETAYI GÖR</button>
                  </div>
                )) : (
                  <div className="bg-white p-20 rounded-[3.5rem] shadow-2xl border border-purple-50 text-center">
                    <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">📝</div>
                    <h3 className="text-xl font-black text-brand-purple uppercase italic mb-2 tracking-tighter">Henüz Raporun Yok</h3>
                    <p className="text-slate-400 font-medium mb-8">Haftalık gelişimini takip etmek için ilk raporunu oluşturabilirsin.</p>
                    <button onClick={() => setShowWeeklyForm(true)} className="bg-brand-orange text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-xl">İLK RAPORU OLUŞTUR</button>
                  </div>
                )}
              </div>
            </div>
          )}
          {activeTab === 'goals' && renderGoals()}
          {activeTab === 'reports' && (
            <div className="animate-fade-in-up">
              {student.fullReport ? (
                <div className="bg-white rounded-[3.5rem] shadow-2xl border border-purple-50 p-12 md:p-20 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                   <div className="text-center max-w-2xl mx-auto mb-16">
                      <span className="text-brand-orange font-black uppercase tracking-[0.4em] text-[10px] block mb-4 italic">BNO DENGE VE KİMLİK ANALİZİ™</span>
                      <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter leading-none mb-4">Karakter ve Yetenek Analiz Raporu</h2>
                      <p className="text-slate-500 font-medium">Bu rapor Eğitsel İşler Akademisi analiz sistemi tarafından oluşturulmuştur.</p>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                      <div className="space-y-10">
                         <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                            <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-6">BASKIN TİP</h4>
                            <p className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter mb-4">{student.enneagramResult}</p>
                            <p className="text-slate-600 font-medium italic leading-relaxed">"{student.fullReport.beliefStructure}"</p>
                         </div>

                         <div className="space-y-6">
                            <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest">GÜÇLÜ YÖNLER</h4>
                            <div className="flex flex-wrap gap-3">
                               {student.fullReport.strengths?.map((s: string, i: number) => (
                                 <span key={i} className="px-5 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black uppercase">{s}</span>
                               ))}
                            </div>
                         </div>
                      </div>

                      <div className="space-y-10">
                         <div className="bg-brand-purple text-white p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                            <h4 className="text-xs font-black text-brand-yellow uppercase tracking-widest mb-6">ÖNERİLEN MESLEK GRUPLARI</h4>
                            <div className="space-y-3">
                               {student.fullReport.suggestions?.map((s: string, i: number) => (
                                 <div key={i} className="flex items-center gap-4 bg-white/10 p-4 rounded-xl border border-white/10">
                                    <span className="text-brand-yellow">🦋</span>
                                    <span className="font-bold uppercase text-sm">{s}</span>
                                 </div>
                               ))}
                            </div>
                         </div>

                         <div className="space-y-6">
                            <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest">30 GÜNLÜK AKSİYON PLANI</h4>
                            <p className="text-slate-600 leading-relaxed font-medium italic bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">{student.fullReport.actionPlan}</p>
                         </div>
                      </div>
                   </div>
                </div>
              ) : (
                <div className="bg-white p-20 rounded-[3.5rem] shadow-2xl border border-purple-50 text-center">
                   <div className="w-24 h-24 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center text-5xl mx-auto mb-8 animate-pulse">?</div>
                   <h3 className="text-3xl font-black text-brand-purple uppercase italic tracking-tighter mb-4">Henüz Analiz Tamamlanmadı</h3>
                   <p className="text-slate-400 font-medium max-w-md mx-auto mb-10">Karakter ve yetenek analizini tamamladığında burada profesyonel bir gelecek raporu göreceksin.</p>
                   <button onClick={() => navigate('/enneagram')} className="bg-brand-purple text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all">ANALİZE BAŞLA</button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'abroad' && student && (
            <div className="animate-fade-in-up">
              <AbroadCoachingModule
                currentStudent={{
                  id: student.id,
                  studentName: student.studentName,
                  studentEmail: student.studentEmail || '',
                  studentPhone: student.studentPhone || '',
                  studentSchool: student.studentSchool || '',
                  studentGrade: student.studentGrade || '',
                  parentName: student.parentName || '',
                  parentPhone: student.parentPhone || '',
                  targetMajor: student.targetMajor || '',
                  targetCountry: student.targetCountry || '',
                  status: 'Aktif',
                  programType: 'Yurt Dışı Üniversite Hazırlık',
                  registrationDate: new Date().toISOString().split('T')[0]
                }}
              />
            </div>
          )}
        </div>

        {/* Modals */}
        {showWeeklyForm && renderWeeklyForm()}
      </div>
    </div>
  );
};

export default StudentPortal;
