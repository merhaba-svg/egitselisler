import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Trash2, 
  FileText, 
  ChevronDown, 
  ChevronUp,
  UserCheck,
  ArrowRight,
  ListTodo,
  Check
} from 'lucide-react';
import { BnoCoachingSession, BnoProgramId } from '../types';
import { getStudentSessions, saveStudentSession, deleteStudentSession } from '../storage';

interface Props {
  studentId: string;
  studentName?: string;
  programId?: BnoProgramId;
  onSessionAdded?: () => void;
}

export const CoachingSessionManager: React.FC<Props> = ({
  studentId,
  studentName = 'Öğrenci',
  programId = 'bno-lise',
  onSessionAdded
}) => {
  const [sessions, setSessions] = useState<BnoCoachingSession[]>([]);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);

  // Form State
  const [sessionDate, setSessionDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [durationMinutes, setDurationMinutes] = useState<number>(50);
  const [sessionTopic, setSessionTopic] = useState<string>('');
  const [previousPeriodStatus, setPreviousPeriodStatus] = useState<string>('');
  const [completedTasksInput, setCompletedTasksInput] = useState<string>('');
  const [incompleteTasksInput, setIncompleteTasksInput] = useState<string>('');
  const [coachNote, setCoachNote] = useState<string>('');
  const [newGoalsInput, setNewGoalsInput] = useState<string>('');
  const [newTasksInput, setNewTasksInput] = useState<string>('');
  const [nextMeetingDate, setNextMeetingDate] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  const loadSessions = () => {
    const list = getStudentSessions(studentId);
    setSessions(list);
    if (list.length > 0 && !expandedSessionId) {
      setExpandedSessionId(list[0].id);
    }
  };

  useEffect(() => {
    loadSessions();
  }, [studentId]);

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionTopic.trim()) {
      setFormError('Lütfen görüşme konusunu belirtin.');
      return;
    }
    if (!sessionDate) {
      setFormError('Lütfen görüşme tarihini seçin.');
      return;
    }

    const parseLines = (text: string) => 
      text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    const newSession: BnoCoachingSession = {
      id: 'session-' + Date.now(),
      studentId,
      programId: (programId as BnoProgramId) || 'bno-lise',
      sessionDate,
      durationMinutes,
      sessionTopic: sessionTopic.trim(),
      previousPeriodStatus: previousPeriodStatus.trim() || 'Önceki dönem planı genel hatlarıyla uygulandı.',
      completedTasks: parseLines(completedTasksInput),
      incompleteTasks: parseLines(incompleteTasksInput),
      coachNote: coachNote.trim() || 'Verimli bir koçluk görüşmesi gerçekleştirildi.',
      newGoals: parseLines(newGoalsInput),
      newTasks: parseLines(newTasksInput),
      nextMeetingDate: nextMeetingDate || '',
      createdAt: new Date().toISOString()
    };

    saveStudentSession(newSession);
    loadSessions();
    setExpandedSessionId(newSession.id);
    setShowAddModal(false);
    setFormError('');

    // Reset Form
    setSessionTopic('');
    setPreviousPeriodStatus('');
    setCompletedTasksInput('');
    setIncompleteTasksInput('');
    setCoachNote('');
    setNewGoalsInput('');
    setNewTasksInput('');
    setNextMeetingDate('');

    if (onSessionAdded) onSessionAdded();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bu görüşme kaydını silmek istediğinize emin misiniz?')) {
      deleteStudentSession(studentId, id);
      loadSessions();
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-100 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <UserCheck className="w-5 h-5" />
            </span>
            <span className="text-xs font-black uppercase tracking-widest text-blue-700">
              GÖRÜŞME & TAKİP SİSTEMİ
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">
            Koçluk Seans Günlüğü
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm font-medium">
            Öğrenci: <strong className="text-slate-700">{studentName}</strong> • Kayıtlı Toplam Görüşme: <strong className="text-slate-800">{sessions.length}</strong>
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition shadow-md shadow-cyan-600/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Yeni Seans Kaydet
        </button>
      </div>

      {/* Sessions Timeline List */}
      {sessions.length === 0 ? (
        <div className="p-10 border-2 border-dashed border-slate-200 rounded-2xl text-center space-y-3 bg-slate-50/50">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
          <h4 className="text-sm font-bold text-slate-700">Henüz Kayıtlı Görüşme Bulunmuyor</h4>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Öğrenciyle yapılan ilk seansı, görevleri ve koç gözlemlerini girmek için "Yeni Seans Kaydet" butonunu kullanabilirsiniz.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            İlk Görüşmeyi Ekle
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sessions.map((sess, idx) => {
            const isExpanded = expandedSessionId === sess.id;
            return (
              <div 
                key={sess.id}
                className={`border rounded-2xl transition duration-200 overflow-hidden ${
                  isExpanded 
                    ? 'border-cyan-300 shadow-md shadow-cyan-900/5 bg-slate-50/40' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                {/* Accordion Summary Row */}
                <div 
                  onClick={() => setExpandedSessionId(isExpanded ? null : sess.id)}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0">
                      #{sessions.length - idx}
                    </span>
                    <div>
                      <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                        {sess.sessionTopic}
                      </h4>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {sess.sessionDate}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {sess.durationMinutes} Dakika
                        </span>
                        {sess.nextMeetingDate && (
                          <>
                            <span>•</span>
                            <span className="text-cyan-700 font-bold">
                              Sonraki: {sess.nextMeetingDate}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(sess.id);
                      }}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                      title="Görüşmeyi Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="p-2 text-slate-400">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </div>
                </div>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div className="p-5 border-t border-slate-200/80 bg-white space-y-5">
                    {/* Previous Period Status */}
                    {sess.previousPeriodStatus && (
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                          Geçen Dönem / Hafta Durumu
                        </span>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">
                          {sess.previousPeriodStatus}
                        </p>
                      </div>
                    )}

                    {/* Tasks Matrix */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Completed Tasks */}
                      <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200">
                        <div className="flex items-center gap-2 mb-2 text-emerald-800 font-bold text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Tamamlanan Görevler ({sess.completedTasks.length})
                        </div>
                        {sess.completedTasks.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">Belirtilmedi</p>
                        ) : (
                          <ul className="space-y-1.5 text-xs text-emerald-900">
                            {sess.completedTasks.map((task, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-emerald-500 font-bold">✓</span>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Incomplete Tasks */}
                      <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-200">
                        <div className="flex items-center gap-2 mb-2 text-amber-800 font-bold text-xs">
                          <AlertCircle className="w-4 h-4 text-amber-600" />
                          Tamamlanmayan / Ertelenen Görevler ({sess.incompleteTasks.length})
                        </div>
                        {sess.incompleteTasks.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">Yok / Tüm görevler tamamlandı</p>
                        ) : (
                          <ul className="space-y-1.5 text-xs text-amber-900">
                            {sess.incompleteTasks.map((task, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-amber-500 font-bold">•</span>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Coach Notes */}
                    <div className="p-4 bg-blue-50/40 rounded-xl border border-blue-200/80">
                      <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 block mb-1">
                        Koç Görüşme Notu & Gözlemleri
                      </span>
                      <p className="text-xs text-slate-800 leading-relaxed">
                        {sess.coachNote}
                      </p>
                    </div>

                    {/* Next Goals & Tasks */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="space-y-2">
                        <h5 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                          <ListTodo className="w-3.5 h-3.5 text-cyan-600" />
                          Yeni Dönem Hedefleri
                        </h5>
                        {sess.newGoals.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">Hedef girilmedi</p>
                        ) : (
                          <ul className="space-y-1 text-xs text-slate-700">
                            {sess.newGoals.map((g, i) => (
                              <li key={i} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                                {g}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="space-y-2">
                        <h5 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                          <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
                          Yeni Verilen Görevler & Ödevler
                        </h5>
                        {sess.newTasks.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">Görev girilmedi</p>
                        ) : (
                          <ul className="space-y-1 text-xs text-slate-700">
                            {sess.newTasks.map((t, i) => (
                              <li key={i} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add New Session Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-cyan-600">
                  SEANS FORMU
                </span>
                <h4 className="text-xl font-black text-slate-900">
                  Yeni Koçluk Görüşmesi Kaydet
                </h4>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl cursor-pointer"
              >
                ✕
              </button>
            </div>

            {formError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl">
                {formError}
              </div>
            )}

            <form onSubmit={handleAddSession} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Görüşme Tarihi *</label>
                  <input
                    type="date"
                    required
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Süre (Dakika)</label>
                  <input
                    type="number"
                    min={15}
                    max={180}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(parseInt(e.target.value) || 50)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Bir Sonraki Görüşme</label>
                  <input
                    type="date"
                    value={nextMeetingDate}
                    onChange={(e) => setNextMeetingDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Görüşme Konusu *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: 1. Ay Değerlendirmesi, Deneme Analizi & Hedef Belirleme"
                  value={sessionTopic}
                  onChange={(e) => setSessionTopic(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Geçen Dönem / Hafta Durumu</label>
                <input
                  type="text"
                  placeholder="Önceki dönemin genel verimi, aksayan noktalar..."
                  value={previousPeriodStatus}
                  onChange={(e) => setPreviousPeriodStatus(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-emerald-800">Tamamlanan Görevler (Her satıra bir görev)</label>
                  <textarea
                    rows={3}
                    placeholder="Matematik 3 test tamamlandı&#10;Fixoku 4 egzersiz yapıldı"
                    value={completedTasksInput}
                    onChange={(e) => setCompletedTasksInput(e.target.value)}
                    className="w-full p-2.5 border border-emerald-200 rounded-xl outline-none focus:border-emerald-500 bg-emerald-50/30"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-amber-800">Tamamlanmayan Görevler (Her satıra bir görev)</label>
                  <textarea
                    rows={3}
                    placeholder="Fizik soru çözümü yetişmedi&#10;Deneme ertelendi"
                    value={incompleteTasksInput}
                    onChange={(e) => setIncompleteTasksInput(e.target.value)}
                    className="w-full p-2.5 border border-amber-200 rounded-xl outline-none focus:border-amber-500 bg-amber-50/30"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Koç Görüşme Notu</label>
                <textarea
                  rows={3}
                  placeholder="Görüşmenin ana çıktıları, öğrencinin motivasyonu, dikkat edilmesi gereken konular..."
                  value={coachNote}
                  onChange={(e) => setCoachNote(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Yeni Hedefler (Her satıra bir hedef)</label>
                  <textarea
                    rows={2}
                    placeholder="Günde 60 soru ritmi yakalamak&#10;Paragraf süresini 1.2 dakikaya indirmek"
                    value={newGoalsInput}
                    onChange={(e) => setNewGoalsInput(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Yeni Görevler & Ödevler (Her satıra bir görev)</label>
                  <textarea
                    rows={2}
                    placeholder="Türkçe 2 branş denemesi çözülecek&#10;Hata defteri doldurulacak"
                    value={newTasksInput}
                    onChange={(e) => setNewTasksInput(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-cyan-500 bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-bold transition cursor-pointer"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl font-black uppercase tracking-wider transition shadow-md shadow-cyan-600/20 cursor-pointer"
                >
                  Seansı Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
