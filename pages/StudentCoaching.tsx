
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const StudentCoaching: React.FC = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<any>({
    opening: {},
    motivation: {},
    balance: {
      academic: 5,
      confidence: 5,
      resilience: 5,
      social: 5,
      goal: 5,
      discipline: 5
    },
    career: {},
    nlp: {}
  });

  const nextStage = () => setStage(prev => prev + 1);
  const prevStage = () => setStage(prev => prev - 1);

  const updateAnswer = (section: string, field: string, value: any) => {
    setAnswers((prev: any) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `Sen YUKA Profesyonel Akademik Koçusun. Aşağıdaki öğrenci seans verilerini analiz et ve kapsamlı bir rapor oluştur.
      Açılış: ${JSON.stringify(answers.opening)}
      Motivasyon: ${JSON.stringify(answers.motivation)}
      YUKA Potansiyel Dengesi: ${JSON.stringify(answers.balance)}
      Meslek Yönelimi: ${JSON.stringify(answers.career)}
      NLP Sınırlayıcı İnanç: ${JSON.stringify(answers.nlp)}

      Yanıtını şu JSON formatında döndür (Türkçe):
      {
        "motivationType": "Baskın motivasyon tipi analizi",
        "stressResponse": "Stres tepkisi analizi",
        "confidenceLevel": "Özgüven seviyesi analizi",
        "careerCategory": "Analitik/Sosyal/Liderlik/Yaratıcı/Teknik kategorilerinden birini seç",
        "limitingBeliefReframe": "Sınırlayıcı inancı yeniden çerçeveleyen güçlü inanç önerisi",
        "actionPlan": ["30 günlük 5 temel aksiyon adımı"],
        "summary": "Öğrenciye yönelik motive edici özet mesaj"
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const report = JSON.parse(response.text || "{}");
      
      const existing = JSON.parse(localStorage.getItem('yuka_crm_students') || '[]');
      const sessionData = {
        date: new Date().toLocaleDateString('tr-TR'),
        answers,
        report
      };

      const updated = existing.map((s: any) => {
        if (s.studentName === answers.opening.name || existing.length === 1) {
            return { 
                ...s, 
                coachingSessions: [...(s.coachingSessions || []), sessionData],
                coaching: {
                    ...s.coaching,
                    completedSessions: (s.coaching?.completedSessions || 0) + 1
                }
            };
        }
        return s;
      });

      localStorage.setItem('yuka_crm_students', JSON.stringify(updated));
      setStage(6);
    } catch (e) {
      console.error(e);
      alert("Hata oluştu, lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20 selection:bg-brand-purple selection:text-white">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="mb-12 flex items-center justify-between px-4">
          {[1, 2, 3, 4, 5].map(s => (
            <div key={s} className={`h-2 rounded-full transition-all duration-500 ${stage >= s ? 'bg-brand-purple w-1/5 mx-1' : 'bg-slate-200 w-1/5 mx-1'}`}></div>
          ))}
        </div>

        <div className="bg-white rounded-[3.5rem] shadow-2xl border border-purple-50 p-10 md:p-20 relative overflow-hidden">
          
          {stage === 1 && (
            <div className="animate-fade-in-up space-y-10">
              <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter">Aşama 1: <span className="text-brand-orange">Açılış</span></h2>
              <div className="space-y-6">
                <input placeholder="Adın Soyadın" onChange={e => updateAnswer('opening', 'name', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold" />
                <textarea placeholder="Bugün buraya gelme sebebin nedir?" onChange={e => updateAnswer('opening', 'reason', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold h-32" />
                <textarea placeholder="Şu an seni en çok zorlayan konu nedir?" onChange={e => updateAnswer('opening', 'challenge', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold h-32" />
                <button onClick={nextStage} className="w-full bg-brand-purple text-white py-6 rounded-2xl font-black uppercase tracking-widest hover:bg-brand-orange transition-all">DEVAM ET</button>
              </div>
            </div>
          )}

          {stage === 2 && (
            <div className="animate-fade-in-up space-y-10">
              <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter">Aşama 2: <span className="text-brand-orange">Kimlik & Motivasyon</span></h2>
              <div className="space-y-6">
                <input placeholder="Seni en çok ne motive eder?" onChange={e => updateAnswer('motivation', 'motiveBy', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold" />
                <input placeholder="Hata yaptığında kendine nasıl davranırsın?" onChange={e => updateAnswer('motivation', 'onMistake', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold" />
                <input placeholder="Başarısızlık senin için ne ifade eder?" onChange={e => updateAnswer('motivation', 'onFailure', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold" />
                <input placeholder="En çok hangi durumlarda strese girersin?" onChange={e => updateAnswer('motivation', 'onStress', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold" />
                <input placeholder="İnsanlar seni nasıl tanımlar?" onChange={e => updateAnswer('motivation', 'socialImage', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold" />
                <div className="flex gap-4">
                    <button onClick={prevStage} className="w-1/3 bg-slate-100 text-slate-500 py-6 rounded-2xl font-black uppercase tracking-widest">GERİ</button>
                    <button onClick={nextStage} className="w-2/3 bg-brand-purple text-white py-6 rounded-2xl font-black uppercase tracking-widest">DEVAM ET</button>
                </div>
              </div>
            </div>
          )}

          {stage === 3 && (
            <div className="animate-fade-in-up space-y-10">
              <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter">Aşama 3: <span className="text-brand-orange">YUKA Potansiyel Dengesi™</span></h2>
              <p className="text-slate-500 font-medium">Bu alanlardaki durumunu 1 (Çok düşük) ile 10 (Çok iyi) arasında puanla.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.keys(answers.balance).map(field => (
                  <div key={field} className="space-y-4">
                    <div className="flex justify-between text-xs font-black text-brand-purple uppercase tracking-widest">
                        <span>{field === 'academic' ? 'Akademik Durum' : field === 'confidence' ? 'Öz Güven' : field === 'resilience' ? 'Duygusal Dayanıklılık' : field === 'social' ? 'Sosyal İletişim' : field === 'goal' ? 'Hedef Netliği' : 'Disiplin / Planlama'}</span>
                        <span className="text-brand-orange">{answers.balance[field]}</span>
                    </div>
                    <input type="range" min="1" max="10" value={answers.balance[field]} onChange={e => updateAnswer('balance', field, parseInt(e.target.value))} className="w-full accent-brand-purple" />
                  </div>
                ))}
              </div>
              <div className="flex gap-4 pt-8">
                  <button onClick={prevStage} className="w-1/3 bg-slate-100 text-slate-500 py-6 rounded-2xl font-black uppercase tracking-widest">GERİ</button>
                  <button onClick={nextStage} className="w-2/3 bg-brand-purple text-white py-6 rounded-2xl font-black uppercase tracking-widest">DEVAM ET</button>
              </div>
            </div>
          )}

          {stage === 4 && (
            <div className="animate-fade-in-up space-y-10">
              <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter">Aşama 4: <span className="text-brand-orange">Meslek Yönelimi</span></h2>
              <div className="space-y-6">
                <input placeholder="Hangi meslekleri düşünüyorsun?" onChange={e => updateAnswer('career', 'thoughts', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold" />
                <select onChange={e => updateAnswer('career', 'orientation', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold appearance-none">
                  <option value="">İnsanlarla mı sistemlerle mi?</option>
                  <option value="İnsanlar">İnsanlar</option>
                  <option value="Sistemler">Sistemler</option>
                </select>
                <select onChange={e => updateAnswer('career', 'risk', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold appearance-none">
                  <option value="">Risk almaya ne kadar açıksın?</option>
                  <option value="Düşük">Düşük</option><option value="Orta">Orta</option><option value="Yüksek">Yüksek</option>
                </select>
                <select onChange={e => updateAnswer('career', 'priority', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold appearance-none">
                  <option value="">Önceliğin hangisi?</option>
                  <option value="Para">Para</option><option value="Anlam">Anlam</option>
                </select>
                <div className="flex gap-4">
                    <button onClick={prevStage} className="w-1/3 bg-slate-100 text-slate-500 py-6 rounded-2xl font-black uppercase tracking-widest">GERİ</button>
                    <button onClick={nextStage} className="w-2/3 bg-brand-purple text-white py-6 rounded-2xl font-black uppercase tracking-widest">DEVAM ET</button>
                </div>
              </div>
            </div>
          )}

          {stage === 5 && (
            <div className="animate-fade-in-up space-y-10">
              <h2 className="text-4xl font-black text-brand-purple uppercase italic tracking-tighter">Aşama 5: <span className="text-brand-orange">NLP Müdahale</span></h2>
              <div className="space-y-6">
                <textarea placeholder="Seni durduran inanç nedir? (Örn: 'Başarılı olamam')" onChange={e => updateAnswer('nlp', 'belief', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold h-32" />
                <select onChange={e => updateAnswer('nlp', 'isTrue', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold appearance-none">
                  <option value="">Bu düşüncen %100 doğru mu?</option>
                  <option value="Evet">Evet</option><option value="Hayır">Hayır</option>
                </select>
                <textarea placeholder="Eğer korkun olmasaydı ne yapardın?" onChange={e => updateAnswer('nlp', 'noFear', e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-brand-purple font-bold h-32" />
                <div className="flex gap-4">
                    <button onClick={prevStage} className="w-1/3 bg-slate-100 text-slate-500 py-6 rounded-2xl font-black uppercase tracking-widest" disabled={loading}>GERİ</button>
                    <button onClick={handleFinish} className="w-2/3 bg-brand-orange text-white py-6 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-brand-purple transition-all flex items-center justify-center gap-4" disabled={loading}>
                        {loading ? 'ANALİZ EDİLİYOR...' : 'SEANSI BİTİR VE RAPOR ÜRET'}
                    </button>
                </div>
              </div>
            </div>
          )}

          {stage === 6 && (
            <div className="animate-fade-in-up text-center space-y-10">
                <div className="w-32 h-32 bg-brand-yellow text-brand-purple rounded-[2.5rem] flex items-center justify-center text-6xl mx-auto shadow-2xl rotate-6 animate-bounce">✓</div>
                <h2 className="text-5xl font-black text-brand-purple italic uppercase tracking-tighter leading-none">Harika İş Çıkardın!</h2>
                <p className="text-slate-500 font-medium text-lg max-w-xl mx-auto">Seans verilerin başarıyla kaydedildi. AI Koçluk Raporu hazırlandı.</p>
                <button onClick={() => navigate('/kocluk-paneli')} className="bg-brand-purple text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all">PANELİNE GİT</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default StudentCoaching;
