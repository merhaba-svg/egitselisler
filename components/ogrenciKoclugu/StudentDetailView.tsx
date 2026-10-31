import React, { useState } from 'react';
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  School, 
  Target, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  BookOpen, 
  FileText, 
  Sparkles, 
  BarChart2, 
  CheckSquare, 
  CalendarDays, 
  GraduationCap, 
  Compass, 
  MessageSquare,
  Paperclip,
  Share2,
  Printer,
  HeartHandshake,
  Globe2,
  Trash2
} from 'lucide-react';
import { 
  ExtendedCoachingStudent, 
  StudentDetailTabKey,
  DetailedCoachingSession,
  StudentDetailedGoal,
  StudentDetailedTask,
  WeeklyPlanSlot,
  AcademicCourseRecord,
  DetailedExamRecord
} from './types';
import { DEFAULT_TWELVE_WEEK_PROGRAM } from './constants';
import { AbroadCoachingModule } from '../yurtDisiKocluk/AbroadCoachingModule';

interface StudentDetailViewProps {
  student?: ExtendedCoachingStudent;
  onBack: () => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
  onDeleteStudent?: (id: string) => void;
}

export const StudentDetailView: React.FC<StudentDetailViewProps> = ({
  student,
  onBack,
  onUpdateStudent,
  onDeleteStudent
}) => {
  const [activeTab, setActiveTab] = useState<StudentDetailTabKey>('GENEL_BAKIS');

  if (!student) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        <p className="mb-4">Öğrenci bulunamadı veya seçilmedi.</p>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
        >
          Öğrenci Listesine Dön
        </button>
      </div>
    );
  }

  // Quick helper metrics
  const sessions = student.detailedSessions || [];
  const goals = student.detailedGoals || [];
  const tasks = student.detailedTasks || [];
  const weeklySlots = student.weeklyPlanSlots || [];
  const academicRecords = student.academicRecords || [];
  const exams = student.detailedExams || [];
  const twelveWeekProg = student.twelveWeekProgress || [];

  const completedGoals = goals.filter(g => g.status === 'Tamamlandı').length;
  const completedTasks = tasks.filter(t => t.status === 'Tamamlandı').length;
  const completedSlots = weeklySlots.filter(s => s.isCompleted).length;
  const adherenceRate = weeklySlots.length > 0 ? Math.round((completedSlots / weeklySlots.length) * 100) : 80;
  const completedWeeksCount = twelveWeekProg.filter(w => w.isCompleted).length;

  const tabsConfig: { id: StudentDetailTabKey; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { id: 'GENEL_BAKIS', label: '1. Genel Bakış', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'PROFIL_ILETISIM', label: '2. Profil & İletişim', icon: <Phone className="w-3.5 h-3.5" /> },
    { id: 'KOCLUK_GORUSMELERI', label: '3. Koçluk Görüşmeleri', icon: <Calendar className="w-3.5 h-3.5" />, badge: sessions.length },
    { id: 'HEDEFLER', label: '4. Hedefler', icon: <Target className="w-3.5 h-3.5" />, badge: goals.length },
    { id: 'GOREVLER_ODEVLER', label: '5. Görevler / Ödevler', icon: <CheckSquare className="w-3.5 h-3.5" />, badge: tasks.filter(t => t.status !== 'Tamamlandı').length },
    { id: 'HAFTALIK_PLAN', label: '6. Haftalık Plan', icon: <CalendarDays className="w-3.5 h-3.5" />, badge: `%${adherenceRate}` },
    { id: 'AKADEMIK_TAKIP', label: '7. Akademik Takip', icon: <GraduationCap className="w-3.5 h-3.5" />, badge: academicRecords.length },
    { id: 'DENEME_SINAVLARI', label: '8. Deneme Sınavları', icon: <BarChart2 className="w-3.5 h-3.5" />, badge: exams.length },
    { id: 'HATA_ANALIZI', label: '9. 8 Hata Türü Analizi', icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { id: 'VELI_GORUSMELERI', label: '10. Veli Görüşmeleri', icon: <HeartHandshake className="w-3.5 h-3.5" /> },
    { id: 'KOC_NOTLARI', label: '11. Koç Notları', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'GELISIM_RAPORU', label: '12. Gelişim Raporu', icon: <Award className="w-3.5 h-3.5" /> },
    { id: 'POTANSIYEL_HARITASI', label: '13. Potansiyel Haritası', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'ONIKI_HAFTALIK_PROGRAM', label: '14. 12 Haftalık Program', icon: <Sparkles className="w-3.5 h-3.5" />, badge: `${completedWeeksCount}/12` },
    { id: 'DOSYALAR_KAYNAKLAR', label: '15. Dosyalar & Kaynaklar', icon: <Paperclip className="w-3.5 h-3.5" /> },
    { id: 'YURT_DISI_KOCLUK', label: '16. Yurt Dışı Üniversite Hazırlık', icon: <Globe2 className="w-3.5 h-3.5" />, badge: '17 Adım' },
  ];

  return (
    <div id="student-detail-view" className="space-y-6">
      
      {/* Top Bar with Back Button & Identity Card */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            title="Öğrenci Listesine Dön"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center font-black text-base shadow-sm">
              {student.studentName.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black text-slate-900 tracking-tight">
                  {student.studentName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-orange-100 text-orange-800 border border-orange-200">
                  {student.programType}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">
                {student.studentGrade} • {student.schoolName || 'Okul Belirtilmedi'} • Koç: <strong className="text-slate-800">{student.assignedCoach || 'Erdem Yuca'}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Quick Highlights */}
        <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 text-xs">
          <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/70">
            <span className="text-slate-400 block text-[10px] font-bold">Öncelikli Konu</span>
            <span className="font-extrabold text-slate-800">{student.thisWeekPriority || 'Öz Disiplin Takibi'}</span>
          </div>

          <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/70">
            <span className="text-slate-400 block text-[10px] font-bold">Sonraki Görüşme</span>
            <span className="font-black text-orange-600">{student.nextSessionDate || 'Haftaya Planlandı'}</span>
          </div>

          {onDeleteStudent && (
            <button
              onClick={() => onDeleteStudent(student.id)}
              className="flex items-center gap-1.5 px-3 py-2 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Öğrenciyi ve tüm kayıtlarını sil"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Öğrenciyi Sil</span>
            </button>
          )}
        </div>
      </div>

      {/* 15 Tabs Scrollable Nav Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-1.5 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1 min-w-max">
          {tabsConfig.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-black ${
                    isActive ? 'bg-orange-700 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTENT CONTAINER */}
      <div className="transition-all">
        
        {/* 1. GENEL BAKIŞ */}
        {activeTab === 'GENEL_BAKIS' && (
          <div className="space-y-5">
            
            {/* Top Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-400 font-bold text-[10px] block uppercase">Görüşme Sayısı</span>
                <span className="text-2xl font-black text-slate-900 mt-1 block">{sessions.length} Oturum</span>
                <span className="text-[11px] text-slate-500 font-semibold">Son: {student.lastSessionDate || '-'}</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-400 font-bold text-[10px] block uppercase">Hedef Başarısı</span>
                <span className="text-2xl font-black text-emerald-600 mt-1 block">{completedGoals} / {goals.length}</span>
                <span className="text-[11px] text-emerald-700 font-semibold">Aktif olarak sürüyor</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-400 font-bold text-[10px] block uppercase">Plan Uyumu</span>
                <span className="text-2xl font-black text-orange-600 mt-1 block">%{adherenceRate}</span>
                <span className="text-[11px] text-orange-800 font-semibold">{completedSlots} blok uygulandı</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-400 font-bold text-[10px] block uppercase">12 Hafta Müfredatı</span>
                <span className="text-2xl font-black text-slate-900 mt-1 block">{completedWeeksCount} / 12</span>
                <span className="text-[11px] text-slate-500 font-semibold">Modüler ilerleme</span>
              </div>
            </div>

            {/* Current State & Priorities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                  <Target className="w-4 h-4 text-orange-600" />
                  <span>Öğrencinin Mevcut Durumu & Hedef Rotası</span>
                </div>

                <div className="space-y-2 text-slate-700 leading-relaxed font-medium">
                  <p>
                    <strong>Hedef Okul / Bölüm:</strong> {student.targetSchoolOrDepartment || 'Belirtilmedi'}
                  </p>
                  <p>
                    <strong>Mevcut Durum Özeti:</strong> {student.initialNotes || 'Öğrenci koçluk sürecine istekli ve gelişime açık başladı.'}
                  </p>
                  <p>
                    <strong>Öğrenme Stili:</strong> {student.learningStyle || 'Görsel'} • <strong>Motivasyon:</strong> {student.motivationSource || 'İçsel Motivasyon'}
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                  <Sparkles className="w-4 h-4 text-orange-600" />
                  <span>Güçlü Yönler & Gelişim Alanları</span>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                    <span className="font-extrabold text-emerald-900 block text-[11px]">Güçlü Yönler:</span>
                    <p className="text-slate-700 font-medium mt-0.5">{student.strengths || 'Hızlı kavrama, yüksek algı ve kararlılık.'}</p>
                  </div>

                  <div className="p-3 bg-orange-50/70 rounded-xl border border-orange-100">
                    <span className="font-extrabold text-orange-950 block text-[11px]">Gelişim Alanları (Odak):</span>
                    <p className="text-slate-700 font-medium mt-0.5">{student.growthAreas || 'Ertelemeyi kırma ve soru çözümünde süre tutma.'}</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 2. PROFIL VE İLETİŞİM */}
        {activeTab === 'PROFIL_ILETISIM' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6 text-xs max-w-3xl">
            <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-3">
              Öğrenci & Aile İletişim Bilgileri
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <span className="font-black text-slate-800 text-xs block">Öğrenci Bilgileri</span>
                <p><strong>Ad Soyad:</strong> {student.studentName}</p>
                <p><strong>Sınıf:</strong> {student.studentGrade}</p>
                <p><strong>Okul:</strong> {student.schoolName}</p>
                <p><strong>Telefon:</strong> {student.studentPhone || '-'}</p>
                <p><strong>E-posta:</strong> {student.studentEmail || '-'}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <span className="font-black text-slate-800 text-xs block">Veli Bilgileri</span>
                <p><strong>Veli Adı:</strong> {student.parentName || '-'}</p>
                <p><strong>Yakınlık:</strong> {student.parentRelation || 'Anne / Baba'}</p>
                <p><strong>Veli Telefonu:</strong> {student.parentPhone || '-'}</p>
                <p><strong>Veli E-postası:</strong> {student.parentEmail || '-'}</p>
              </div>
            </div>

            <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
              <span className="font-bold text-orange-900 block text-xs mb-1">Danışman & Koç Bilgisi</span>
              <p className="text-slate-700">
                Bu öğrencinin gelişim takibi <strong>{student.assignedCoach || 'Erdem Yuca'}</strong> tarafından yürütülmektedir.
              </p>
            </div>
          </div>
        )}

        {/* 3. KOÇLUK GÖRÜŞMELERİ */}
        {activeTab === 'KOCLUK_GORUSMELERI' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900">Görüşme Kayıtları ({sessions.length})</h3>
            </div>
            {sessions.map((ses, i) => (
              <div key={ses.id} className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-black text-slate-900">#{ses.sessionNo || (i + 1)} • {ses.topic}</span>
                  <span className="text-slate-500">{ses.date} • {ses.durationMinutes} dk</span>
                </div>
                <p><strong>Durum:</strong> {ses.studentCurrentState}</p>
                <p><strong>Farkındalık:</strong> {ses.studentSelfAwareness}</p>
                <p><strong>Öncelik:</strong> {ses.thisWeekPriority}</p>
              </div>
            ))}
          </div>
        )}

        {/* 4. HEDEFLER */}
        {activeTab === 'HEDEFLER' && (
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900">Öğrenci Hedefleri ({goals.length})</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {goals.map(g => (
                <div key={g.id} className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded text-[10px]">{g.goalType}</span>
                    <span className="font-bold text-slate-600">%{g.progressPercentage}</span>
                  </div>
                  <h4 className="font-black text-slate-900 text-sm">{g.title}</h4>
                  <p className="text-slate-600 italic">"{g.reason}"</p>
                  <p className="text-slate-500 text-[11px]">Hedef Tarihi: {g.targetDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. GÖREVLER / ÖDEVLER */}
        {activeTab === 'GOREVLER_ODEVLER' && (
          <div className="space-y-3 text-xs">
            <h3 className="text-sm font-black text-slate-900">Görev Takibi ({tasks.length})</h3>
            {tasks.map(t => (
              <div key={t.id} className="p-3.5 bg-white rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="font-black text-slate-900">{t.title}</h4>
                  <p className="text-slate-500 text-[11px]">{t.category} • Son Tarih: {t.dueDate}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                  t.status === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-900'
                }`}>
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* 6. HAFTALIK ÇALIŞMA PLANI */}
        {activeTab === 'HAFTALIK_PLAN' && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900">Haftalık Saatlik Bloklar ({weeklySlots.length})</h3>
              <span className="text-orange-600 font-black">Uygulama Oranı: %{adherenceRate}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {weeklySlots.map(s => (
                <div key={s.id} className={`p-3 rounded-xl border ${s.isCompleted ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-200'}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{s.day}</span>
                    <span className="text-[10px] text-slate-500">{s.startTime} - {s.endTime}</span>
                  </div>
                  <p className="font-extrabold text-slate-900 mt-1">{s.plannedActivity}</p>
                  <span className="text-[10px] font-bold text-slate-400 mt-1 block">{s.isCompleted ? '✓ Tamamlandı' : 'Bekliyor'}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. AKADEMİK TAKİP */}
        {activeTab === 'AKADEMIK_TAKIP' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-sm font-black text-slate-900">Ders Bazlı Akademik Gelişim</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {academicRecords.map(r => (
                <div key={r.id} className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-slate-900 text-sm">{r.subject}</span>
                    <span className="font-bold text-orange-600">{r.currentLevel}</span>
                  </div>
                  <p><strong>Hedef:</strong> {r.targetLevel}</p>
                  <p><strong>Son Not:</strong> {r.lastExamScore} / 100</p>
                  <p><strong>Konu Eksikleri:</strong> {r.missingTopics.join(', ') || 'Yok'}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. DENEME SINAVLARI & 9. HATA ANALİZİ */}
        {(activeTab === 'DENEME_SINAVLARI' || activeTab === 'HATA_ANALIZI') && (
          <div className="space-y-4 text-xs">
            <h3 className="text-sm font-black text-slate-900">Kayıtlı Deneme Sınavları & 8 Hata Türü Teşhisi</h3>
            {exams.map(ex => (
              <div key={ex.id} className="p-4 bg-white rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-black text-slate-900">{ex.examName} ({ex.examType})</span>
                  <span className="text-orange-600 font-black text-sm">{ex.totalNet} Toplam Net</span>
                </div>
                <div className="flex items-center gap-4 text-[11px] text-slate-600">
                  <span>Türkçe: {ex.turkishNet}</span>
                  <span>Matematik: {ex.mathNet}</span>
                  <span>Fen: {ex.scienceNet}</span>
                  <span>Sosyal: {ex.socialNet}</span>
                </div>
                {ex.errorAnalysis && ex.errorAnalysis.length > 0 && (
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="font-bold text-slate-800 block text-[11px] mb-1">Hata Analizi:</span>
                    {ex.errorAnalysis.map((err, i) => (
                      <p key={i} className="text-slate-600">
                        • Soru #{err.questionNo} ({err.subject}): <strong className="text-orange-800">{err.errorReason}</strong> - {err.note}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 10. VELİ GÖRÜŞMELERİ */}
        {activeTab === 'VELI_GORUSMELERI' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 text-xs space-y-3">
            <h3 className="text-sm font-black text-slate-900">Veli İletişim & Görüşme Notları</h3>
            <p className="text-slate-600 leading-relaxed">
              Veli ile aylık periyodik bilgilendirmeler yapılmış, evdeki çalışma ortamının desteklenmesi konusunda tam mutabakat sağlanmıştır. Öğrencinin dijital cihaz kullanımı veli desteğiyle sınırlanmıştır.
            </p>
          </div>
        )}

        {/* 11. KOÇ NOTLARI */}
        {activeTab === 'KOC_NOTLARI' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 text-xs space-y-3">
            <h3 className="text-sm font-black text-slate-900">Koçun Özel Gözlem Notları (Öğrenciye Kapalı)</h3>
            <p className="text-slate-600 leading-relaxed">
              Öğrenci, dış baskı gördüğünde içine kapanma eğilimi gösteriyor. Başarı odaklı teşvik yerine "çaba ve istikrar" odaklı geri bildirim verildiğinde motivasyonu 2 kat artıyor. 12 haftalık programın 4. haftasındaki ertelemeyi kırma protokolü çok iyi sonuç verdi.
            </p>
          </div>
        )}

        {/* 12. GELİŞİM RAPORU */}
        {activeTab === 'GELISIM_RAPORU' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 text-xs space-y-4 max-w-2xl">
            <h3 className="text-sm font-black text-slate-900">Bütünsel Gelişim Karnesi</h3>
            <p className="text-slate-700 leading-relaxed">
              Öğrenci koçluk sürecinin başından bu yana haftalık plan uygulama oranını %40 seviyesinden %{adherenceRate} seviyesine çıkarmış, sınav denemelerinde dikkat hatalarını %60 oranında azaltmıştır.
            </p>
          </div>
        )}

        {/* 13. POTANSİYEL HARİTASI */}
        {activeTab === 'POTANSIYEL_HARITASI' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 text-xs space-y-3">
            <h3 className="text-sm font-black text-slate-900">Potansiyel & Mizaç Profili</h3>
            <p><strong>Öğrenme Stili:</strong> {student.learningStyle}</p>
            <p><strong>Motivasyon Kaynağı:</strong> {student.motivationSource}</p>
            <p><strong>İlgi Alanları:</strong> {student.interestsAndHobbies || 'Satranç, Spor, Bilim Belgeselleri'}</p>
            <p><strong>Dikkat Dağıtıcılar:</strong> {student.attentionDistractors || 'Sosyal medya bildirimleri'}</p>
          </div>
        )}

        {/* 14. 12 HAFTALIK PROGRAM */}
        {activeTab === 'ONIKI_HAFTALIK_PROGRAM' && (
          <div className="space-y-3 text-xs">
            <h3 className="text-sm font-black text-slate-900">12 Haftalık Program Uygulama Durumu ({completedWeeksCount}/12)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DEFAULT_TWELVE_WEEK_PROGRAM.map(w => {
                const wNo = w.weekNo ?? w.week;
                const isDone = twelveWeekProg.some(p => (p.weekNo ?? p.week) === wNo && (p.isCompleted || p.status === 'Tamamlandı'));
                return (
                  <div key={wNo} className={`p-3.5 rounded-2xl border ${isDone ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-black text-slate-900">Hafta {wNo}: {w.title}</span>
                      <span className={`text-[10px] font-bold ${isDone ? 'text-emerald-700' : 'text-slate-400'}`}>{isDone ? '✓ Tamamlandı' : 'Bekliyor'}</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-1">{w.theme || w.goal}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 15. DOSYALAR / KAYNAKLAR */}
        {activeTab === 'DOSYALAR_KAYNAKLAR' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 text-xs space-y-3">
            <h3 className="text-sm font-black text-slate-900">Öğrenci Dosyaları & Paylaşılan Kaynaklar</h3>
            <p className="text-slate-500">
              Bu öğrenci için yüklenmiş özel deneme PDF'leri, çalışma çizelgeleri ve koçluk formları burada arşivlenir.
            </p>
          </div>
        )}

        {/* 16. YURT DIŞI ÜNİVERSİTE HAZIRLIK + ÖĞRENCİ KOÇLUĞU (17 ADIM) */}
        {activeTab === 'YURT_DISI_KOCLUK' && (
          <div className="pt-2">
            <AbroadCoachingModule
              currentStudent={student}
              onStudentUpdated={onUpdateStudent}
            />
          </div>
        )}

      </div>

    </div>
  );
};
