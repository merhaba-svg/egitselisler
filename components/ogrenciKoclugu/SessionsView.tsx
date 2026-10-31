import React, { useState } from 'react';
import { 
  CalendarCheck, 
  Plus, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  ChevronRight, 
  MessageSquare, 
  Sparkles, 
  FileText,
  User,
  ArrowRight
} from 'lucide-react';
import { ExtendedCoachingStudent, DetailedCoachingSession, SessionGoalReview } from './types';

interface SessionsViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

export const SessionsView: React.FC<SessionsViewProps> = ({
  students = [],
  selectedStudentId,
  onSelectStudent,
  onUpdateStudent
}) => {
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  const currentStudent = selectedStudentId 
    ? safeStudents.find(s => s.id === selectedStudentId) 
    : activeStudents[0];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSessionDetail, setActiveSessionDetail] = useState<DetailedCoachingSession | null>(null);

  // New Session Form States
  const [sessionType, setSessionType] = useState<'Birebir' | 'Online' | 'Yüz Yüze' | 'Veli' | 'Ara Takip'>('Birebir');
  const [durationMinutes, setDurationMinutes] = useState(50);
  const [topic, setTopic] = useState('');
  const [studentCurrentState, setStudentCurrentState] = useState('');
  const [coachingQuestionsAsked, setCoachingQuestionsAsked] = useState('');
  const [insightsRevealed, setInsightsRevealed] = useState('');
  const [studentSelfAwareness, setStudentSelfAwareness] = useState('');
  const [coachPrivateNote, setCoachPrivateNote] = useState('');
  const [thisWeekPriority, setThisWeekPriority] = useState('');
  const [thisWeekGoalsText, setThisWeekGoalsText] = useState('');
  const [assignedTask, setAssignedTask] = useState('');
  const [nextSessionDate, setNextSessionDate] = useState('');

  // Uncompleted reasons helper list
  const UNCOMPLETED_REASONS = [
    'Zaman bulamadı',
    'Unuttu',
    'Motivasyon düşüklüğü',
    'Zor geldi',
    'Plan gerçekçi değildi',
    'Erteledi',
    'Dikkat problemi',
    'Beklenmeyen durum',
    'Diğer'
  ];

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor. Lütfen önce öğrenci ekleyin.
      </div>
    );
  }

  const sessions = currentStudent.detailedSessions || [];

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      alert('Lütfen görüşme konusunu yazınız.');
      return;
    }

    const newSessionNo = sessions.length + 1;
    const goalsArray = thisWeekGoalsText
      .split('\n')
      .map(g => g.trim())
      .filter(Boolean);

    const newSession: DetailedCoachingSession = {
      id: `ses-${Date.now()}`,
      studentId: currentStudent.id,
      sessionNo: newSessionNo,
      date: new Date().toISOString().split('T')[0],
      durationMinutes,
      sessionType,
      topic: topic.trim(),
      studentCurrentState,
      lastWeekGoalsReview: [],
      coachingQuestionsAsked,
      insightsRevealed,
      studentSelfAwareness,
      coachPrivateNote,
      thisWeekPriority: thisWeekPriority || currentStudent.thisWeekPriority || 'Haftalık Hedef Takibi',
      thisWeekGoals: goalsArray,
      assignedTaskOrHomework: assignedTask,
      nextSessionDate: nextSessionDate || ''
    };

    const updatedStudent: ExtendedCoachingStudent = {
      ...currentStudent,
      lastSessionDate: newSession.date,
      nextSessionDate: newSession.nextSessionDate || currentStudent.nextSessionDate,
      thisWeekPriority: newSession.thisWeekPriority,
      detailedSessions: [newSession, ...(currentStudent.detailedSessions || [])],
      updatedAt: new Date().toISOString()
    };

    onUpdateStudent(updatedStudent);
    setIsModalOpen(false);
    // Reset fields
    setTopic('');
    setStudentCurrentState('');
    setCoachingQuestionsAsked('');
    setInsightsRevealed('');
    setStudentSelfAwareness('');
    setCoachPrivateNote('');
    setThisWeekPriority('');
    setThisWeekGoalsText('');
    setAssignedTask('');
    setNextSessionDate('');
  };

  return (
    <div id="coaching-sessions-view" className="space-y-6">
      
      {/* Header Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CalendarCheck className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Koçluk Görüşmeleri Yönetimi
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin haftalık durumunu, kazanılan farkındalıkları ve bir sonraki adım hedeflerini kayıt altına alın.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Student Selector */}
          <select
            value={currentStudent.id}
            onChange={(e) => onSelectStudent(e.target.value)}
            className="flex-1 sm:flex-initial p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
          >
            {activeStudents.map(s => (
              <option key={s.id} value={s.id}>
                {s.studentName} ({s.studentGrade})
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Görüşme Ekle</span>
          </button>
        </div>
      </div>

      {/* Student Focus Ribbon */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black text-sm">
            {currentStudent.studentName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <span className="font-extrabold text-sm block">{currentStudent.studentName}</span>
            <span className="text-slate-400 text-[11px]">{currentStudent.studentGrade} • Koç: {currentStudent.assignedCoach || 'Erdem Yuca'}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
            <span className="text-slate-400 block text-[10px]">Toplam Görüşme</span>
            <span className="font-black text-sm text-orange-400">{sessions.length} Oturum</span>
          </div>
          <div className="bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
            <span className="text-slate-400 block text-[10px]">Son Görüşme</span>
            <span className="font-bold text-slate-200">{currentStudent.lastSessionDate || 'Henüz yapılmadı'}</span>
          </div>
          <div className="bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
            <span className="text-slate-400 block text-[10px]">Bir Sonraki Görüşme</span>
            <span className="font-bold text-emerald-400">{currentStudent.nextSessionDate || 'Planlanmadı'}</span>
          </div>
        </div>
      </div>

      {/* Sessions Timeline List */}
      <div className="space-y-4">
        {sessions.length > 0 ? (
          sessions.map((session, index) => (
            <div
              key={session.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-orange-200 transition-all p-5 space-y-4"
            >
              {/* Session Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 font-black text-xs flex items-center justify-center">
                    #{session.sessionNo || (sessions.length - index)}
                  </span>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">
                      {session.topic}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                      <Calendar className="w-3 h-3" />
                      <span>{session.date}</span>
                      <span>•</span>
                      <Clock className="w-3 h-3" />
                      <span>{session.durationMinutes} Dakika</span>
                      <span>•</span>
                      <span className="px-2 py-0.2 rounded-md bg-slate-100 font-bold text-slate-700">{session.sessionType}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 text-orange-900 border border-orange-200 px-3 py-1 rounded-xl text-xs font-bold self-start sm:self-auto">
                  Öncelik: {session.thisWeekPriority || 'Öz Disiplin'}
                </div>
              </div>

              {/* 3-Column Info Blocks */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                
                {/* Col 1: Student State & Insights */}
                <div className="bg-slate-50 p-3.5 rounded-xl space-y-2 border border-slate-100">
                  <span className="font-extrabold text-slate-800 text-[11px] uppercase tracking-wider block">
                    Öğrenci Durumu & İçgörüler
                  </span>
                  <p className="text-slate-600 leading-relaxed">
                    {session.studentCurrentState || 'Öğrenci genel durumu stabil ve odaklı.'}
                  </p>
                  {session.studentSelfAwareness && (
                    <div className="pt-2 border-t border-slate-200/60">
                      <span className="font-bold text-orange-800 block text-[11px]">Kazanılan Farkındalık:</span>
                      <p className="text-slate-700 italic">"{session.studentSelfAwareness}"</p>
                    </div>
                  )}
                </div>

                {/* Col 2: Coaching Questions & Answers */}
                <div className="bg-slate-50 p-3.5 rounded-xl space-y-2 border border-slate-100">
                  <span className="font-extrabold text-slate-800 text-[11px] uppercase tracking-wider block">
                    Görüşme Notları & Sorular
                  </span>
                  <p className="text-slate-600 leading-relaxed">
                    {session.coachingQuestionsAsked || 'Hedefler ve zaman dağılımı değerlendirildi.'}
                  </p>
                  {session.coachPrivateNote && (
                    <div className="pt-2 border-t border-slate-200/60">
                      <span className="font-bold text-slate-700 block text-[11px]">Koç Değerlendirmesi:</span>
                      <p className="text-slate-600">{session.coachPrivateNote}</p>
                    </div>
                  )}
                </div>

                {/* Col 3: Next Goals & Tasks */}
                <div className="bg-orange-50/50 p-3.5 rounded-xl space-y-2 border border-orange-100">
                  <span className="font-extrabold text-orange-950 text-[11px] uppercase tracking-wider block">
                    Bu Haftanın Hedefleri & Görev
                  </span>
                  
                  {session.thisWeekGoals && session.thisWeekGoals.length > 0 ? (
                    <ul className="space-y-1">
                      {session.thisWeekGoals.map((g, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500">Hedefler belirlendi.</p>
                  )}

                  {session.assignedTaskOrHomework && (
                    <div className="pt-2 border-t border-orange-200/60">
                      <span className="font-bold text-orange-900 block text-[11px]">Verilen Görev / Ödev:</span>
                      <p className="text-slate-800 font-semibold">{session.assignedTaskOrHomework}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-3">
            <CalendarCheck className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-black text-slate-800">
              Bu öğrenci için henüz kaydedilmiş görüşme bulunmuyor.
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              İlk tanışma ve koçluk oturumunu hemen kaydederek haftalık gelişim sürecini başlatabilirsiniz.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-black hover:bg-orange-700 transition-colors cursor-pointer"
            >
              İlk Görüşmeyi Ekle
            </button>
          </div>
        )}
      </div>

      {/* New Session Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]">
            
            <div className="p-5 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center text-white font-black">
                  <CalendarCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black tracking-tight">Yeni Koçluk Görüşmesi Kaydı</h3>
                  <p className="text-xs text-slate-400 font-medium">Öğrenci: {currentStudent.studentName}</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveSession} className="p-6 overflow-y-auto space-y-4 text-xs flex-1">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Görüşme Türü</label>
                  <select
                    value={sessionType}
                    onChange={(e) => setSessionType(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  >
                    <option value="Birebir">Birebir (Yüz Yüze)</option>
                    <option value="Online">Online Görüşme</option>
                    <option value="Veli">Öğrenci + Veli</option>
                    <option value="Ara Takip">Hızlı Ara Takip</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Süre (Dakika)</label>
                  <input
                    type="number"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(parseInt(e.target.value) || 45)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Bir Sonraki Görüşme</label>
                  <input
                    type="date"
                    value={nextSessionDate}
                    onChange={(e) => setNextSessionDate(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Görüşmenin Ana Konusu *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Zaman Yönetimi, 168 Saat Matrisi ve Deneme Analizi"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Öğrencinin O Haftaki Durumu</label>
                <textarea
                  rows={2}
                  placeholder="Ruh hali, motivasyonu, haftalık plana uyum derecesi..."
                  value={studentCurrentState}
                  onChange={(e) => setStudentCurrentState(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Koçluk Soruları & Ortaya Çıkanlar</label>
                  <textarea
                    rows={3}
                    placeholder="Sorduğunuz kilit koçluk soruları..."
                    value={coachingQuestionsAsked}
                    onChange={(e) => setCoachingQuestionsAsked(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Öğrencinin Kendi Farkındalığı</label>
                  <textarea
                    rows={3}
                    placeholder="Öğrencinin vardığı sonuç, fark ettiği engel..."
                    value={studentSelfAwareness}
                    onChange={(e) => setStudentSelfAwareness(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Bu Haftanın Önceliği</label>
                  <input
                    type="text"
                    placeholder="Örn: 5 Dakika kuralı ile ertelemeyi kırmak"
                    value={thisWeekPriority}
                    onChange={(e) => setThisWeekPriority(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Verilen Görev / Ödev</label>
                  <input
                    type="text"
                    placeholder="Örn: Matematik 60 yeni nesil soru + hata analizi"
                    value={assignedTask}
                    onChange={(e) => setAssignedTask(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Bu Haftanın Hedefleri (Her satıra bir hedef)</label>
                <textarea
                  rows={2}
                  placeholder="Günde 2 blok matematik çalışmak&#10;Telefonu çalışma odasının dışında tutmak"
                  value={thisWeekGoalsText}
                  onChange={(e) => setThisWeekGoalsText(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Koç Özel Notu (Görünmez Not)</label>
                <textarea
                  rows={2}
                  placeholder="Gözlemler, pedagojik strateji..."
                  value={coachPrivateNote}
                  onChange={(e) => setCoachPrivateNote(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-black shadow-xs cursor-pointer"
                >
                  Görüşmeyi Kaydet
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
