
import React, { useState, useEffect } from 'react';

const CoachAdmin: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [coachNote, setCoachNote] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('yuka_crm_students') || '[]');
    setStudents(data);
    if (data.length > 0) setSelectedStudent(data[0]);
  }, []);

  const getLatestSession = (student: any) => {
    if (!student?.coachingSessions?.length) return null;
    return student.coachingSessions[student.coachingSessions.length - 1];
  };

  const calculateComparison = (student: any) => {
    if (!student?.coachingSessions || student.coachingSessions.length < 2) return null;
    const current = student.coachingSessions[student.coachingSessions.length - 1].answers.balance;
    const previous = student.coachingSessions[student.coachingSessions.length - 2].answers.balance;

    const currentAvg = (Object.values(current) as number[]).reduce((a, b) => a + b, 0) / 6;
    const previousAvg = (Object.values(previous) as number[]).reduce((a, b) => a + b, 0) / 6;

    return Math.round(((currentAvg - previousAvg) / previousAvg) * 100);
  };

  const getCriticalArea = (balance: any) => {
    const entries = Object.entries(balance);
    const min = entries.reduce((prev: any, curr: any) => prev[1] < curr[1] ? prev : curr);
    const labels: Record<string, string> = {
        academic: 'Akademik',
        confidence: 'Öz Güven',
        resilience: 'Dayanıklılık',
        social: 'Sosyal',
        goal: 'Hedef',
        discipline: 'Disiplin'
    };
    return labels[min[0]] || min[0];
  };

  const downloadPDF = () => {
    alert('Rapor PDF olarak hazırlanıyor...');
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-10">
          
          <div className="lg:w-1/4 space-y-6">
            <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tighter">Koçluk Portalı</h2>
            <div className="bg-white rounded-[2rem] shadow-xl border border-purple-50 overflow-hidden">
                <div className="p-6 bg-slate-50 border-b border-slate-100">
                    <input placeholder="Öğrenci ara..." className="w-full bg-white border-2 border-slate-100 rounded-xl px-4 py-2 text-sm font-bold focus:border-brand-purple outline-none" />
                </div>
                <div className="divide-y divide-slate-50">
                    {students.map(s => (
                        <button key={s.id} onClick={() => setSelectedStudent(s)} className={`w-full p-6 text-left hover:bg-purple-50 transition-all flex justify-between items-center ${selectedStudent?.id === s.id ? 'bg-purple-50' : ''}`}>
                            <div>
                                <p className="font-black text-brand-purple uppercase italic tracking-tighter text-sm">{s.studentName}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase">{s.coaching?.packageName || 'Paket Atanmadı'}</p>
                            </div>
                            {getLatestSession(s) && <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>}
                        </button>
                    ))}
                </div>
            </div>
          </div>

          <div className="lg:w-3/4 space-y-8">
            {selectedStudent ? (
              <>
                <div className="bg-white rounded-[3.5rem] shadow-2xl border border-purple-50 p-10 md:p-16 space-y-12 animate-fade-in-up">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-slate-100 pb-10">
                        <div>
                            <span className="text-[10px] font-black text-brand-orange uppercase tracking-[0.4em] mb-2 block">YUKA KOÇLUK DOSYASI</span>
                            <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter leading-none">{selectedStudent.studentName}</h2>
                            <p className="text-slate-400 font-bold text-xs mt-2">{selectedStudent.coaching?.packageName || 'Paket Tanımlanmamış'}</p>
                        </div>
                        <button onClick={downloadPDF} className="bg-brand-orange text-white px-8 py-4 rounded-xl font-black text-sm tracking-widest uppercase shadow-xl hover:bg-brand-purple transition-all">PDF RAPOR İNDİR</button>
                    </div>

                    {getLatestSession(selectedStudent) ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Kritik Gelişim Alanı</p>
                                <p className="text-3xl font-black text-red-500 uppercase italic tracking-tighter">{getCriticalArea(getLatestSession(selectedStudent).answers.balance)}</p>
                            </div>
                            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Baskın Motivasyon</p>
                                <p className="text-xl font-black text-brand-purple uppercase italic tracking-tighter line-clamp-2">{getLatestSession(selectedStudent).report.motivationType}</p>
                            </div>
                            <div className="bg-brand-purple/5 p-8 rounded-3xl border border-brand-purple/10">
                                <p className="text-[10px] font-black text-brand-purple uppercase tracking-widest mb-4">Seans Bazlı Gelişim</p>
                                <p className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter">
                                    {calculateComparison(selectedStudent) ? (
                                        <span className={calculateComparison(selectedStudent)! >= 0 ? 'text-emerald-600' : 'text-red-500'}>
                                            %{calculateComparison(selectedStudent)}
                                        </span>
                                    ) : '-%'}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="py-20 text-center opacity-30 italic font-bold">Öğrenci henüz dijital seans gerçekleştirmedi.</div>
                    )}

                    {getLatestSession(selectedStudent) && (
                        <>
                            <div className="space-y-8">
                                <h3 className="text-2xl font-black text-brand-purple uppercase italic tracking-tighter">AI Analiz Özeti</h3>
                                <div className="bg-brand-purple text-white p-10 rounded-[3rem] relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                                    <p className="text-xl font-light italic leading-relaxed relative z-10">{getLatestSession(selectedStudent).report.summary}</p>
                                    <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-8 relative z-10">
                                        <div className="md:w-1/2">
                                            <span className="text-[10px] font-black text-brand-yellow uppercase tracking-widest mb-2 block">NLP GÜÇLENDİRİCİ İNANÇ</span>
                                            <p className="font-bold text-lg italic">"{getLatestSession(selectedStudent).report.limitingBeliefReframe}"</p>
                                        </div>
                                        <div className="md:w-1/2">
                                            <span className="text-[10px] font-black text-brand-yellow uppercase tracking-widest mb-2 block">MESLEK EĞİLİMİ</span>
                                            <p className="text-sm font-bold uppercase">{getLatestSession(selectedStudent).report.careerCategory}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-6">
                                    <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">30 Günlük Aksiyon Planı</h3>
                                    <div className="space-y-4">
                                        {getLatestSession(selectedStudent).report.actionPlan.map((action: string, idx: number) => (
                                            <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                                                <span className="w-8 h-8 bg-brand-orange text-white rounded-lg flex items-center justify-center font-black text-xs">{idx + 1}</span>
                                                <span className="text-sm font-bold text-slate-700">{action}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tighter">Koç Manuel Notları</h3>
                                    <textarea value={coachNote} onChange={e => setCoachNote(e.target.value)} placeholder="Seans notlarınızı buraya ekleyin..." className="w-full h-48 bg-slate-50 border-2 border-slate-100 rounded-[2rem] p-8 outline-none focus:border-brand-purple font-medium text-sm" />
                                    <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-brand-purple transition-all">NOTU SİSTEME İŞLE</button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
              </>
            ) : (
              <div className="h-[600px] bg-slate-100 rounded-[3.5rem] border-4 border-dashed border-slate-200 flex items-center justify-center italic text-slate-400 font-bold text-xl uppercase tracking-widest">
                Lütfen Bir Öğrenci Seçin
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CoachAdmin;
