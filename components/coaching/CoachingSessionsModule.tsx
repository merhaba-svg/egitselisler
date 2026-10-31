import React, { useState } from 'react';
import { Student, StudentCoachingSession } from '../../types';
import { 
  UserCheck, Plus, Calendar, Clock, MapPin, 
  Trash2, Edit3, X, CheckCircle2, MessageSquare, 
  ShieldCheck, AlertCircle, FileText, Share2
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const CoachingSessionsModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const sessions = [...(student.coachingSessionsList || [])].sort((a, b) => b.sessionNo - a.sessionNo);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState<StudentCoachingSession | null>(null);

  const availableTopics = [
    'Ders çalışma', 'Hedef belirleme', 'Deneme değerlendirme', 
    'Sınav kaygısı', 'Zaman yönetimi', 'Motivasyon', 
    'Üniversite seçimi', 'Kariyer & Meslek', 'Portfolyo & Dil', 
    'Aile iletişimi', 'Uyku & Beslenme', 'Odaklanma & Ekran'
  ];

  const [formData, setFormData] = useState<Partial<StudentCoachingSession>>({
    sessionNo: (student.coachingSessionsList?.length || 0) + 1,
    date: new Date().toISOString().split('T')[0],
    sessionType: 'Online',
    durationMinutes: 60,
    location: 'Google Meet',
    topics: ['Ders çalışma', 'Motivasyon', 'Deneme değerlendirme'],
    studentFeedback: '',
    coachEvaluation: '',
    challenges: '',
    decisions: '',
    nextWeekGoals: '',
    assignedHomework: '',
    nextSessionDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    parentInformed: true,
    status: 'Tamamlandı'
  });

  const handleToggleTopic = (topic: string) => {
    const current = formData.topics || [];
    if (current.includes(topic)) {
      setFormData({ ...formData, topics: current.filter(t => t !== topic) });
    } else {
      setFormData({ ...formData, topics: [...current, topic] });
    }
  };

  const handleOpenAddModal = () => {
    setEditingSession(null);
    setFormData({
      sessionNo: (student.coachingSessionsList?.length || 0) + 1,
      date: new Date().toISOString().split('T')[0],
      sessionType: 'Online',
      durationMinutes: 60,
      location: 'Google Meet',
      topics: ['Ders çalışma', 'Motivasyon'],
      studentFeedback: '',
      coachEvaluation: '',
      challenges: '',
      decisions: '',
      nextWeekGoals: '',
      assignedHomework: '',
      nextSessionDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      parentInformed: true,
      status: 'Tamamlandı'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (session: StudentCoachingSession) => {
    setEditingSession(session);
    setFormData({ ...session });
    setIsModalOpen(true);
  };

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.coachEvaluation && !formData.decisions) return;

    let updatedList: StudentCoachingSession[];

    if (editingSession) {
      updatedList = (student.coachingSessionsList || []).map(s => s.id === editingSession.id ? {
        ...s,
        ...formData
      } as StudentCoachingSession : s);
    } else {
      const newSession: StudentCoachingSession = {
        id: `cs-${Date.now()}`,
        studentId: student.id,
        sessionNo: Number(formData.sessionNo) || (student.coachingSessionsList?.length || 0) + 1,
        date: formData.date || new Date().toISOString().split('T')[0],
        sessionType: formData.sessionType as any || 'Online',
        durationMinutes: Number(formData.durationMinutes) || 60,
        location: formData.location || 'Google Meet',
        topics: formData.topics || [],
        studentFeedback: formData.studentFeedback || '',
        coachEvaluation: formData.coachEvaluation || '',
        challenges: formData.challenges || '',
        decisions: formData.decisions || '',
        nextWeekGoals: formData.nextWeekGoals || '',
        assignedHomework: formData.assignedHomework || '',
        nextSessionDate: formData.nextSessionDate || '',
        parentInformed: formData.parentInformed ?? true,
        status: formData.status as any || 'Tamamlandı'
      };
      updatedList = [...(student.coachingSessionsList || []), newSession];
    }

    onUpdateStudent({
      ...student,
      coachingSessionsList: updatedList,
      lastSessionDate: formData.date,
      nextMeetingDate: formData.nextSessionDate
    });
    setIsModalOpen(false);
  };

  const handleDeleteSession = (id: string) => {
    if (confirm('Bu koçluk görüşme kaydını silmek istediğinize emin misiniz?')) {
      const updatedList = (student.coachingSessionsList || []).filter(s => s.id !== id);
      onUpdateStudent({
        ...student,
        coachingSessionsList: updatedList
      });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-brand-orange" />
            Koçluk Görüşmeleri & Seans Kayıtları
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Öğrenciyle gerçekleştirilen birebir koçluk seanslarının tutanakları, kararları ve eylem planları
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Yeni Seans Tutanak Ekle
        </button>
      </div>

      {/* 2. Top Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Tamamlanan Seans</span>
          <p className="text-3xl font-black text-brand-purple">{sessions.length} Seans</p>
          <span className="text-[11px] text-slate-500 font-bold">Düzenli takip sürecinde</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Son Görüşme Tarihi</span>
          <p className="text-2xl font-black text-slate-800">{student.lastSessionDate || '07 Ağustos 2026'}</p>
          <span className="text-[11px] text-emerald-600 font-bold">Tutanak Onaylandı</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Sıradaki Görüşme</span>
          <p className="text-2xl font-black text-brand-orange">{student.nextMeetingDate || '21 Ağustos 2026'}</p>
          <span className="text-[11px] text-slate-500 font-medium">Randevu Takvimde</span>
        </div>
      </div>

      {/* 3. Chronological Sessions Timeline */}
      <div className="space-y-6">
        {sessions.length > 0 ? (
          sessions.map((session) => (
            <div 
              key={session.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-purple-50 space-y-6 hover:shadow-xl transition-all"
            >
              {/* Session Top Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-2xl bg-brand-purple text-white font-black text-sm flex items-center justify-center shadow-md">
                      #{session.sessionNo}
                    </span>
                    <div>
                      <h3 className="text-lg font-black text-slate-900">
                        {session.sessionNo}. Koçluk Görüşmesi
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                        <span className="flex items-center gap-1 font-bold text-slate-700">
                          <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                          {session.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {session.durationMinutes} Dakika
                        </span>
                        <span>•</span>
                        <span className="bg-slate-100 px-2 py-0.5 rounded-md font-bold text-slate-700">
                          {session.sessionType}
                        </span>
                        {session.location && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-purple-400" />
                              {session.location}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {session.parentInformed && (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Veli Bilgilendirildi
                    </span>
                  )}
                  <button 
                    onClick={() => handleOpenEditModal(session)}
                    className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl"
                    title="Düzenle"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteSession(session.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                    title="Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Topics Discussed */}
              {session.topics && session.topics.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                    Görüşülen Konu Başlıkları
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {session.topics.map(topic => (
                      <span key={topic} className="px-3 py-1 bg-purple-50 text-brand-purple rounded-xl text-xs font-bold border border-purple-100">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Feedback & Evaluation Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {session.coachEvaluation && (
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1 text-xs">
                    <span className="font-black text-brand-purple uppercase text-[10px] tracking-wider block">
                      Koç Değerlendirmesi
                    </span>
                    <p className="text-slate-700 font-medium leading-relaxed">{session.coachEvaluation}</p>
                  </div>
                )}

                {session.studentFeedback && (
                  <div className="bg-orange-50/40 p-4 rounded-2xl border border-orange-100 space-y-1 text-xs">
                    <span className="font-black text-brand-orange uppercase text-[10px] tracking-wider block">
                      Öğrenci Geri Bildirimi & Ruh Hali
                    </span>
                    <p className="text-slate-700 font-medium leading-relaxed">{session.studentFeedback}</p>
                  </div>
                )}
              </div>

              {/* Decisions & Next Steps */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                <div className="bg-white p-4 rounded-2xl border border-purple-100 space-y-1 text-xs">
                  <span className="font-black text-slate-900 uppercase text-[10px] tracking-wider block">
                    Alınan Kararlar
                  </span>
                  <p className="text-slate-700 font-bold leading-relaxed">{session.decisions || '-'}</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-purple-100 space-y-1 text-xs">
                  <span className="font-black text-brand-purple uppercase text-[10px] tracking-wider block">
                    Gelecek Hafta Hedefleri
                  </span>
                  <p className="text-slate-700 font-bold leading-relaxed">{session.nextWeekGoals || '-'}</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-purple-100 space-y-1 text-xs">
                  <span className="font-black text-brand-orange uppercase text-[10px] tracking-wider block">
                    Atanan Ödev / Görev
                  </span>
                  <p className="text-slate-700 font-bold leading-relaxed">{session.assignedHomework || '-'}</p>
                </div>
              </div>

              {session.nextSessionDate && (
                <div className="bg-purple-900 text-white px-5 py-3 rounded-2xl text-xs font-bold flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-brand-yellow" />
                    Bir Sonraki Görüşme Randevusu:
                  </span>
                  <span className="text-brand-yellow font-black">{session.nextSessionDate}</span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <UserCheck className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Görüşme Kaydı Bulunamadı</h4>
            <p className="text-xs text-slate-400">Yeni bir görüşme tutanağı eklemek için butona tıklayabilirsiniz.</p>
          </div>
        )}
      </div>

      {/* 4. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-brand-orange" />
                {editingSession ? 'Görüşme Tutanağını Düzenle' : 'Yeni Seans Tutanağı Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSession} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Seans No *</label>
                  <input 
                    type="number"
                    value={formData.sessionNo}
                    onChange={(e) => setFormData({ ...formData, sessionNo: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tarih *</label>
                  <input 
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Süre (Dk)</label>
                  <input 
                    type="number"
                    value={formData.durationMinutes || 60}
                    onChange={(e) => setFormData({ ...formData, durationMinutes: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tür</label>
                  <select 
                    value={formData.sessionType}
                    onChange={(e) => setFormData({ ...formData, sessionType: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Online">Online</option>
                    <option value="Yüz Yüze">Yüz Yüze</option>
                    <option value="Telefon">Telefon</option>
                    <option value="Veli Görüşmesi">Veli Görüşmesi</option>
                    <option value="Öğrenci + Veli">Öğrenci + Veli</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Mekan / Platform</label>
                <input 
                  type="text"
                  placeholder="Örn: Google Meet / Ofis"
                  value={formData.location || ''}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                />
              </div>

              {/* Topics Selection */}
              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1.5">Görüşülen Konular</label>
                <div className="flex flex-wrap gap-2">
                  {availableTopics.map(topic => {
                    const isSelected = (formData.topics || []).includes(topic);
                    return (
                      <button
                        type="button"
                        key={topic}
                        onClick={() => handleToggleTopic(topic)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-brand-purple text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-purple-50'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Koç Değerlendirmesi *</label>
                <textarea 
                  rows={3}
                  placeholder="Koçun görüşmedeki tespitleri, analizleri ve tavsiyeleri..."
                  value={formData.coachEvaluation || ''}
                  onChange={(e) => setFormData({ ...formData, coachEvaluation: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                  required
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Öğrenci Geri Bildirimi / Ruh Hali</label>
                <textarea 
                  rows={2}
                  placeholder="Öğrencinin motivasyonu, ifade ettiği zorluklar..."
                  value={formData.studentFeedback || ''}
                  onChange={(e) => setFormData({ ...formData, studentFeedback: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Alınan Kararlar</label>
                  <input 
                    type="text"
                    placeholder="Örn: Günlük 1.5 saat telefon limiti"
                    value={formData.decisions || ''}
                    onChange={(e) => setFormData({ ...formData, decisions: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Gelecek Hafta Hedefleri</label>
                  <input 
                    type="text"
                    placeholder="Örn: 450 soru + 1 TYT Denemesi"
                    value={formData.nextWeekGoals || ''}
                    onChange={(e) => setFormData({ ...formData, nextWeekGoals: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Atanan Ödev</label>
                  <input 
                    type="text"
                    placeholder="Örn: Türev Test 1-5"
                    value={formData.assignedHomework || ''}
                    onChange={(e) => setFormData({ ...formData, assignedHomework: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Sonraki Görüşme Tarihi</label>
                  <input 
                    type="date"
                    value={formData.nextSessionDate}
                    onChange={(e) => setFormData({ ...formData, nextSessionDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div className="pt-5 flex items-center gap-2">
                  <input 
                    type="checkbox"
                    id="parentInformed"
                    checked={formData.parentInformed ?? true}
                    onChange={(e) => setFormData({ ...formData, parentInformed: e.target.checked })}
                    className="w-4 h-4 text-brand-purple rounded"
                  />
                  <label htmlFor="parentInformed" className="text-slate-700 font-bold cursor-pointer">
                    Veli Bilgilendirildi Olarak İşaretle
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold uppercase tracking-wider transition-all"
                >
                  Vazgeç
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-brand-purple hover:bg-brand-orange text-white rounded-xl font-black uppercase tracking-wider shadow-lg transition-all"
                >
                  {editingSession ? 'Değişiklikleri Kaydet' : 'Tutanak Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
